<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261203072120 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE "action" (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, code VARCHAR(12) NOT NULL, nom VARCHAR(255) NOT NULL, qui_precision CLOB DEFAULT NULL, comment_v1 CLOB DEFAULT NULL, regles_v2 CLOB DEFAULT NULL, colonne VARCHAR(30) NOT NULL, pictos CLOB NOT NULL, ordre INTEGER NOT NULL, tache_id INTEGER NOT NULL, iteration_id INTEGER DEFAULT NULL, CONSTRAINT FK_47CC8C92D2235D39 FOREIGN KEY (tache_id) REFERENCES tache (id) NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_47CC8C921B48E3E1 FOREIGN KEY (iteration_id) REFERENCES iteration (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_47CC8C9277153098 ON "action" (code)');
        $this->addSql('CREATE INDEX IDX_47CC8C92D2235D39 ON "action" (tache_id)');
        $this->addSql('CREATE INDEX IDX_47CC8C921B48E3E1 ON "action" (iteration_id)');
        $this->addSql('CREATE TABLE action_role (action_id INTEGER NOT NULL, role_id INTEGER NOT NULL, PRIMARY KEY (action_id, role_id), CONSTRAINT FK_218831649D32F035 FOREIGN KEY (action_id) REFERENCES "action" (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_21883164D60322AC FOREIGN KEY (role_id) REFERENCES role (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_218831649D32F035 ON action_role (action_id)');
        $this->addSql('CREATE INDEX IDX_21883164D60322AC ON action_role (role_id)');
        $this->addSql('CREATE TABLE cas_utilisation (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, code VARCHAR(10) NOT NULL, titre VARCHAR(255) NOT NULL, acteurs CLOB DEFAULT NULL, declencheur CLOB DEFAULT NULL, preconditions CLOB DEFAULT NULL, scenario CLOB DEFAULT NULL, variantes CLOB DEFAULT NULL, resultat CLOB DEFAULT NULL, donnees_mcd CLOB DEFAULT NULL)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_73E1ABA77153098 ON cas_utilisation (code)');
        $this->addSql('CREATE TABLE cas_utilisation_action (cas_utilisation_id INTEGER NOT NULL, action_id INTEGER NOT NULL, PRIMARY KEY (cas_utilisation_id, action_id), CONSTRAINT FK_1B71645CDFC45981 FOREIGN KEY (cas_utilisation_id) REFERENCES cas_utilisation (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_1B71645C9D32F035 FOREIGN KEY (action_id) REFERENCES "action" (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_1B71645CDFC45981 ON cas_utilisation_action (cas_utilisation_id)');
        $this->addSql('CREATE INDEX IDX_1B71645C9D32F035 ON cas_utilisation_action (action_id)');
        $this->addSql('CREATE TABLE donnee (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, code VARCHAR(60) NOT NULL, libelle VARCHAR(255) NOT NULL, type VARCHAR(60) NOT NULL, taille INTEGER DEFAULT NULL, nature VARCHAR(30) NOT NULL, contraintes CLOB DEFAULT NULL, regle CLOB DEFAULT NULL)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_8527605C77153098 ON donnee (code)');
        $this->addSql('CREATE TABLE donnee_action (donnee_id INTEGER NOT NULL, action_id INTEGER NOT NULL, PRIMARY KEY (donnee_id, action_id), CONSTRAINT FK_FB185295C310CCAD FOREIGN KEY (donnee_id) REFERENCES donnee (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_FB1852959D32F035 FOREIGN KEY (action_id) REFERENCES "action" (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_FB185295C310CCAD ON donnee_action (donnee_id)');
        $this->addSql('CREATE INDEX IDX_FB1852959D32F035 ON donnee_action (action_id)');
        $this->addSql('CREATE TABLE etape (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, numero INTEGER NOT NULL, nom VARCHAR(255) NOT NULL, presentation CLOB DEFAULT NULL, phase_id INTEGER NOT NULL, CONSTRAINT FK_285F75DD99091188 FOREIGN KEY (phase_id) REFERENCES phase (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_285F75DDF55AE19E ON etape (numero)');
        $this->addSql('CREATE INDEX IDX_285F75DD99091188 ON etape (phase_id)');
        $this->addSql('CREATE TABLE exigence (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, code VARCHAR(10) NOT NULL, categorie VARCHAR(30) NOT NULL, titre VARCHAR(255) NOT NULL, texte CLOB NOT NULL, ordre INTEGER NOT NULL)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_1BFE569D77153098 ON exigence (code)');
        $this->addSql('CREATE TABLE iteration (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, numero INTEGER NOT NULL, nom VARCHAR(255) NOT NULL, objectif CLOB DEFAULT NULL)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_EED1D11DF55AE19E ON iteration (numero)');
        $this->addSql('CREATE TABLE phase (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, code VARCHAR(5) NOT NULL, nom VARCHAR(255) NOT NULL, ordre INTEGER NOT NULL)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_B1BDD6CB77153098 ON phase (code)');
        $this->addSql('CREATE TABLE question (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, texte CLOB NOT NULL, destinataire VARCHAR(30) NOT NULL, statut VARCHAR(30) NOT NULL, reponse CLOB DEFAULT NULL, date_decision DATE DEFAULT NULL)');
        $this->addSql('CREATE TABLE question_action (question_id INTEGER NOT NULL, action_id INTEGER NOT NULL, PRIMARY KEY (question_id, action_id), CONSTRAINT FK_4091A39A1E27F6BF FOREIGN KEY (question_id) REFERENCES question (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_4091A39A9D32F035 FOREIGN KEY (action_id) REFERENCES "action" (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_4091A39A1E27F6BF ON question_action (question_id)');
        $this->addSql('CREATE INDEX IDX_4091A39A9D32F035 ON question_action (action_id)');
        $this->addSql('CREATE TABLE role (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, code VARCHAR(30) NOT NULL, libelle VARCHAR(255) NOT NULL, definition CLOB DEFAULT NULL)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_57698A6A77153098 ON role (code)');
        $this->addSql('CREATE TABLE tache (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, code VARCHAR(10) NOT NULL, nom VARCHAR(255) NOT NULL, presentation CLOB DEFAULT NULL, ordre INTEGER NOT NULL, etape_id INTEGER NOT NULL, CONSTRAINT FK_938720754A8CA2AD FOREIGN KEY (etape_id) REFERENCES etape (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_9387207577153098 ON tache (code)');
        $this->addSql('CREATE INDEX IDX_938720754A8CA2AD ON tache (etape_id)');
        $this->addSql('CREATE TABLE terme (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, terme VARCHAR(100) NOT NULL, definition CLOB NOT NULL)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_7C768A207C768A20 ON terme (terme)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('DROP TABLE "action"');
        $this->addSql('DROP TABLE action_role');
        $this->addSql('DROP TABLE cas_utilisation');
        $this->addSql('DROP TABLE cas_utilisation_action');
        $this->addSql('DROP TABLE donnee');
        $this->addSql('DROP TABLE donnee_action');
        $this->addSql('DROP TABLE etape');
        $this->addSql('DROP TABLE exigence');
        $this->addSql('DROP TABLE iteration');
        $this->addSql('DROP TABLE phase');
        $this->addSql('DROP TABLE question');
        $this->addSql('DROP TABLE question_action');
        $this->addSql('DROP TABLE role');
        $this->addSql('DROP TABLE tache');
        $this->addSql('DROP TABLE terme');
    }
}
