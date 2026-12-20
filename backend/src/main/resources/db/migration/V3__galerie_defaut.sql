-- V3 default gallery & images
INSERT INTO photo_galerie (titre, categorie, image_url, ordre) VALUES
 ('Salle de soins lumineuse', 'CABINET', 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80', 1),
 ('Accueil du cabinet', 'CABINET', 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80', 2),
 ('Notre praticien', 'EQUIPE', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=80', 3),
 ('Plateau technique moderne', 'EQUIPEMENT', 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80', 4);

UPDATE soin SET image_url = 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80'
 WHERE slug IN ('soins-conservateurs', 'detartrage', 'soins-pediatriques');
UPDATE soin SET image_url = 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80'
 WHERE slug IN ('implantologie', 'chirurgie-dentaire');
UPDATE soin SET image_url = 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80'
 WHERE slug IN ('orthodontie', 'esthetique-blanchiment');
UPDATE soin SET image_url = 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80'
 WHERE slug = 'urgences';
