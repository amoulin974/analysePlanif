<?php

namespace App\Entity;

use App\Enum\ColonneAction;
use App\Repository\ActionRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

/** Action d'une tâche (ex. 3.5.1) */
#[ORM\Entity(repositoryClass: ActionRepository::class)]
class Action
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 12, unique: true)]
    private ?string $code = null;

    #[ORM\Column(length: 255)]
    private ?string $nom = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $quiPrecision = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $commentV1 = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $reglesV2 = null;

    #[ORM\Column(length: 30, enumType: ColonneAction::class)]
    private ?ColonneAction $colonne = null;

    #[ORM\Column]
    private array $pictos = [];

    #[ORM\Column]
    private ?int $ordre = null;

    /** Droit demandé : tous, planification, financier, les-deux, administrateur */
    #[ORM\Column(length: 20, nullable: true)]
    private ?string $droitDomaine = null;

    /** lecture ou modification (vide pour tous et administrateur) */
    #[ORM\Column(length: 15, nullable: true)]
    private ?string $droitNiveau = null;

    /** Périmètre minimal : composante, département, formation, pôle, module */
    #[ORM\Column(length: 15, nullable: true)]
    private ?string $droitPerimetre = null;

    /** Aussi ouverte à l'enseignant sur ses modules, par ses interventions */
    #[ORM\Column(options: ['default' => false])]
    private bool $ouvertEnseignant = false;

    #[ORM\ManyToOne(inversedBy: 'actions')]
    #[ORM\JoinColumn(nullable: false)]
    private ?Tache $tache = null;

    #[ORM\ManyToOne(inversedBy: 'actions')]
    #[ORM\JoinColumn(nullable: true)]
    private ?Iteration $iteration = null;

    #[ORM\ManyToMany(targetEntity: Role::class, inversedBy: 'actions')]
    #[ORM\OrderBy(['code' => 'ASC'])]
    /** @var Collection<int, Role> */
    private Collection $roles;

    #[ORM\ManyToMany(targetEntity: CasUtilisation::class, mappedBy: 'actions')]
    /** @var Collection<int, CasUtilisation> */
    private Collection $casUtilisation;

    #[ORM\ManyToMany(targetEntity: Donnee::class, mappedBy: 'actions')]
    /** @var Collection<int, Donnee> */
    private Collection $donnees;

    #[ORM\ManyToMany(targetEntity: Question::class, mappedBy: 'actions')]
    /** @var Collection<int, Question> */
    private Collection $questions;

    public function __construct()
    {
        $this->roles = new ArrayCollection();
        $this->casUtilisation = new ArrayCollection();
        $this->donnees = new ArrayCollection();
        $this->questions = new ArrayCollection();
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

    public function getNom(): ?string
    {
        return $this->nom;
    }

    public function setNom(string $nom): static
    {
        $this->nom = $nom;

        return $this;
    }

    public function getQuiPrecision(): ?string
    {
        return $this->quiPrecision;
    }

    public function setQuiPrecision(?string $quiPrecision): static
    {
        $this->quiPrecision = $quiPrecision;

        return $this;
    }

    public function getCommentV1(): ?string
    {
        return $this->commentV1;
    }

    public function setCommentV1(?string $commentV1): static
    {
        $this->commentV1 = $commentV1;

        return $this;
    }

    public function getReglesV2(): ?string
    {
        return $this->reglesV2;
    }

    public function setReglesV2(?string $reglesV2): static
    {
        $this->reglesV2 = $reglesV2;

        return $this;
    }

    public function getColonne(): ?ColonneAction
    {
        return $this->colonne;
    }

    public function setColonne(ColonneAction $colonne): static
    {
        $this->colonne = $colonne;

        return $this;
    }

    public function getPictos(): array
    {
        return $this->pictos;
    }

    public function setPictos(array $pictos): static
    {
        $this->pictos = $pictos;

        return $this;
    }

    public function getOrdre(): ?int
    {
        return $this->ordre;
    }

    public function setOrdre(int $ordre): static
    {
        $this->ordre = $ordre;

        return $this;
    }

    public function getTache(): ?Tache
    {
        return $this->tache;
    }

    public function setTache(?Tache $tache): static
    {
        $this->tache = $tache;

        return $this;
    }

    public function getIteration(): ?Iteration
    {
        return $this->iteration;
    }

    public function setIteration(?Iteration $iteration): static
    {
        $this->iteration = $iteration;

        return $this;
    }

    /** @return Collection<int, Role> */
    public function getRoles(): Collection
    {
        return $this->roles;
    }

    public function addRole(Role $item): static
    {
        if (!$this->roles->contains($item)) {
            $this->roles->add($item);
        }

        return $this;
    }

    public function removeRole(Role $item): static
    {
        $this->roles->removeElement($item);

        return $this;
    }

    /** @return Collection<int, CasUtilisation> */
    public function getCasUtilisation(): Collection
    {
        return $this->casUtilisation;
    }

    /** @return Collection<int, Donnee> */
    public function getDonnees(): Collection
    {
        return $this->donnees;
    }

    /** @return Collection<int, Question> */
    public function getQuestions(): Collection
    {
        return $this->questions;
    }

    public function __toString(): string
    {
        return $this->code.' '.$this->nom;
    }

    public function getDroitDomaine(): ?string { return $this->droitDomaine; }
    public function setDroitDomaine(?string $v): static { $this->droitDomaine = $v; return $this; }

    public function getDroitNiveau(): ?string { return $this->droitNiveau; }
    public function setDroitNiveau(?string $v): static { $this->droitNiveau = $v; return $this; }

    public function getDroitPerimetre(): ?string { return $this->droitPerimetre; }
    public function setDroitPerimetre(?string $v): static { $this->droitPerimetre = $v; return $this; }

    public function isOuvertEnseignant(): bool { return $this->ouvertEnseignant; }
    public function setOuvertEnseignant(bool $v): static { $this->ouvertEnseignant = $v; return $this; }

    /** Droit demandé, en clair : « Modification en planification sur un module ou au-dessus ; aussi l'enseignant sur ses modules » */
    public function getDroitLibelle(): ?string
    {
        $texte = match ($this->droitDomaine) {
            null => null,
            'tous' => 'Tout utilisateur connecté',
            'administrateur' => 'Administrateur',
            default => sprintf('%s %s sur %s',
                $this->droitNiveau === 'lecture' ? 'Lecture' : 'Modification',
                match ($this->droitDomaine) {
                    'financier' => 'financière',
                    'les-deux' => 'en planification ou financière',
                    default => 'en planification',
                },
                match ($this->droitPerimetre) {
                    'composante' => 'la composante',
                    'département' => 'un département ou au-dessus',
                    'formation' => 'une formation ou au-dessus',
                    'pôle' => 'un pôle ou au-dessus',
                    'module' => 'un module ou au-dessus',
                    default => 'un périmètre',
                }),
        };
        if ($texte !== null && $this->ouvertEnseignant) {
            $texte .= " ; aussi l'enseignant sur ses modules";
        }

        return $texte;
    }
}
