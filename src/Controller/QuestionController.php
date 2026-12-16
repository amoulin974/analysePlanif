<?php

namespace App\Controller;

use App\Entity\Question;
use App\Enum\DestinataireQuestion;
use App\Enum\StatutQuestion;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class QuestionController extends AbstractController
{
    #[Route('/questions', name: 'questions')]
    public function index(EntityManagerInterface $em): Response
    {
        $questions = $em->createQueryBuilder()
            ->select('q', 'a')->from(Question::class, 'q')->leftJoin('q.actions', 'a')
            ->orderBy('q.id')->getQuery()->getResult();

        // questions ouvertes, groupées par destinataire (dans l'ordre de la liste de valeurs)
        $ouvertes = [];
        foreach (DestinataireQuestion::cases() as $d) {
            $ouvertes[$d->value] = ['destinataire' => $d, 'questions' => []];
        }
        // décisions : questions tranchées, la plus récente d'abord
        $decisions = [];
        foreach ($questions as $q) {
            if (StatutQuestion::TRANCHEE === $q->getStatut()) {
                $decisions[] = $q;
            } else {
                $ouvertes[$q->getDestinataire()->value]['questions'][] = $q;
            }
        }
        usort($decisions, fn (Question $a, Question $b) => ($b->getDateDecision() <=> $a->getDateDecision()) ?: $b->getId() <=> $a->getId());

        return $this->render('questions/index.html.twig', [
            'ouvertes' => array_filter($ouvertes, fn ($g) => $g['questions']),
            'nbOuvertes' => count($questions) - count($decisions),
            'decisions' => $decisions,
        ]);
    }
}
