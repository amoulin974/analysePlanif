<?php

namespace App\Entity;

use App\Repository\ObjectifRepository;
use Doctrine\ORM\Mapping as ORM;

/** Objectif du produit, avec son indicateur de réussite et sa cible */
#[ORM\Entity(repositoryClass: ObjectifRepository::class)]
class Objectif
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column]
    private ?int $ordre = null;

    #[ORM\Column(length: 255)]
    private ?string $objectif = null;

    #[ORM\Column(length: 255)]
    private ?string $indicateur = null;

    #[ORM\Column(length: 255)]
    private ?string $cible = null;

    public function getId(): ?int { return $this->id; }

    public function getOrdre(): ?int { return $this->ordre; }
    public function setOrdre(int $ordre): static { $this->ordre = $ordre; return $this; }

    public function getObjectif(): ?string { return $this->objectif; }
    public function setObjectif(string $objectif): static { $this->objectif = $objectif; return $this; }

    public function getIndicateur(): ?string { return $this->indicateur; }
    public function setIndicateur(string $indicateur): static { $this->indicateur = $indicateur; return $this; }

    public function getCible(): ?string { return $this->cible; }
    public function setCible(string $cible): static { $this->cible = $cible; return $this; }

    public function __toString(): string { return (string) $this->objectif; }
}
