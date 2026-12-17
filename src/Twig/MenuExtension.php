<?php

namespace App\Twig;

use App\Entity\Question;
use App\Enum\StatutQuestion;
use Doctrine\ORM\EntityManagerInterface;
use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

/** Fonctions du menu du site : nombre de questions ouvertes, affiché à côté du lien « Questions » */
class MenuExtension extends AbstractExtension
{
    private ?int $nbOuvertes = null;

    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function getFunctions(): array
    {
        return [new TwigFunction('nb_questions_ouvertes', $this->nbQuestionsOuvertes(...))];
    }

    public function nbQuestionsOuvertes(): int
    {
        return $this->nbOuvertes ??= (int) $this->em->createQueryBuilder()
            ->select('COUNT(q.id)')->from(Question::class, 'q')
            ->where('q.statut != :tranchee')->setParameter('tranchee', StatutQuestion::TRANCHEE)
            ->getQuery()->getSingleScalarResult();
    }
}
