<?php

namespace App\Command;

use App\Entity\Remarque;
use App\Entity\ValidationCas;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;

/** Exporte les remarques et les validations des cas d'utilisation en JSON (sauvegarde, partage) */
#[AsCommand(name: 'app:export-revue', description: "Exporte les remarques et validations des cas d'utilisation en JSON")]
class ExportRevueCommand extends Command
{
    public function __construct(private EntityManagerInterface $em)
    {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addArgument('fichier', InputArgument::OPTIONAL, 'Fichier JSON produit', 'data/export/revue.json');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $chemin = $input->getArgument('fichier');

        $validations = array_map(fn (ValidationCas $v) => [
            'cas' => $v->getCasCode(),
            'empreinte' => $v->getEmpreinte(),
            'valideLe' => $v->getValideLe()->format(\DATE_ATOM),
            'validePar' => $v->getValidePar(),
        ], $this->em->getRepository(ValidationCas::class)->findBy([], ['casCode' => 'ASC']));

        $remarques = array_map(fn (Remarque $r) => [
            'cas' => $r->getCasCode(),
            'texte' => $r->getTexte(),
            'auteur' => $r->getAuteur(),
            'traitee' => $r->isTraitee(),
            'creeLe' => $r->getCreeLe()->format(\DATE_ATOM),
            'modifieLe' => $r->getModifieLe()?->format(\DATE_ATOM),
        ], $this->em->getRepository(Remarque::class)->findBy([], ['casCode' => 'ASC', 'creeLe' => 'ASC']));

        if (!is_dir(dirname($chemin))) {
            mkdir(dirname($chemin), 0775, true);
        }
        file_put_contents($chemin, json_encode(['exporteLe' => (new \DateTimeImmutable())->format(\DATE_ATOM),
            'validations' => $validations, 'remarques' => $remarques],
            JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
        $io->success(sprintf('%d validations et %d remarques exportées dans %s', count($validations), count($remarques), $chemin));

        return Command::SUCCESS;
    }
}
