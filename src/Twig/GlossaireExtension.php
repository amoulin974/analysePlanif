<?php

namespace App\Twig;

use App\Entity\Terme;
use App\Service\Ancre;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Twig\Extension\AbstractExtension;
use Twig\TwigFilter;

/**
 * Filtre |glossaire : dans un fragment HTML, transforme en lien vers le glossaire
 * la première occurrence de chaque terme (singulier ou pluriel simple, sans tenir compte de la casse).
 * Les abréviations entre parenthèses (RF, RP, RM) sont reconnues en majuscules seulement.
 * Le texte déjà dans un lien ou dans du code n'est pas touché.
 */
class GlossaireExtension extends AbstractExtension
{
    /** @var list<array{regex: string, ancre: string, terme: string, definition: string}>|null */
    private ?array $motifs = null;

    private const PETITS_MOTS = ['de', 'du', 'des', 'la', 'le', 'les', 'à', 'au', 'aux', 'et', 'en'];

    public function __construct(private EntityManagerInterface $em, private UrlGeneratorInterface $routeur)
    {
    }

    public function getFilters(): array
    {
        return [new TwigFilter('glossaire', $this->lier(...), ['is_safe' => ['html']])];
    }

    public function lier(?string $html): string
    {
        if (null === $html || '' === trim($html)) {
            return (string) $html;
        }
        $doc = new \DOMDocument();
        libxml_use_internal_errors(true);
        $doc->loadHTML('<?xml encoding="UTF-8"><div id="racine">'.$html.'</div>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
        libxml_clear_errors();
        $racine = $doc->getElementById('racine') ?? $doc->documentElement;

        $dejaLies = [];
        foreach ($this->motifs() as $m) {
            if (isset($dejaLies[$m['ancre']])) {
                continue;
            }
            foreach ($this->noeudsTexte($racine) as $noeud) {
                if (!preg_match($m['regex'], $noeud->nodeValue, $res, PREG_OFFSET_CAPTURE)) {
                    continue;
                }
                [$mot, $debut] = $res[0];
                $apres = $noeud->splitText(mb_strlen(substr($noeud->nodeValue, 0, $debut), 'UTF-8'));
                $reste = $apres->splitText(mb_strlen($mot, 'UTF-8'));
                $lien = $doc->createElement('a');
                $lien->setAttribute('href', $this->routeur->generate('glossaire').'#'.$m['ancre']);
                $lien->setAttribute('class', 'terme');
                $lien->setAttribute('title', $m['terme'].' : '.$m['definition']);
                $lien->appendChild($doc->createTextNode($mot));
                $apres->parentNode->replaceChild($lien, $apres);
                $dejaLies[$m['ancre']] = true;
                break;
            }
        }

        $sortie = '';
        foreach ($racine->childNodes as $enfant) {
            $sortie .= $doc->saveHTML($enfant);
        }

        return $sortie;
    }

    /** @return list<\DOMText> nœuds de texte hors liens et hors code */
    private function noeudsTexte(\DOMNode $noeud): array
    {
        $liste = [];
        foreach ($noeud->childNodes as $enfant) {
            if ($enfant instanceof \DOMText) {
                $liste[] = $enfant;
            } elseif ($enfant instanceof \DOMElement && !in_array(strtolower($enfant->tagName), ['a', 'code', 'pre'], true)) {
                array_push($liste, ...$this->noeudsTexte($enfant));
            }
        }

        return $liste;
    }

    private function motifs(): array
    {
        if (null !== $this->motifs) {
            return $this->motifs;
        }
        $motifs = [];
        foreach ($this->em->getRepository(Terme::class)->findAll() as $t) {
            $libelle = $t->getTerme();
            $ancre = Ancre::de($libelle);
            $definition = mb_strimwidth(strip_tags($t->getDefinition()), 0, 200, '…');
            $principal = trim(preg_replace('/\s*\([^)]*\)/', '', $libelle));
            $formes = [$principal, $this->pluriel($principal)];
            $motifs[] = ['regex' => $this->regex($formes, true), 'ancre' => $ancre, 'terme' => $libelle, 'definition' => $definition, 'longueur' => mb_strlen($principal)];
            if (preg_match('/\(([A-Z]{2,})\)/', $libelle, $abr)) {
                $motifs[] = ['regex' => $this->regex([$abr[1]], false), 'ancre' => $ancre, 'terme' => $libelle, 'definition' => $definition, 'longueur' => strlen($abr[1])];
            }
        }
        // les expressions longues d'abord : « responsable de formation » avant « formation »
        usort($motifs, fn ($a, $b) => $b['longueur'] <=> $a['longueur']);

        return $this->motifs = $motifs;
    }

    private function pluriel(string $expression): string
    {
        $mots = preg_split('/(\s+)/u', $expression, -1, PREG_SPLIT_DELIM_CAPTURE);
        foreach ($mots as $i => $mot) {
            if (trim($mot) === '' || in_array(mb_strtolower($mot), self::PETITS_MOTS, true) || str_contains($mot, "'")
                || preg_match('/[sxz]$/u', $mot)) {
                continue;
            }
            $mots[$i] = preg_match('/al$/u', $mot) ? mb_substr($mot, 0, -2).'aux' : $mot.'s';
        }

        return implode('', $mots);
    }

    private function regex(array $formes, bool $sansCasse): string
    {
        $alternatives = implode('|', array_map(fn ($f) => preg_quote($f, '/'), array_unique($formes)));

        return '/(?<![\p{L}\p{N}])(?:'.$alternatives.')(?![\p{L}\p{N}])/u'.($sansCasse ? 'i' : '');
    }
}
