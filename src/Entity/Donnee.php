<?php

namespace App\Entity;

use App\Enum\NatureDonnee;
use App\Repository\DonneeRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

/** Donnée du dictionnaire des données */
#[ORM\Entity(repositoryClass: DonneeRepository::class)]
class Donnee
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 60, unique: true)]
    private ?string $code = null;

    #[ORM\Column(length: 255)]
    private ?string $libelle = null;

    #[ORM\Column(length: 60)]
    private ?string $type = null;

    #[ORM\Column(nullable: true)]
    private ?int $taille = null;

    #[ORM\Column(length: 30, enumType: NatureDonnee::class)]
    private ?NatureDonnee $nature = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $contraintes = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $regle = null;

    /** Donnée reprise d'une note et pas encore relue (type, taille, contraintes à confirmer) */
    #[ORM\Column(options: ['default' => false])]
    private bool $aCompleter = false;

    #[ORM\ManyToMany(targetEntity: Action::class, inversedBy: 'donnees')]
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

    public function getLibelle(): ?string
    {
        return $this->libelle;
    }

    public function setLibelle(string $libelle): static
    {
        $this->libelle = $libelle;

        return $this;
    }

    public function getType(): ?string
    {
        return $this->type;
    }

    public function setType(string $type): static
    {
        $this->type = $type;

        return $this;
    }

    public function getTaille(): ?int
    {
        return $this->taille;
    }

    public function setTaille(?int $taille): static
    {
        $this->taille = $taille;

        return $this;
    }

    public function getNature(): ?NatureDonnee
    {
        return $this->nature;
    }

    public function setNature(NatureDonnee $nature): static
    {
        $this->nature = $nature;

        return $this;
    }

    public function getContraintes(): ?string
    {
        return $this->contraintes;
    }

    public function setContraintes(?string $contraintes): static
    {
        $this->contraintes = $contraintes;

        return $this;
    }

    public function getRegle(): ?string
    {
        return $this->regle;
    }

    public function setRegle(?string $regle): static
    {
        $this->regle = $regle;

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

    public function isACompleter(): bool
    {
        return $this->aCompleter;
    }

    public function setACompleter(bool $aCompleter): static
    {
        $this->aCompleter = $aCompleter;

        return $this;
    }

    public function __toString(): string
    {
        return (string) $this->code;
    }
}
