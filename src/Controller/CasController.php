<?php

namespace App\Controller;

use App\Entity\CasUtilisation;
use App\Entity\Remarque;
use App\Entity\ValidationCas;
use App\Service\RevueCas;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class CasController extends AbstractController
{
    #[Route('/cas', name: 'cas_liste', methods: ['GET'])]
    public function liste(EntityManagerInterface $em, RevueCas $revue): Response
    {
        $cas = $this->tousLesCas($em);

        return $this->render('cas/index.html.twig', [
            'cas' => $cas,
            'etats' => $revue->etats($cas),
            'remarques' => $revue->comptesRemarques(),
        ]);
    }

    #[Route('/cas/{code}', name: 'cas', requirements: ['code' => 'UC-\d+'], methods: ['GET'])]
    public function show(string $code, EntityManagerInterface $em, RevueCas $revue): Response
    {
        $tous = $this->tousLesCas($em);
        $pos = null;
        foreach ($tous as $i => $c) {
            if ($c->getCode() === $code) {
                $pos = $i;
            }
        }
        if ($pos === null) {
            throw $this->createNotFoundException("Cas d'utilisation $code inconnu");
        }
        $validation = $em->getRepository(ValidationCas::class)->findOneBy(['casCode' => $code]);

        return $this->render('cas/show.html.twig', [
            'c' => $tous[$pos],
            'precedent' => $tous[$pos - 1] ?? null,
            'suivant' => $tous[$pos + 1] ?? null,
            'validation' => $validation,
            'etat' => $revue->etat($tous[$pos], $validation),
            'remarques' => $em->getRepository(Remarque::class)->findBy(['casCode' => $code], ['creeLe' => 'ASC']),
        ]);
    }

    /** Valider le cas (ou le revalider après modification), ou annuler la validation */
    #[Route('/cas/{code}/validation', name: 'cas_validation', requirements: ['code' => 'UC-\d+'], methods: ['POST'])]
    public function validation(string $code, Request $request, EntityManagerInterface $em): Response
    {
        $this->verifierJeton($request);
        $cas = $em->getRepository(CasUtilisation::class)->findOneBy(['code' => $code])
            ?? throw $this->createNotFoundException("Cas d'utilisation $code inconnu");
        $validation = $em->getRepository(ValidationCas::class)->findOneBy(['casCode' => $code]);

        if ($request->request->get('action') === 'annuler') {
            if ($validation) {
                $em->remove($validation);
            }
        } else {
            $validation ??= (new ValidationCas())->setCasCode($code);
            $validation->setEmpreinte($cas->getEmpreinte())
                ->setValideLe(new \DateTimeImmutable())
                ->setValidePar(trim((string) $request->request->get('auteur')) ?: null);
            $em->persist($validation);
        }
        $em->flush();

        return $this->redirectToRoute('cas', ['code' => $code, '_fragment' => 'validation']);
    }

    #[Route('/cas/{code}/remarques', name: 'remarque_ajouter', requirements: ['code' => 'UC-\d+'], methods: ['POST'])]
    public function ajouterRemarque(string $code, Request $request, EntityManagerInterface $em): Response
    {
        $this->verifierJeton($request);
        $em->getRepository(CasUtilisation::class)->findOneBy(['code' => $code])
            ?? throw $this->createNotFoundException("Cas d'utilisation $code inconnu");
        $texte = trim((string) $request->request->get('texte'));
        if ($texte !== '') {
            $em->persist((new Remarque())->setCasCode($code)->setTexte($texte)
                ->setAuteur(trim((string) $request->request->get('auteur')) ?: null));
            $em->flush();
        }

        return $this->redirectToRoute('cas', ['code' => $code, '_fragment' => 'remarques']);
    }

    #[Route('/remarques/{id}', name: 'remarque_modifier', requirements: ['id' => '\d+'], methods: ['POST'])]
    public function modifierRemarque(Remarque $remarque, Request $request, EntityManagerInterface $em): Response
    {
        $this->verifierJeton($request);
        if ($request->request->has('texte')) {
            $texte = trim((string) $request->request->get('texte'));
            if ($texte !== '') {
                $remarque->setTexte($texte)->setAuteur(trim((string) $request->request->get('auteur')) ?: null);
            }
        }
        if ($request->request->has('traitee')) {
            $remarque->setTraitee($request->request->get('traitee') === '1');
        }
        $remarque->setModifieLe(new \DateTimeImmutable());
        $em->flush();

        return $this->redirectToRoute('cas', ['code' => $remarque->getCasCode(), '_fragment' => 'remarque-' . $remarque->getId()]);
    }

    #[Route('/remarques/{id}/supprimer', name: 'remarque_supprimer', requirements: ['id' => '\d+'], methods: ['POST'])]
    public function supprimerRemarque(Remarque $remarque, Request $request, EntityManagerInterface $em): Response
    {
        $this->verifierJeton($request);
        $code = $remarque->getCasCode();
        $em->remove($remarque);
        $em->flush();

        return $this->redirectToRoute('cas', ['code' => $code, '_fragment' => 'remarques']);
    }

    /** Les formulaires de revue portent un jeton anti-CSRF : une autre page ne peut pas les envoyer à la place de l'utilisateur */
    private function verifierJeton(Request $request): void
    {
        if (!$this->isCsrfTokenValid('revue', (string) $request->request->get('_jeton'))) {
            throw $this->createAccessDeniedException('Jeton de formulaire invalide : rechargez la page et recommencez.');
        }
    }

    /** @return list<CasUtilisation> triés par numéro (UC-2 avant UC-10) */
    private function tousLesCas(EntityManagerInterface $em): array
    {
        $cas = $em->createQueryBuilder()
            ->select('c', 'a', 't')
            ->from(CasUtilisation::class, 'c')
            ->leftJoin('c.actions', 'a')
            ->leftJoin('a.tache', 't')
            ->getQuery()->getResult();
        usort($cas, fn ($x, $y) => (int) substr($x->getCode(), 3) <=> (int) substr($y->getCode(), 3));

        return $cas;
    }
}
