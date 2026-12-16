<?php

namespace App\Entity;

use App\Repository\RemarqueRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

/**
 * Remarque saisie en séance de relecture sur un cas d'utilisation.
 * Rattachée par le code du cas (UC-…) et non par une relation :
 * l'import du JSON recrée les cas sans toucher aux remarques.
 */
#[ORM\Entity(repositoryClass: RemarqueRepository::class)]
#[ORM\Index(columns: ['cas_code'])]
class Remarque
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 10)]
    private ?string $casCode = null;

    #[ORM\Column(type: Types::TEXT)]
    private ?string $texte = null;

    #[ORM\Column(length: 100, nullable: true)]
    private ?string $auteur = null;

    #[ORM\Column]
    private bool $traitee = false;

    #[ORM\Column]
    private ?\DateTimeImmutable $creeLe = null;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $modifieLe = null;

    public function __construct()
    {
        $this->creeLe = new \DateTimeImmutable();
    }

    public function getId(): ?int { return $this->id; }

    public function getCasCode(): ?string { return $this->casCode; }
    public function setCasCode(string $casCode): static { $this->casCode = $casCode; return $this; }

    public function getTexte(): ?string { return $this->texte; }
    public function setTexte(string $texte): static { $this->texte = $texte; return $this; }

    public function getAuteur(): ?string { return $this->auteur; }
    public function setAuteur(?string $auteur): static { $this->auteur = $auteur; return $this; }

    public function isTraitee(): bool { return $this->traitee; }
    public function setTraitee(bool $traitee): static { $this->traitee = $traitee; return $this; }

    public function getCreeLe(): ?\DateTimeImmutable { return $this->creeLe; }
    public function setCreeLe(\DateTimeImmutable $creeLe): static { $this->creeLe = $creeLe; return $this; }

    public function getModifieLe(): ?\DateTimeImmutable { return $this->modifieLe; }
    public function setModifieLe(?\DateTimeImmutable $modifieLe): static { $this->modifieLe = $modifieLe; return $this; }
}
