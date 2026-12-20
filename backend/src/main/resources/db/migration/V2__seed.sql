-- V2 seed
INSERT INTO cabinet_settings (nom_cabinet, ville, slogan, telephone, whatsapp, email, adresse, horaires, a_propos, annonce_active, maps_query)
VALUES (
  'Cabinet Dentaire', 'Tunis',
  'Votre sourire mérite l''excellence',
  '+216 71 000 000', '+216 98 000 000', 'contact@cabinet-dentaire.tn',
  'Avenue Habib Bourguiba, Tunis',
  'Lundi - Vendredi : 08h30 - 17h30' || chr(10) || 'Samedi : 09h00 - 13h00' || chr(10) || 'Dimanche : Fermé (urgences sur appel)',
  'Cabinet dentaire à Tunis : soins conservateurs, implantologie, orthodontie, esthétique dentaire et urgences. Une prise en charge douce, des équipements modernes et des normes strictes d''hygiène et de stérilisation.',
  FALSE, 'Avenue Habib Bourguiba Tunis'
);

INSERT INTO soin (titre, slug, description_courte, description, indications, deroulement, icone, a_la_une, ordre) VALUES
 ('Soins conservateurs', 'soins-conservateurs', 'Traitement des caries et restauration durable des dents.', 'Nettoyage de la carie puis obturation avec des matériaux esthétiques pour conserver la dent naturelle.', 'Douleur au froid/chaud, carie visible, sensibilité.', 'Examen, anesthésie locale douce, retrait de la carie, obturation, polissage.', 'shield', TRUE, 1),
 ('Implantologie', 'implantologie', 'Remplacement durable d''une ou plusieurs dents manquantes.', 'Pose d''un implant en titane qui soutient une couronne, pour retrouver fonction et esthétique.', 'Dent manquante, prothèse instable.', 'Bilan et scanner 3D, pose de l''implant, cicatrisation, couronne sur mesure.', 'implant', TRUE, 2),
 ('Orthodontie', 'orthodontie', 'Alignement des dents pour enfants et adultes.', 'Appareil fixe ou gouttières transparentes pour corriger l''alignement et l''occlusion.', 'Dents chevauchées, écarts, malocclusion.', 'Empreinte numérique, plan de traitement, contrôles réguliers.', 'align', TRUE, 3),
 ('Esthétique dentaire & blanchiment', 'esthetique-blanchiment', 'Un sourire plus lumineux en toute sécurité.', 'Blanchiment professionnel, facettes et corrections esthétiques adaptées à chaque sourire.', 'Dents jaunes, taches, dents inégales.', 'Diagnostic de la teinte, blanchiment encadré, conseils d''entretien.', 'sparkle', TRUE, 4),
 ('Soins pédiatriques', 'soins-pediatriques', 'Des visites douces pour les plus jeunes patients.', 'Prévention, détartrage doux, scellement des sillons et soins des dents de lait.', 'Premières visites, caries de l''enfant.', 'Accueil ludique, examen sans douleur, prévention avec les parents.', 'child', FALSE, 5),
 ('Chirurgie dentaire', 'chirurgie-dentaire', 'Extractions et chirurgie orale en toute sérénité.', 'Extractions simples ou complexes (dents de sagesse), chirurgie pré-implantaire.', 'Dent de sagesse douloureuse, dent cassée ou infectée.', 'Anesthésie locale, extraction douce, consignes post-opératoires.', 'surgery', FALSE, 6),
 ('Détartrage & prévention', 'detartrage', 'L''hygiène professionnelle une à deux fois par an.', 'Détartrage ultrasonique et polissage pour prévenir gingivites et caries.', 'Tartre visible, saignement des gencives.', 'Détartrage, polissage, conseils personnalisés d''hygiène.', 'clean', FALSE, 7),
 ('Urgences dentaires', 'urgences', 'Douleur aiguë ? Nous vous prenons en charge rapidement.', 'Prise en charge prioritaire des douleurs, fractures et infections dentaires.', 'Douleur intense, dent cassée, gonflement.', 'Appel urgent, soulagement de la douleur, traitement adapté.', 'urgent', TRUE, 8);

INSERT INTO membre_equipe (nom, role, bio, ordre) VALUES
 ('Dr. Praticien', 'Chirurgien-dentiste', 'Praticien principal du cabinet. Parcours et spécialités à personnaliser dans l''administration.', 1),
 ('Assistante dentaire', 'Assistante clinique', 'Accueil, stérilisation et aide opératoire au fauteuil.', 2),
 ('Secrétaire médicale', 'Secrétariat', 'Accueil des patients et gestion des rendez-vous.', 3);

INSERT INTO faq (question, reponse, ordre) VALUES
 ('Comment se préparer avant un soin ?', 'Brossez-vous les dents avant la visite et apportez votre carte d''identité ainsi que vos anciens bilans si vous en avez.', 1),
 ('Comment se passe la prise en charge d''une urgence ?', 'Appelez le cabinet (ou écrivez sur WhatsApp) : en cas de douleur aiguë, un créneau prioritaire vous est proposé.', 2),
 ('L''hygiène bucco-dentaire au quotidien ?', 'Brossage deux fois par jour pendant 2 minutes, fil dentaire quotidien et visite de contrôle une à deux fois par an.', 3),
 ('Quels moyens de paiement acceptez-vous ?', 'Espèces et cartes bancaires. Renseignez-vous auprès du secrétariat pour le détail.', 4),
 ('Comment trouver le cabinet ?', 'Consultez la page Contact : adresse complète, horaires et itinéraire Google Maps.', 5);
