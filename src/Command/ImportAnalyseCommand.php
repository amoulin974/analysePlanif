<?php

namespace App\Command;

use App\Entity\Action;
use App\Entity\CasUtilisation;
use App\Entity\Donnee;
use App\Entity\Etape;
use App\Entity\Exigence;
use App\Entity\Iteration;
use App\Entity\Objectif;
use App\Entity\Phase;
use App\Entity\Question;
use App\Entity\Remarque;
use App\Entity\Role;
use App\Entity\Tache;
use App\Entity\Terme;
use App\Entity\Texte;
use App\Entity\ValidationCas;
use App\Enum\CategorieExigence;
use App\Enum\ColonneAction;
use App\Enum\DestinataireQuestion;
use App\Enum\NatureDonnee;
use App\Enum\StatutQuestion;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;

/**
 * Remplace le contenu de l'analyse (story map, cas, données, exigences, glossaire, questions…)
 * par celui de data/import/analyse.json, qui reste la source de vérité pour ce contenu.
 *
 * Les remarques et les validations des cas d'utilisation, saisies sur le site, ne sont
 * jamais effacées : elles sont rattachées par le code du cas (UC-…) et retrouvent leur cas
 * après l'import. Un cas validé dont le contenu a changé passe à « modifié depuis la validation ».
 */
#[AsCommand(name: 'app:import', description: "Importe l'analyse depuis le JSON, sans toucher aux remarques ni aux validations")]
class ImportAnalyseCommand extends Command
{
    public function __construct(
        private EntityManagerInterface $em,
        #[Autowire('%kernel.project_dir%')] private string $racine,
    )
    {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addArgument('fichier', InputArgument::OPTIONAL, 'Fichier JSON à importer', 'data/import/analyse.json');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $chemin = $input->getArgument('fichier');
        if (!str_starts_with($chemin, '/') && !is_file($chemin)) {
            $chemin = $this->racine . '/' . $chemin; // lancé depuis la page de mise à jour, le dossier courant est public/
        }
        if (!is_file($chemin)) {
            $io->error("Fichier introuvable : $chemin");

            return Command::FAILURE;
        }
        $d = json_decode(file_get_contents($chemin), true, flags: JSON_THROW_ON_ERROR);

        $this->vider();
        $casImportes = [];

        $phases = [];
        foreach ($d['phases'] as $p) {
            $phases[$p['code']] = (new Phase())->setCode($p['code'])->setNom($p['nom'])->setOrdre($p['ordre']);
            $this->em->persist($phases[$p['code']]);
        }
        $etapes = [];
        foreach ($d['etapes'] as $e) {
            $etapes[$e['numero']] = (new Etape())->setNumero($e['numero'])->setNom($e['nom'])
                ->setPresentation($e['presentation'] ?? null)->setPhase($phases[$e['phase']]);
            $this->em->persist($etapes[$e['numero']]);
        }
        $taches = [];
        foreach ($d['taches'] as $t) {
            $taches[$t['code']] = (new Tache())->setCode($t['code'])->setNom($t['nom'])->setOrdre($t['ordre'])
                ->setPresentation($t['presentation'] ?? null)->setEtape($etapes[$t['etape']]);
            $this->em->persist($taches[$t['code']]);
        }
        $roles = [];
        foreach ($d['roles'] as $r) {
            $roles[$r['code']] = (new Role())->setCode($r['code'])->setLibelle($r['libelle'])->setDefinition($r['definition'] ?? null);
            $this->em->persist($roles[$r['code']]);
        }
        $iterations = [];
        foreach ($d['iterations'] ?? [] as $i) {
            $iterations[$i['numero']] = (new Iteration())->setNumero($i['numero'])->setNom($i['nom'])->setObjectif($i['objectif'] ?? null);
            $this->em->persist($iterations[$i['numero']]);
        }
        $actions = [];
        foreach ($d['actions'] as $a) {
            $action = (new Action())->setCode($a['code'])->setNom($a['nom'])->setOrdre($a['ordre'])
                ->setQuiPrecision($a['qui'] ?? null)->setCommentV1($a['v1'] ?? null)->setReglesV2($a['v2'] ?? null)
                ->setColonne(ColonneAction::from($a['colonne']))->setPictos($a['pictos'] ?? [])
                ->setTache($taches[$a['tache']])
                ->setDroitDomaine($a['droit']['domaine'] ?? null)->setDroitNiveau($a['droit']['niveau'] ?? null)
                ->setDroitPerimetre($a['droit']['perimetre'] ?? null)->setOuvertEnseignant($a['droit']['enseignant'] ?? false);
            foreach ($a['roles'] ?? [] as $code) {
                $action->addRole($roles[$code]);
            }
            if (isset($a['iteration'])) {
                $action->setIteration($iterations[$a['iteration']] ?? throw new \RuntimeException("Itération inconnue : {$a['iteration']} ({$a['code']})"));
            }
            $actions[$a['code']] = $action;
            $this->em->persist($action);
        }
        $lier = function (object $objet, array $codes) use ($actions, $io): void {
            foreach ($codes as $code) {
                if (!isset($actions[$code])) {
                    $io->warning("Action inconnue : $code");
                    continue;
                }
                $objet->addAction($actions[$code]);
            }
        };
        foreach ($d['cas'] as $c) {
            $cas = (new CasUtilisation())->setCode($c['code'])->setTitre($c['titre'])
                ->setActeurs($c['acteurs'])->setDeclencheur($c['declencheur'])->setPreconditions($c['preconditions'])
                ->setScenario($c['scenario'])->setVariantes($c['variantes'])->setResultat($c['resultat']);
            $lier($cas, $c['actions']);
            $this->em->persist($cas);
            $casImportes[$c['code']] = $cas;
        }
        foreach ($d['donnees'] as $x) {
            $donnee = (new Donnee())->setCode($x['code'])->setLibelle($x['libelle'])->setType($x['type'])
                ->setTaille($x['taille'] ?? null)->setNature(NatureDonnee::from($x['nature']))
                ->setContraintes($x['contraintes'] ?? null)->setRegle($x['regle'] ?? null)
                ->setACompleter($x['aCompleter'] ?? false);
            $lier($donnee, $x['actions']);
            $this->em->persist($donnee);
        }
        foreach ($d['exigences'] as $x) {
            $this->em->persist((new Exigence())->setCode($x['code'])->setCategorie(CategorieExigence::from($x['categorie']))
                ->setTitre($x['titre'])->setTexte($x['texte'])->setOrdre($x['ordre']));
        }
        foreach ($d['termes'] as $x) {
            $this->em->persist((new Terme())->setTerme($x['terme'])->setDefinition($x['definition']));
        }
        foreach ($d['questions'] as $x) {
            $q = (new Question())->setTexte($x['texte'])->setDestinataire(DestinataireQuestion::from($x['destinataire']))
                ->setStatut(StatutQuestion::from($x['statut']))->setReponse($x['reponse'] ?? null)
                ->setDateDecision($x['dateDecision'] ? new \DateTimeImmutable($x['dateDecision']) : null);
            $lier($q, $x['actions']);
            $this->em->persist($q);
        }
        foreach ($d['objectifs'] ?? [] as $x) {
            $this->em->persist((new Objectif())->setOrdre($x['ordre'])->setObjectif($x['objectif'])
                ->setIndicateur($x['indicateur'])->setCible($x['cible']));
        }
        foreach ($d['textes'] ?? [] as $cle => $contenu) {
            $this->em->persist((new Texte())->setCle($cle)->setContenu($contenu));
        }

        $this->em->flush();
        $io->success(sprintf('%d phases, %d étapes, %d tâches, %d actions, %d rôles, %d cas, %d données, %d exigences, %d termes, %d questions, %d objectifs, %d textes importés.',
            count($phases), count($etapes), count($taches), count($actions), count($roles),
            count($d['cas']), count($d['donnees']), count($d['exigences']), count($d['termes']), count($d['questions']),
            count($d['objectifs'] ?? []), count($d['textes'] ?? [])));
        $this->bilanRevue($io, $casImportes);

        return Command::SUCCESS;
    }

