-- Cabinet Dentaire - Schema PostgreSQL (reference). Flyway applique V1/V2/V3 automatiquement au demarrage du backend.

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
    id                 BIGSERIAL PRIMARY KEY,
    titre              VARCHAR(160) NOT NULL,
    slug               VARCHAR(180) NOT NULL UNIQUE,
    description_courte VARCHAR(500),
    description        TEXT,
    indications        TEXT,
    deroulement        TEXT,
    image_url          VARCHAR(500),
    icone              VARCHAR(60),
    a_la_une           BOOLEAN NOT NULL DEFAULT FALSE,
    visible            BOOLEAN NOT NULL DEFAULT TRUE,
    ordre              INTEGER NOT NULL DEFAULT 0,
    vues               BIGINT  NOT NULL DEFAULT 0,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE demande_rdv (
    id             BIGSERIAL PRIMARY KEY,
    nom_patient    VARCHAR(160) NOT NULL,
    telephone      VARCHAR(40)  NOT NULL,
    motif          VARCHAR(160),
    soin_id        BIGINT REFERENCES soin(id) ON DELETE SET NULL,
    creneau        VARCHAR(20) CHECK (creneau IN ('MATIN', 'APRES_MIDI')),
    date_souhaitee DATE,
    message        TEXT,
    statut         VARCHAR(20) NOT NULL DEFAULT 'NOUVEAU'
                   CHECK (statut IN ('NOUVEAU', 'CONFIRME', 'REPORTE', 'TRAITE')),
    note_interne   TEXT,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_rdv_statut  ON demande_rdv(statut);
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
    id         BIGSERIAL PRIMARY KEY,
    titre      VARCHAR(160),
    categorie  VARCHAR(30) NOT NULL DEFAULT 'CABINET'
               CHECK (categorie IN ('CABINET', 'EQUIPE', 'EQUIPEMENT')),
    image_url  VARCHAR(500) NOT NULL,
    ordre      INTEGER NOT NULL DEFAULT 0,
    visible    BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE faq (
    id       BIGSERIAL PRIMARY KEY,
    question VARCHAR(300) NOT NULL,
    reponse  TEXT NOT NULL,
    ordre    INTEGER NOT NULL DEFAULT 0,
    visible  BOOLEAN NOT NULL DEFAULT TRUE
);
