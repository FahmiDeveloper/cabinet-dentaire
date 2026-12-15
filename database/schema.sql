-- Schema complet (lecture manuelle). En pratique, Flyway applique automatiquement V1+V2+V3 au demarrage du backend.

-- Cabinet Dentaire - schema initial (PostgreSQL)
-- Applique automatiquement par Flyway au demarrage du backend.

CREATE TABLE app_user (
    id            BIGSERIAL PRIMARY KEY,
    nom           VARCHAR(120) NOT NULL,
    email         VARCHAR(180) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role          VARCHAR(20)  NOT NULL CHECK (role IN ('DOCTEUR', 'SECRETARIAT')),
    actif         BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE cabinet_settings (
    id                BIGSERIAL PRIMARY KEY,
    nom_cabinet       VARCHAR(160) NOT NULL,
    ville             VARCHAR(80),
    slogan            VARCHAR(255),
    telephone         VARCHAR(40),
    whatsapp          VARCHAR(40),
    email             VARCHAR(180),
    adresse           VARCHAR(255),
    horaires          TEXT,
    a_propos          TEXT,
    annonce_active    BOOLEAN NOT NULL DEFAULT FALSE,
    annonce_texte     TEXT,
    maps_query        VARCHAR(255),
    logo_url          VARCHAR(500),
    facebook_url      VARCHAR(500),
    instagram_url     VARCHAR(500),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE soin (
    id               BIGSERIAL PRIMARY KEY,
    titre            VARCHAR(160) NOT NULL,
    slug             VARCHAR(180) NOT NULL UNIQUE,
    description_courte VARCHAR(500),
    description      TEXT,
    indications      TEXT,
    deroulement      TEXT,
    image_url        VARCHAR(500),
    icone            VARCHAR(60),
    a_la_une         BOOLEAN NOT NULL DEFAULT FALSE,
    visible          BOOLEAN NOT NULL DEFAULT TRUE,
    ordre            INTEGER NOT NULL DEFAULT 0,
    vues             BIGINT  NOT NULL DEFAULT 0,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE demande_rdv (
    id              BIGSERIAL PRIMARY KEY,
    nom_patient     VARCHAR(160) NOT NULL,
    telephone       VARCHAR(40)  NOT NULL,
    motif           VARCHAR(160),
    soin_id         BIGINT REFERENCES soin(id) ON DELETE SET NULL,
    creneau         VARCHAR(20) CHECK (creneau IN ('MATIN', 'APRES_MIDI')),
    date_souhaitee  DATE,
    message         TEXT,
    statut          VARCHAR(20) NOT NULL DEFAULT 'NOUVEAU'
                    CHECK (statut IN ('NOUVEAU', 'CONFIRME', 'REPORTE', 'TRAITE')),
    note_interne    TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_rdv_statut ON demande_rdv(statut);
CREATE INDEX idx_rdv_created ON demande_rdv(created_at DESC);

CREATE TABLE membre_equipe (
    id        BIGSERIAL PRIMARY KEY,
    nom       VARCHAR(160) NOT NULL,
    role      VARCHAR(120),
    bio       TEXT,
    photo_url VARCHAR(500),
    ordre     INTEGER NOT NULL DEFAULT 0,
    visible   BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE photo_galerie (
    id        BIGSERIAL PRIMARY KEY,
    titre     VARCHAR(160),
    categorie VARCHAR(30) NOT NULL DEFAULT 'CABINET'
              CHECK (categorie IN ('CABINET', 'EQUIPE', 'EQUIPEMENT')),
    image_url VARCHAR(500) NOT NULL,
    ordre     INTEGER NOT NULL DEFAULT 0,
    visible   BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE faq (
    id       BIGSERIAL PRIMARY KEY,
    question VARCHAR(300) NOT NULL,
    reponse  TEXT NOT NULL,
    ordre    INTEGER NOT NULL DEFAULT 0,
    visible  BOOLEAN NOT NULL DEFAULT TRUE
);

-- ===== V2 donnees initiales =====

-- Contenu initial editable depuis l'administration (remplacer par les vrais contenus du cabinet).
INSERT INTO cabinet_settings (nom_cabinet, ville, slogan, telephone, whatsapp, email, adresse, horaires, a_propos, annonce_active, maps_query)
VALUES (
  'Cabinet Dentaire', 'Tunis',
  'Votre sourire, notre priorite',
  '+216 71 000 000', '+216 98 000 000', 'contact@cabinet-dentaire.tn',
  'Avenue Habib Bourguiba, Tunis',
  'Lundi - Vendredi : 08h30 - 17h30' || chr(10) || 'Samedi : 09h00 - 13h00' || chr(10) || 'Dimanche : Ferme (urgences sur appel)',
  'Cabinet dentaire a Tunis : soins conservateurs, implantologie, orthodontie, esthetique dentaire et urgences. Une prise en charge douce, des equipements modernes et des normes strictes d''hygiene et de sterilisation.',
  FALSE, 'Avenue Habib Bourguiba Tunis'
);

INSERT INTO soin (titre, slug, description_courte, description, indications, deroulement, icone, a_la_une, ordre) VALUES
 ('Soins conservateurs', 'soins-conservateurs', 'Traitement des caries et restauration des dents.', 'Nettoyage de la carie puis obturation avec des materiaux esthetiques pour conserver la dent naturelle.', 'Douleur au froid/chaud, carie visible.', 'Examen, anesthesie locale douce, retrait de la carie, obturation, polissage.', 'shield', TRUE, 1),
 ('Implantologie', 'implantologie', 'Remplacement durable d''une ou plusieurs dents manquantes.', 'Pose d''un implant en titane qui soutient une couronne, pour retrouver fonction et esthetique.', 'Dent manquante, prothese instable.', 'Bilan et scanner 3D, pose de l''implant, cicatrisation, couronne sur mesure.', 'anchor', TRUE, 2),
 ('Orthodontie', 'orthodontie', 'Alignement des dents pour enfants et adultes.', 'Appareil fixe ou gouttieres transparentes pour corriger l''alignement et l''occlusion.', 'Dents chevauchees, ecarts, malocclusion.', 'Empreinte numerique, plan de traitement, controles reguliers.', 'align', TRUE, 3),
 ('Esthetique dentaire & blanchiment', 'esthetique-blanchiment', 'Un sourire plus lumineux en toute securite.', 'Blanchiment professionnel, facettes et corrections esthetiques adaptees a chaque sourire.', 'Dents jaunes, taches, dents inegales.', 'Diagnostic de la teinte, blanchiment encadre, conseils d''entretien.', 'sparkles', TRUE, 4),
 ('Soins pediatriques', 'soins-pediatriques', 'Des visites douces pour les plus jeunes patients.', 'Prevention, detartrage doux, scelement des sillons et soins des dents de lait.', 'Premieres visites, caries de l''enfant.', 'Accueil ludique, examen sans douleur, prevention avec les parents.', 'smile', FALSE, 5),
 ('Chirurgie dentaire', 'chirurgie-dentaire', 'Extractions et chirurgie orale en toute serenite.', 'Extractions simples ou complexes (dents de sagesse), chirurgie pre-implantaire.', 'Dent de sagesse douloureuse, dent cassee ou infectee.', 'Anesthesie locale, extraction douce, consignes post-operatoires.', 'cross', FALSE, 6),
 ('Detartrage & prevention', 'detartrage', 'L''hygiene professionnelle une a deux fois par an.', 'Detartrage ultrasonic et polissage pour prevenir gingivites et caries.', 'Tartre visible, saignement des gencives.', 'Detartrage, polissage, conseils personnalises d''hygiene.', 'droplet', FALSE, 7),
 ('Urgences dentaires', 'urgences', 'Douleur aigue ? Appelez-nous, nous vous prenons en charge rapidement.', 'Prise en charge prioritaire des douleurs, fractures et infections dentaires.', 'Douleur intense, dent cassee, gonflement.', 'Appel urgent, soulagement de la douleur, traitement adapte.', 'phone', TRUE, 8);

INSERT INTO membre_equipe (nom, role, bio, ordre) VALUES
 ('Dr Praticien', 'Chirurgien-dentiste', 'Praticien principal du cabinet. Parcours et specialites a personnaliser dans l''administration.', 1),
 ('Assistante dentaire', 'Assistante clinique', 'Accueil, sterilisation et aide operatoire.', 2),
 ('Secretaire medicale', 'Secretariat', 'Accueil des patients et gestion des rendez-vous.', 3);

INSERT INTO faq (question, reponse, ordre) VALUES
 ('Comment se preparer avant un soin ?', 'Brossez-vous les dents avant la visite et apportez votre carte d''identite ainsi que vos anciens bilans si vous en avez.', 1),
 ('Comment se passe la prise en charge d''une urgence ?', 'Appelez le cabinet (ou ecrivez sur WhatsApp) : en cas de douleur aigue, un creneau prioritaire vous est propose.', 2),
 ('L''hygiene bucco-dentaire au quotidien ?', 'Brossage deux fois par jour pendant 2 minutes, fil dentaire quotidien et visite de controle une a deux fois par an.', 3),
 ('Quels moyens de paiement acceptez-vous ?', 'Especes et cartes bancaires. Renseignez-vous aupres du secretariat pour le detail.', 4),
 ('Comment trouver le cabinet ?', 'Consultez la page Contact : adresse complete, horaires et itineraire Google Maps.', 5);

-- ===== V3 galerie par defaut =====

-- Photos par defaut (remplaceables depuis l'administration : galerie, soins, equipe).
INSERT INTO photo_galerie (titre, categorie, image_url, ordre) VALUES
 ('Salle de soins', 'CABINET', 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80', 1),
 ('Controle dentaire', 'CABINET', 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80', 2),
 ('Le praticien', 'EQUIPE', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=80', 3),
 ('Plateau technique', 'EQUIPEMENT', 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80', 4);

UPDATE soin SET image_url = 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80'
 WHERE slug IN ('soins-conservateurs', 'detartrage', 'soins-pediatriques');
UPDATE soin SET image_url = 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80'
 WHERE slug IN ('implantologie', 'chirurgie-dentaire', 'urgences');
