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