    /**
     * Signale les cas validés qui ont changé, et les remarques ou validations
     * dont le cas a disparu du JSON (elles sont conservées, pas supprimées).
     *
     * @param array<string, CasUtilisation> $cas
     */
    private function bilanRevue(SymfonyStyle $io, array $cas): void
    {
        $modifies = $orphelins = [];
        foreach ($this->em->getRepository(ValidationCas::class)->findAll() as $v) {
            $c = $cas[$v->getCasCode()] ?? null;
            if ($c === null) {
                $orphelins[$v->getCasCode()] = true;
            } elseif ($c->getEmpreinte() !== $v->getEmpreinte()) {
                $modifies[] = $v->getCasCode();
            }
        }
        $nbRemarques = 0;
        foreach ($this->em->getRepository(Remarque::class)->findAll() as $r) {
            ++$nbRemarques;
            if (!isset($cas[$r->getCasCode()])) {
                $orphelins[$r->getCasCode()] = true;
            }
        }
        $io->writeln(sprintf('Conservés : %d remarques, %d validations.', $nbRemarques,
            $this->em->getRepository(ValidationCas::class)->count([])));
        if ($modifies) {
            natsort($modifies);
            $io->note('Cas validés dont le contenu a changé (à revalider) : ' . implode(', ', $modifies));
        }
        if ($orphelins) {
            $codes = array_keys($orphelins);
            natsort($codes);
            $io->warning('Remarques ou validations rattachées à un cas absent du JSON (conservées) : ' . implode(', ', $codes));
        }
    }

    /**
     * Supprime le contenu de l'analyse, en commençant par les entités qui portent les relations.
     * Remarque et ValidationCas ne sont pas dans la liste : elles survivent à l'import.
     */
    private function vider(): void
    {
        foreach ([Question::class, Donnee::class, CasUtilisation::class, Action::class, Tache::class, Etape::class,
                  Phase::class, Role::class, Iteration::class, Exigence::class, Terme::class,
                  Objectif::class, Texte::class] as $classe) {
            foreach ($this->em->getRepository($classe)->findAll() as $objet) {
                $this->em->remove($objet);
            }
            $this->em->flush();
        }
    }
}
