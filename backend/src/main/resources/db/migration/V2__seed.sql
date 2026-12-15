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
