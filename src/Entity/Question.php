<?php

namespace App\Entity;

use App\Enum\DestinataireQuestion;
use App\Enum\StatutQuestion;
use App\Repository\QuestionRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

/** Question ouverte ou décision prise */
#[ORM\Entity(repositoryClass: QuestionRepository::class)]
class Question
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(type: Types::TEXT)]
    private ?string $texte = null;

    #[ORM\Column(length: 30, enumType: DestinataireQuestion::class)]
    private ?DestinataireQuestion $destinataire = null;

    #[ORM\Column(length: 30, enumType: StatutQuestion::class)]
    private ?StatutQuestion $statut = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $reponse = null;

    #[ORM\Column(type: Types::DATE_IMMUTABLE, nullable: true)]
    private ?\DateTimeImmutable $dateDecision = null;

    #[ORM\ManyToMany(targetEntity: Action::class, inversedBy: 'questions')]
    #[ORM\OrderBy(['code' => 'ASC'])]
    /** @var Collection<int, Action> */
    private Collection $actions;

    public function __construct()
    {
        $this->actions = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTexte(): ?string
    {
        return $this->texte;
    }

    public function setTexte(string $texte): static
    {
        $this->texte = $texte;

        return $this;
    }

    public function getDestinataire(): ?DestinataireQuestion
    {
        return $this->destinataire;
    }

    public function setDestinataire(DestinataireQuestion $destinataire): static
    {
        $this->destinataire = $destinataire;

        return $this;
    }

    public function getStatut(): ?StatutQuestion
    {
        return $this->statut;
    }

    public function setStatut(StatutQuestion $statut): static
    {
        $this->statut = $statut;

        return $this;
    }

    public function getReponse(): ?string
    {
        return $this->reponse;
    }

    public function setReponse(?string $reponse): static
    {
        $this->reponse = $reponse;

        return $this;
    }

    public function getDateDecision(): ?\DateTimeImmutable
    {
        return $this->dateDecision;
    }

    public function setDateDecision(?\DateTimeImmutable $dateDecision): static
    {
        $this->dateDecision = $dateDecision;

        return $this;
    }

    /** @return Collection<int, Action> */
    public function getActions(): Collection
    {
        return $this->actions;
    }

    public function addAction(Action $item): static
    {
        if (!$this->actions->contains($item)) {
            $this->actions->add($item);
        }

        return $this;
    }

    public function removeAction(Action $item): static
    {
        $this->actions->removeElement($item);

        return $this;
    }

    public function __toString(): string
    {
        return mb_strimwidth((string) $this->texte, 0, 80, '…');
    }
}
