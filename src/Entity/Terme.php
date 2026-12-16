<?php

namespace App\Entity;

use App\Repository\TermeRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

/** Terme du glossaire */
#[ORM\Entity(repositoryClass: TermeRepository::class)]
class Terme
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 100, unique: true)]
    private ?string $terme = null;

    #[ORM\Column(type: Types::TEXT)]
    private ?string $definition = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTerme(): ?string
    {
        return $this->terme;
    }

    public function setTerme(string $terme): static
    {
        $this->terme = $terme;

        return $this;
    }

    public function getDefinition(): ?string
    {
        return $this->definition;
    }

    public function setDefinition(string $definition): static
    {
        $this->definition = $definition;

        return $this;
    }

    public function __toString(): string
    {
        return (string) $this->terme;
    }
}
