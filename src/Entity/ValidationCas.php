<?php

namespace App\Entity;

use App\Repository\ValidationCasRepository;
use Doctrine\ORM\Mapping as ORM;

/**
 * Validation d'un cas d'utilisation, rattachée par son code (UC-…).
 * L'empreinte est celle du cas au moment de la validation : si le cas
 * change ensuite (nouvel import), il passe à « modifié depuis la validation ».
 * Pas de ligne = « à relire ».
 */
#[ORM\Entity(repositoryClass: ValidationCasRepository::class)]
class ValidationCas
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 10, unique: true)]
    private ?string $casCode = null;

    #[ORM\Column(length: 64)]
    private ?string $empreinte = null;

    #[ORM\Column]
    private ?\DateTimeImmutable $valideLe = null;

    #[ORM\Column(length: 100, nullable: true)]
    private ?string $validePar = null;

    public function getId(): ?int { return $this->id; }

    public function getCasCode(): ?string { return $this->casCode; }
    public function setCasCode(string $casCode): static { $this->casCode = $casCode; return $this; }

    public function getEmpreinte(): ?string { return $this->empreinte; }
    public function setEmpreinte(string $empreinte): static { $this->empreinte = $empreinte; return $this; }

    public function getValideLe(): ?\DateTimeImmutable { return $this->valideLe; }
    public function setValideLe(\DateTimeImmutable $valideLe): static { $this->valideLe = $valideLe; return $this; }

    public function getValidePar(): ?string { return $this->validePar; }
    public function setValidePar(?string $validePar): static { $this->validePar = $validePar; return $this; }
}
