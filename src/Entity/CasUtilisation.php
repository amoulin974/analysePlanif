<?php

namespace App\Entity;

use App\Repository\CasUtilisationRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

/** Cas d'utilisation détaillé (UC-1…) */
#[ORM\Entity(repositoryClass: CasUtilisationRepository::class)]
class CasUtilisation
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 10, unique: true)]
    private ?string $code = null;

    #[ORM\Column(length: 255)]
    private ?string $titre = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $acteurs = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $declencheur = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $preconditions = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $scenario = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $variantes = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $resultat = null;


    #[ORM\ManyToMany(targetEntity: Action::class, inversedBy: 'casUtilisation')]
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

    public function getCode(): ?string
    {
        return $this->code;
    }

    public function setCode(string $code): static
    {
        $this->code = $code;

        return $this;
    }

    public function getTitre(): ?string
    {
        return $this->titre;
    }

    public function setTitre(string $titre): static
    {
        $this->titre = $titre;

        return $this;
    }

    public function getActeurs(): ?string
    {
        return $this->acteurs;
    }

    public function setActeurs(?string $acteurs): static
    {
        $this->acteurs = $acteurs;

        return $this;
    }

    public function getDeclencheur(): ?string
    {
        return $this->declencheur;
    }

    public function setDeclencheur(?string $declencheur): static
    {
        $this->declencheur = $declencheur;

        return $this;
    }

    public function getPreconditions(): ?string
    {
        return $this->preconditions;
    }

    public function setPreconditions(?string $preconditions): static
    {
        $this->preconditions = $preconditions;

        return $this;
    }

    public function getScenario(): ?string
    {
        return $this->scenario;
    }

    public function setScenario(?string $scenario): static
    {
        $this->scenario = $scenario;

        return $this;
    }

    public function getVariantes(): ?string
    {
        return $this->variantes;
    }

    public function setVariantes(?string $variantes): static
    {
        $this->variantes = $variantes;

        return $this;
    }

    public function getResultat(): ?string
    {
        return $this->resultat;
    }

    public function setResultat(?string $resultat): static
    {
        $this->resultat = $resultat;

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

    /**
     * Empreinte du contenu du cas (textes + actions couvertes).
     * Comparée à celle enregistrée lors de la validation.
     */
    public function getEmpreinte(): string
    {
        $actions = $this->actions->map(fn (Action $a) => $a->getCode())->toArray();
        sort($actions);

        return hash('sha256', json_encode([
            $this->titre, $this->acteurs, $this->declencheur, $this->preconditions,
            $this->scenario, $this->variantes, $this->resultat, array_values($actions),
        ], JSON_UNESCAPED_UNICODE));
    }

    public function __toString(): string
    {
        return (string) $this->code;
    }
}
