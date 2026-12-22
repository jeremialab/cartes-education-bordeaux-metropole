
import React, { useMemo, useRef, useState } from "react";

const META = {"session": 2025, "voie": "Générale et technologique (GT)", "perimetre": "28 communes de Bordeaux Métropole", "methode": "Classement indicatif, non officiel : taux de mentions 2025 décroissant, puis taux de réussite décroissant, puis valeur ajoutée du taux de mentions décroissante, puis nom. Seuls les établissements GT avec au moins 20 présents et des taux publiés sont classés.", "avertissement": "Les IVAL ne constituent pas un classement officiel. Le taux de mentions est la part des élèves présents à l’examen ayant obtenu une mention. Les taux bruts décrivent les résultats des élèves accueillis ; les valeurs ajoutées estiment l’action propre du lycée à caractéristiques comparables. Les établissements polyvalents sont présents pour leurs seuls résultats GT.", "totalRecenses": 32, "totalClasses": 30, "publics": 20, "prives": 10, "sources": [{"nom": "IVAL lycées GT, session 2025", "url": "https://www.data.gouv.fr/datasets/indicateurs-de-valeur-ajoutee-des-lycees-denseignement-general-et-technologique-2"}, {"nom": "Annuaire de l’éducation", "url": "https://www.data.gouv.fr/datasets/annuaire-de-leducation"}, {"nom": "Bordeaux Métropole, 28 communes", "url": "https://www.bordeaux-metropole.fr/metropole/linstitution-territoire/28-communes-metropole"}, {"nom": "Contours communaux, geo.api.gouv.fr", "url": "https://geo.api.gouv.fr/"}, {"nom": "Guide méthodologique IVAL 2025", "url": "https://www.education.gouv.fr/sites/default/files/document/Depp_Guide_m%C3%A9thodologique_IVAL_2025.pdf-515489.pdf"}]};
const SCHOOLS = [{"rang": 1, "uai": "0331493U", "nom": "Lycée privé Saint-Genès La Salle", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "160 rue de Saint-Genès", "adresse2": null, "codePostal": "33081", "lat": 44.824807830236, "lon": -0.5814396254325896, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 33 84 84", "web": "https://www.saint-genes.com", "mail": "admcampus@saint-genes.com", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": false, "voieProfessionnelle": false, "presents": 250, "reussite": 100, "vaReussite": 0, "mentions": 89, "vaMentions": 1, "accesSecondeBac": 79, "vaAccesSecondeBac": -12, "accesPremiereBac": 91, "vaAccesPremiereBac": -6, "accesTerminaleBac": 99, "vaAccesTerminaleBac": -1, "effectifSeconde": 283, "effectifPremiere": 252, "effectifTerminale": 228, "dateMaj": "2026-12-13"}, {"rang": 2, "uai": "0331503E", "nom": "Lycée privé Sainte-Marie Grand Lebrun", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "164 avenue Charles de Gaulle", "adresse2": "CS 21642", "codePostal": "33073", "lat": 44.85030016668629, "lon": -0.6056626677908147, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 08 32 13", "web": "https://grandlebrun.com", "mail": "smgl@grandlebrun.com", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": false, "voieProfessionnelle": false, "presents": 216, "reussite": 100, "vaReussite": 1, "mentions": 88, "vaMentions": 1, "accesSecondeBac": 83, "vaAccesSecondeBac": -8, "accesPremiereBac": 91, "vaAccesPremiereBac": -6, "accesTerminaleBac": 100, "vaAccesTerminaleBac": 1, "effectifSeconde": 264, "effectifPremiere": 207, "effectifTerminale": 211, "dateMaj": "2026-12-13"}, {"rang": 3, "uai": "0331502D", "nom": "Lycée privé Saint-Joseph de Tivoli", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "40 avenue d'Eysines", "adresse2": null, "codePostal": "33073", "lat": 44.85385362327046, "lon": -0.5970924695792135, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 08 04 40", "web": "https://tivoli-33.org/", "mail": "secretariat.direction@tivoli-33.org", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 227, "reussite": 99, "vaReussite": 0, "mentions": 85, "vaMentions": 1, "accesSecondeBac": 84, "vaAccesSecondeBac": -6, "accesPremiereBac": 95, "vaAccesPremiereBac": -1, "accesTerminaleBac": 99, "vaAccesTerminaleBac": 0, "effectifSeconde": 231, "effectifPremiere": 222, "effectifTerminale": 240, "dateMaj": "2026-12-13"}, {"rang": 4, "uai": "0331495W", "nom": "Lycée privé Assomption Sainte-Clotilde", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "370 boulevard Président Wilson", "adresse2": "CS 41734", "codePostal": "33073", "lat": 44.8520192458742, "lon": -0.5945713839434625, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 48 77 77", "web": "https://assomption-bordeaux.com", "mail": "contact@assomption-bordeaux.com", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 393, "reussite": 100, "vaReussite": 1, "mentions": 82, "vaMentions": 1, "accesSecondeBac": 89, "vaAccesSecondeBac": -1, "accesPremiereBac": 97, "vaAccesPremiereBac": 1, "accesTerminaleBac": 100, "vaAccesTerminaleBac": 1, "effectifSeconde": 413, "effectifPremiere": 395, "effectifTerminale": 378, "dateMaj": "2026-12-13"}, {"rang": 5, "uai": "0330026Z", "nom": "Lycée François Magendie", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "10 rue des Treuils", "adresse2": "BP 12", "codePostal": "33023", "lat": 44.82694185208546, "lon": -0.5853763200069433, "precision": "PLAQUE_ADRESSE", "telephone": "05 57 81 61 50", "web": "https://magendie.net/", "mail": "ce.0330026z@ac-bordeaux.fr", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 333, "reussite": 99, "vaReussite": 0, "mentions": 81, "vaMentions": -3, "accesSecondeBac": 88, "vaAccesSecondeBac": -1, "accesPremiereBac": 96, "vaAccesPremiereBac": 0, "accesTerminaleBac": 98, "vaAccesTerminaleBac": -1, "effectifSeconde": 388, "effectifPremiere": 360, "effectifTerminale": 339, "dateMaj": "2026-12-13"}, {"rang": 6, "uai": "0331501C", "nom": "Lycée privé Sainte-Marie Bastide", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "45 rue de Dijon", "adresse2": "CS 41195", "codePostal": "33072", "lat": 44.84301287184102, "lon": -0.5520789557158561, "precision": "PLAQUE_ADRESSE", "telephone": "05 57 80 12 00", "web": "https://smb33.fr/", "mail": "contact@smb33.fr", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 311, "reussite": 100, "vaReussite": 1, "mentions": 77, "vaMentions": 1, "accesSecondeBac": 86, "vaAccesSecondeBac": -3, "accesPremiereBac": 94, "vaAccesPremiereBac": -2, "accesTerminaleBac": 100, "vaAccesTerminaleBac": 1, "effectifSeconde": 303, "effectifPremiere": 322, "effectifTerminale": 296, "dateMaj": "2026-12-13"}, {"rang": 7, "uai": "0332192D", "nom": "Lycée polyvalent de Gascogne", "commune": "Talence", "codeCommune": "33522", "statut": "Public", "adresse": "15 rue François Rabelais", "adresse2": null, "codePostal": "33405", "lat": 44.79617208736641, "lon": -0.5934223515522604, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 84 47 50", "web": "https://www.lyceedegascogne.fr/", "mail": "ce.0332192d@ac-bordeaux.fr", "nature": "LYCEE POLYVALENT", "voieGenerale": false, "voieTechnologique": true, "voieProfessionnelle": true, "presents": 61, "reussite": 98, "vaReussite": 1, "mentions": 74, "vaMentions": 2, "accesSecondeBac": 83, "vaAccesSecondeBac": -1, "accesPremiereBac": 88, "vaAccesPremiereBac": -4, "accesTerminaleBac": 97, "vaAccesTerminaleBac": 1, "effectifSeconde": 61, "effectifPremiere": 67, "effectifTerminale": 66, "dateMaj": "2026-12-13"}, {"rang": 8, "uai": "0330021U", "nom": "Lycée Michel Montaigne", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "226 rue Sainte-Catherine", "adresse2": null, "codePostal": "33075", "lat": 44.83348222766258, "lon": -0.5730635067578785, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 91 10 10", "web": "https://montaigne-bordeaux.fr/", "mail": "ce.0330021u@ac-bordeaux.fr", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": false, "voieProfessionnelle": false, "presents": 265, "reussite": 96, "vaReussite": -3, "mentions": 71, "vaMentions": -6, "accesSecondeBac": 90, "vaAccesSecondeBac": 1, "accesPremiereBac": 94, "vaAccesPremiereBac": -2, "accesTerminaleBac": 97, "vaAccesTerminaleBac": -2, "effectifSeconde": 274, "effectifPremiere": 275, "effectifTerminale": 261, "dateMaj": "2026-12-13"}, {"rang": 9, "uai": "0332831Y", "nom": "Lycée Sud Médoc - La Boétie", "commune": "Le Taillan-Médoc", "codeCommune": "33519", "statut": "Public", "adresse": "2 allée du lycée", "adresse2": null, "codePostal": "33320", "lat": 44.90581167660789, "lon": -0.7141948044405471, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 70 10 10", "web": "https://blogpeda.ac-bordeaux.fr/lyceesudmedoc/", "mail": "ce.0332831y@ac-bordeaux.fr", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 475, "reussite": 99, "vaReussite": 0, "mentions": 69, "vaMentions": -9, "accesSecondeBac": 86, "vaAccesSecondeBac": -3, "accesPremiereBac": 96, "vaAccesPremiereBac": 0, "accesTerminaleBac": 99, "vaAccesTerminaleBac": 0, "effectifSeconde": 557, "effectifPremiere": 469, "effectifTerminale": 493, "dateMaj": "2026-12-13"}, {"rang": 10, "uai": "0330023W", "nom": "Lycée Camille Jullian", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "29 rue de la Croix-Blanche", "adresse2": "CS 11235", "codePostal": "33074", "lat": 44.84462341783412, "lon": -0.5902035283353789, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 01 47 47", "web": "https://camillejullian.com/", "mail": "ce.0330023w@ac-bordeaux.fr", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 440, "reussite": 95, "vaReussite": -3, "mentions": 68, "vaMentions": -7, "accesSecondeBac": 87, "vaAccesSecondeBac": -1, "accesPremiereBac": 93, "vaAccesPremiereBac": -2, "accesTerminaleBac": 97, "vaAccesTerminaleBac": -2, "effectifSeconde": 431, "effectifPremiere": 391, "effectifTerminale": 425, "dateMaj": "2026-12-13"}, {"rang": 11, "uai": "0332846P", "nom": "Lycée des Graves", "commune": "Gradignan", "codeCommune": "33192", "statut": "Public", "adresse": "238 cours Général-de-Gaulle", "adresse2": null, "codePostal": "33170", "lat": 44.76094352966088, "lon": -0.6217753621737448, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 75 77 56", "web": "https://www.lyceedesgraves.fr/", "mail": "ce.0332846p@ac-bordeaux.fr", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": false, "voieProfessionnelle": false, "presents": 458, "reussite": 97, "vaReussite": -2, "mentions": 67, "vaMentions": -9, "accesSecondeBac": 90, "vaAccesSecondeBac": 1, "accesPremiereBac": 95, "vaAccesPremiereBac": -1, "accesTerminaleBac": 98, "vaAccesTerminaleBac": -1, "effectifSeconde": 468, "effectifPremiere": 363, "effectifTerminale": 327, "dateMaj": "2026-12-13"}, {"rang": 12, "uai": "0331491S", "nom": "Lycée privé Albert Le Grand", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "189 rue de Saint-Genès", "adresse2": null, "codePostal": "33000", "lat": 44.823937482245064, "lon": -0.5819615849023279, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 96 38 62", "web": "https://www.albert-le-grand.com/", "mail": "alg@albert-le-grand.com", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": false, "voieProfessionnelle": false, "presents": 46, "reussite": 96, "vaReussite": -3, "mentions": 67, "vaMentions": -8, "accesSecondeBac": 61, "vaAccesSecondeBac": -28, "accesPremiereBac": 81, "vaAccesPremiereBac": -15, "accesTerminaleBac": 98, "vaAccesTerminaleBac": -1, "effectifSeconde": 50, "effectifPremiere": 36, "effectifTerminale": 34, "dateMaj": "2026-12-13"}, {"rang": 13, "uai": "0330028B", "nom": "Lycée polyvalent Gustave Eiffel", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "143 cours de la Marne", "adresse2": "CS 31237", "codePostal": "33074", "lat": 44.82891084178311, "lon": -0.564361965386203, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 33 83 00", "web": "https://www.eiffel-bordeaux.org/", "mail": "ce.0330028b@ac-bordeaux.fr", "nature": "LYCEE POLYVALENT", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": true, "presents": 572, "reussite": 95, "vaReussite": -2, "mentions": 67, "vaMentions": -2, "accesSecondeBac": 85, "vaAccesSecondeBac": -2, "accesPremiereBac": 91, "vaAccesPremiereBac": -3, "accesTerminaleBac": 96, "vaAccesTerminaleBac": -2, "effectifSeconde": 484, "effectifPremiere": 582, "effectifTerminale": 583, "dateMaj": "2026-12-13"}, {"rang": 14, "uai": "0330022V", "nom": "Lycée Montesquieu", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "4-5 place de Longchamps", "adresse2": "Fondaudège, BP 20084", "codePostal": "33029", "lat": 44.850302703767035, "lon": -0.5820502060798751, "precision": "PLAQUE_ADRESSE", "telephone": "05 57 87 41 60", "web": "https://www.lycee-montesquieu.fr/", "mail": "Ce.0330022v@ac-bordeaux.fr", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": false, "voieProfessionnelle": false, "presents": 387, "reussite": 95, "vaReussite": -3, "mentions": 65, "vaMentions": -8, "accesSecondeBac": 87, "vaAccesSecondeBac": -1, "accesPremiereBac": 93, "vaAccesPremiereBac": -3, "accesTerminaleBac": 97, "vaAccesTerminaleBac": -2, "effectifSeconde": 440, "effectifPremiere": 389, "effectifTerminale": 371, "dateMaj": "2026-12-13"}, {"rang": 15, "uai": "0332745E", "nom": "Lycée Jean Monnet", "commune": "Blanquefort", "codeCommune": "33056", "statut": "Public", "adresse": "70 avenue Général de Gaulle", "adresse2": "BP 120", "codePostal": "33290", "lat": 44.91634371056325, "lon": -0.6347964845646115, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 35 56 56", "web": "https://blogpeda.ac-bordeaux.fr/jeanmonnetblanquefort/", "mail": "ce.0332745e@ac-bordeaux.fr", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": false, "voieProfessionnelle": false, "presents": 236, "reussite": 98, "vaReussite": 0, "mentions": 63, "vaMentions": -7, "accesSecondeBac": 83, "vaAccesSecondeBac": -5, "accesPremiereBac": 94, "vaAccesPremiereBac": -1, "accesTerminaleBac": 98, "vaAccesTerminaleBac": 0, "effectifSeconde": 309, "effectifPremiere": 255, "effectifTerminale": 248, "dateMaj": "2026-12-13"}, {"rang": 16, "uai": "0331498Z", "nom": "Lycée privé Le Mirail - le lycée du matin", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "36 rue du Mirail", "adresse2": null, "codePostal": "33000", "lat": 44.83346960302127, "lon": -0.5709652466719848, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 92 27 83", "web": "https://www.le-mirail.fr/", "mail": "lycee@le-mirail.fr", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 255, "reussite": 96, "vaReussite": -1, "mentions": 61, "vaMentions": -5, "accesSecondeBac": 84, "vaAccesSecondeBac": -4, "accesPremiereBac": 95, "vaAccesPremiereBac": 0, "accesTerminaleBac": 96, "vaAccesTerminaleBac": -2, "effectifSeconde": 290, "effectifPremiere": 261, "effectifTerminale": 260, "dateMaj": "2026-12-13"}, {"rang": 17, "uai": "0333273D", "nom": "Lycée polyvalent Václav Havel", "commune": "Bègles", "codeCommune": "33039", "statut": "Public", "adresse": "5 avenue Danielle Mitterrand", "adresse2": "BP 154", "codePostal": "33130", "lat": 44.78623395902917, "lon": -0.5635368651660392, "precision": "PLAQUE_ADRESSE", "telephone": "05 57 30 49 00", "web": "https://www.lyceevaclavhavel.fr/", "mail": "ce.0333273d@ac-bordeaux.fr", "nature": "LYCEE POLYVALENT", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": true, "presents": 399, "reussite": 96, "vaReussite": -1, "mentions": 60, "vaMentions": -5, "accesSecondeBac": 84, "vaAccesSecondeBac": -3, "accesPremiereBac": 92, "vaAccesPremiereBac": -3, "accesTerminaleBac": 97, "vaAccesTerminaleBac": -1, "effectifSeconde": 371, "effectifPremiere": 346, "effectifTerminale": 360, "dateMaj": "2026-12-13"}, {"rang": 18, "uai": "0330018R", "nom": "Lycée polyvalent Léonard de Vinci", "commune": "Blanquefort", "codeCommune": "33056", "statut": "Public", "adresse": "24 rue du Collège Technique", "adresse2": null, "codePostal": "33290", "lat": 44.91232182890992, "lon": -0.6200151101422832, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 95 58 80", "web": "https://www.lyceevinciblanquefort.fr/", "mail": "ce.0330018r@ac-bordeaux.fr", "nature": "LYCEE PROFESSIONNEL", "voieGenerale": false, "voieTechnologique": true, "voieProfessionnelle": true, "presents": 49, "reussite": 94, "vaReussite": -2, "mentions": 59, "vaMentions": 0, "accesSecondeBac": 60, "vaAccesSecondeBac": -23, "accesPremiereBac": 75, "vaAccesPremiereBac": -17, "accesTerminaleBac": 92, "vaAccesTerminaleBac": -4, "effectifSeconde": 26, "effectifPremiere": 57, "effectifTerminale": 33, "dateMaj": "2026-12-13"}, {"rang": 19, "uai": "0330029C", "nom": "Lycée Nicolas Brémontier", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "152 cours de l'Yser", "adresse2": null, "codePostal": "33800", "lat": 44.82398898745547, "lon": -0.570333266630794, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 33 49 60", "web": "https://www.lyceebremontier.fr/", "mail": "ce.0330029c@ac-bordeaux.fr", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 195, "reussite": 94, "vaReussite": -3, "mentions": 59, "vaMentions": -5, "accesSecondeBac": 79, "vaAccesSecondeBac": -7, "accesPremiereBac": 90, "vaAccesPremiereBac": -4, "accesTerminaleBac": 97, "vaAccesTerminaleBac": 0, "effectifSeconde": 222, "effectifPremiere": 218, "effectifTerminale": 203, "dateMaj": "2026-12-13"}, {"rang": 20, "uai": "0332722E", "nom": "Lycée Pape Clément", "commune": "Pessac", "codeCommune": "33318", "statut": "Public", "adresse": "1 rue Léo Lagrange", "adresse2": "BP 90", "codePostal": "33605", "lat": 44.808566903215194, "lon": -0.6509307771425563, "precision": "PLAQUE_ADRESSE", "telephone": "05 57 26 63 00", "web": "https://lyceepapeclement.fr/", "mail": "ce.0332722e@ac-bordeaux.fr", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 459, "reussite": 94, "vaReussite": -3, "mentions": 59, "vaMentions": -10, "accesSecondeBac": 88, "vaAccesSecondeBac": 0, "accesPremiereBac": 93, "vaAccesPremiereBac": -2, "accesTerminaleBac": 96, "vaAccesTerminaleBac": -2, "effectifSeconde": 553, "effectifPremiere": 556, "effectifTerminale": 486, "dateMaj": "2026-12-13"}, {"rang": 21, "uai": "0330126H", "nom": "Lycée polyvalent Victor Louis", "commune": "Talence", "codeCommune": "33522", "statut": "Public", "adresse": "2 avenue de Thouars", "adresse2": null, "codePostal": "33405", "lat": 44.80165353236588, "lon": -0.5935881467244964, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 80 76 40", "web": "https://lycee-victor-louis.fr/", "mail": "ce.0330126h@ac-bordeaux.fr", "nature": "LYCEE POLYVALENT", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": true, "presents": 440, "reussite": 95, "vaReussite": -2, "mentions": 57, "vaMentions": -6, "accesSecondeBac": 89, "vaAccesSecondeBac": 2, "accesPremiereBac": 93, "vaAccesPremiereBac": -1, "accesTerminaleBac": 97, "vaAccesTerminaleBac": 0, "effectifSeconde": 377, "effectifPremiere": 386, "effectifTerminale": 412, "dateMaj": "2026-12-13"}, {"rang": 22, "uai": "0332468D", "nom": "Lycée Saint-Louis", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "Rue Jean Hameau", "adresse2": "BP 233", "codePostal": "33028", "lat": 44.86648428572395, "lon": -0.5674100961785384, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 69 35 95", "web": "https://www.lyceesaintlouis.fr/", "mail": "ce.0332468d@ac-bordeaux.fr", "nature": "LYCEE D ENSEIGNEMENT TECHNOLOGIQUE", "voieGenerale": false, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 109, "reussite": 89, "vaReussite": -7, "mentions": 55, "vaMentions": -9, "accesSecondeBac": 82, "vaAccesSecondeBac": -4, "accesPremiereBac": 91, "vaAccesPremiereBac": -2, "accesTerminaleBac": 94, "vaAccesTerminaleBac": -2, "effectifSeconde": 65, "effectifPremiere": 88, "effectifTerminale": 118, "dateMaj": "2026-12-13"}, {"rang": 23, "uai": "0331760J", "nom": "Lycée Fernand Daguin", "commune": "Mérignac", "codeCommune": "33281", "statut": "Public", "adresse": "15 rue Gustave Flaubert", "adresse2": "CS 60265", "codePostal": "33698", "lat": 44.83682516582882, "lon": -0.6499132105541034, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 12 13 20", "web": "https://rentree.lycee-daguin.com/", "mail": "ce.0331760j@ac-bordeaux.fr", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 516, "reussite": 93, "vaReussite": -4, "mentions": 54, "vaMentions": -13, "accesSecondeBac": 86, "vaAccesSecondeBac": -2, "accesPremiereBac": 92, "vaAccesPremiereBac": -3, "accesTerminaleBac": 94, "vaAccesTerminaleBac": -4, "effectifSeconde": 551, "effectifPremiere": 488, "effectifTerminale": 462, "dateMaj": "2026-12-13"}, {"rang": 24, "uai": "0330027A", "nom": "Lycée François Mauriac", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "1 rue Henri Dunant", "adresse2": "BP 140", "codePostal": "33015", "lat": 44.839353543802865, "lon": -0.555575332926838, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 38 52 82", "web": "https://lyceemauriac.fr/", "mail": "ce.0330027a@ac-bordeaux.fr", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 414, "reussite": 91, "vaReussite": -6, "mentions": 53, "vaMentions": -10, "accesSecondeBac": 78, "vaAccesSecondeBac": -9, "accesPremiereBac": 92, "vaAccesPremiereBac": -2, "accesTerminaleBac": 95, "vaAccesTerminaleBac": -3, "effectifSeconde": 403, "effectifPremiere": 301, "effectifTerminale": 498, "dateMaj": "2026-12-13"}, {"rang": 25, "uai": "0331499A", "nom": "Lycée privé Notre-Dame", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "13 rue Castéja", "adresse2": null, "codePostal": "33000", "lat": 44.84264141599289, "lon": -0.5820680837615095, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 00 69 00", "web": "https://www.notredamebordeaux.com", "mail": "accueil@notredamebordeaux.com", "nature": "LYCEE D ENSEIGNEMENT GENERAL", "voieGenerale": true, "voieTechnologique": false, "voieProfessionnelle": false, "presents": 44, "reussite": 100, "vaReussite": 2, "mentions": 52, "vaMentions": -16, "accesSecondeBac": 64, "vaAccesSecondeBac": -23, "accesPremiereBac": 85, "vaAccesPremiereBac": -9, "accesTerminaleBac": 98, "vaAccesTerminaleBac": 0, "effectifSeconde": 52, "effectifPremiere": 41, "effectifTerminale": 36, "dateMaj": "2026-12-13"}, {"rang": 26, "uai": "0330135T", "nom": "Lycée polyvalent Alfred Kastler", "commune": "Talence", "codeCommune": "33522", "statut": "Public", "adresse": "14 avenue de l'Université", "adresse2": null, "codePostal": "33402", "lat": 44.80232383129405, "lon": -0.5991503312832988, "precision": "PLAQUE_ADRESSE", "telephone": "05 57 35 40 70", "web": "https://www.lyceekastler.fr/", "mail": "ce.0330135t@ac-bordeaux.fr", "nature": "LYCEE POLYVALENT", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": true, "presents": 250, "reussite": 90, "vaReussite": -6, "mentions": 51, "vaMentions": -10, "accesSecondeBac": 79, "vaAccesSecondeBac": -6, "accesPremiereBac": 88, "vaAccesPremiereBac": -5, "accesTerminaleBac": 94, "vaAccesTerminaleBac": -3, "effectifSeconde": 212, "effectifPremiere": 262, "effectifTerminale": 263, "dateMaj": "2026-12-13"}, {"rang": 27, "uai": "0332832Z", "nom": "Lycée polyvalent les Iris", "commune": "Lormont", "codeCommune": "33249", "statut": "Public", "adresse": "13 rue Saint-Cricq", "adresse2": "BP 69", "codePostal": "33305", "lat": 44.86902604390154, "lon": -0.5257320035014841, "precision": "PLAQUE_ADRESSE", "telephone": "05 57 80 10 60", "web": "https://blogpeda.ac-bordeaux.fr/lyceelesiris/", "mail": "ce.0332832z@ac-bordeaux.fr", "nature": "LYCEE POLYVALENT", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": true, "presents": 281, "reussite": 90, "vaReussite": -5, "mentions": 49, "vaMentions": -7, "accesSecondeBac": 78, "vaAccesSecondeBac": -7, "accesPremiereBac": 90, "vaAccesPremiereBac": -3, "accesTerminaleBac": 94, "vaAccesTerminaleBac": -3, "effectifSeconde": 338, "effectifPremiere": 286, "effectifTerminale": 323, "dateMaj": "2026-12-13"}, {"rang": 28, "uai": "0332744D", "nom": "Lycée Élie Faure", "commune": "Lormont", "codeCommune": "33249", "statut": "Public", "adresse": "63 avenue de la Libération", "adresse2": "BP 90", "codePostal": "33305", "lat": 44.86955591199073, "lon": -0.5214995676513247, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 38 23 23", "web": "https://www.lyc-eliefaure.fr/", "mail": "ce.0332744d@ac-bordeaux.fr", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 301, "reussite": 87, "vaReussite": -7, "mentions": 44, "vaMentions": -5, "accesSecondeBac": 71, "vaAccesSecondeBac": -13, "accesPremiereBac": 86, "vaAccesPremiereBac": -6, "accesTerminaleBac": 90, "vaAccesTerminaleBac": -5, "effectifSeconde": 375, "effectifPremiere": 328, "effectifTerminale": 315, "dateMaj": "2026-12-13"}, {"rang": 29, "uai": "0331591A", "nom": "Lycée privé Bel Orme", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "67 rue de Bel Orme", "adresse2": null, "codePostal": "33000", "lat": 44.849789279906226, "lon": -0.5941612521143088, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 00 87 97", "web": "https://www.belorme.com", "mail": "contact@belorme.com", "nature": "LYCEE D ENSEIGNEMENT TECHNOLOGIQUE", "voieGenerale": false, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 130, "reussite": 96, "vaReussite": -1, "mentions": 42, "vaMentions": -18, "accesSecondeBac": 78, "vaAccesSecondeBac": -8, "accesPremiereBac": 91, "vaAccesPremiereBac": -2, "accesTerminaleBac": 98, "vaAccesTerminaleBac": 1, "effectifSeconde": 75, "effectifPremiere": 127, "effectifTerminale": 123, "dateMaj": "2026-12-13"}, {"rang": 30, "uai": "0331556M", "nom": "Lycée privé Sainte-Famille Saintonge", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "12 rue de Saintonge", "adresse2": null, "codePostal": "33000", "lat": 44.83214235441901, "lon": -0.5800684109149119, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 99 39 29", "web": "https://lyceesaintefamille.com", "mail": "accueil@lyceesaintefamille.com", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 58, "reussite": 95, "vaReussite": -1, "mentions": 41, "vaMentions": -13, "accesSecondeBac": 71, "vaAccesSecondeBac": -13, "accesPremiereBac": 85, "vaAccesPremiereBac": -7, "accesTerminaleBac": 96, "vaAccesTerminaleBac": 0, "effectifSeconde": 32, "effectifPremiere": 79, "effectifTerminale": 59, "dateMaj": "2026-12-13"}];
const EXCLUDED = [{"uai": "0332747G", "nom": "Lycée Jean Condorcet", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Public", "adresse": "89 rue Condorcet", "adresse2": "BP 155", "codePostal": "33030", "lat": 44.85906780495569, "lon": -0.5776829076302, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 69 60 50", "web": "https://www.lcondorcetbx.fr/", "mail": "ce.0332747g@ac-bordeaux.fr", "nature": "LYCEE ENSEIGNT GENERAL ET TECHNOLOGIQUE", "voieGenerale": true, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 221, "reussite": 79, "vaReussite": -11, "mentions": 28, "vaMentions": -10, "accesSecondeBac": 69, "vaAccesSecondeBac": -11, "accesPremiereBac": 79, "vaAccesPremiereBac": -10, "accesTerminaleBac": 86, "vaAccesTerminaleBac": -6, "effectifSeconde": 178, "effectifPremiere": 194, "effectifTerminale": 192, "dateMaj": "2026-12-13"}, {"uai": "0331590Z", "nom": "Lycée privé Saint-Vincent de Paul", "commune": "Bordeaux", "codeCommune": "33063", "statut": "Privé", "adresse": "47 rue des Sablières", "adresse2": "CS 21236", "codePostal": "33074", "lat": 44.82547366651575, "lon": -0.5753856185475857, "precision": "PLAQUE_ADRESSE", "telephone": "05 56 91 62 54", "web": "https://svpbordeaux.fr/", "mail": "directeur@svpbordeaux.fr", "nature": "LYCEE D ENSEIGNEMENT TECHNOLOGIQUE", "voieGenerale": false, "voieTechnologique": true, "voieProfessionnelle": false, "presents": 24, "reussite": 96, "vaReussite": null, "mentions": 8, "vaMentions": null, "accesSecondeBac": 39, "vaAccesSecondeBac": null, "accesPremiereBac": 78, "vaAccesPremiereBac": null, "accesTerminaleBac": 96, "vaAccesTerminaleBac": null, "effectifSeconde": 13, "effectifPremiere": 24, "effectifTerminale": 19, "dateMaj": "2026-12-13"}];
const COMMUNES = [{"type": "Feature", "properties": {"nom": "Ambarès-et-Lagrave", "code": "33003"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.517379, 44.988192], [-0.508086, 44.987606], [-0.507499, 44.985302], [-0.501845, 44.984738], [-0.496863, 44.967673], [-0.484795, 44.957156], [-0.485417, 44.956826], [-0.484909, 44.956407], [-0.480086, 44.955512], [-0.480018, 44.954723], [-0.479065, 44.954454], [-0.478576, 44.953667], [-0.475662, 44.951785], [-0.475641, 44.949917], [-0.478252, 44.945759], [-0.473132, 44.943489], [-0.473461, 44.942764], [-0.470854, 44.941608], [-0.47215, 44.939058], [-0.463588, 44.936312], [-0.464709, 44.93378], [-0.465166, 44.933905], [-0.468029, 44.931606], [-0.463868, 44.92802], [-0.464696, 44.926938], [-0.464347, 44.924187], [-0.465258, 44.922862], [-0.464202, 44.92269], [-0.465837, 44.919421], [-0.467469, 44.919952], [-0.46718, 44.92044], [-0.468249, 44.920523], [-0.468049, 44.921259], [-0.469904, 44.922423], [-0.472661, 44.921615], [-0.473675, 44.922859], [-0.473205, 44.92359], [-0.473866, 44.923628], [-0.475923, 44.92333], [-0.476299, 44.91979], [-0.477001, 44.918635], [-0.47952, 44.917241], [-0.48203, 44.916584], [-0.482908, 44.915299], [-0.483307, 44.915743], [-0.485021, 44.916008], [-0.485105, 44.916411], [-0.486955, 44.91762], [-0.494035, 44.916468], [-0.498121, 44.9179], [-0.503757, 44.918573], [-0.505442, 44.916983], [-0.509835, 44.919694], [-0.513393, 44.920663], [-0.513958, 44.920558], [-0.514405, 44.919897], [-0.5149, 44.919989], [-0.516677, 44.921173], [-0.516989, 44.921851], [-0.521312, 44.922646], [-0.522771, 44.922698], [-0.52315, 44.922184], [-0.532421, 44.924365], [-0.532262, 44.92545], [-0.536344, 44.925739], [-0.534023, 44.930381], [-0.532312, 44.930125], [-0.531427, 44.932245], [-0.532605, 44.932614], [-0.531052, 44.937155], [-0.527591, 44.936389], [-0.527481, 44.939022], [-0.523818, 44.937168], [-0.523167, 44.937602], [-0.52218, 44.93959], [-0.529323, 44.941961], [-0.527565, 44.944472], [-0.526053, 44.951517], [-0.523825, 44.951428], [-0.523524, 44.951733], [-0.52374, 44.952232], [-0.522575, 44.953738], [-0.520692, 44.954372], [-0.518893, 44.954328], [-0.518038, 44.955791], [-0.518251, 44.959205], [-0.519619, 44.959352], [-0.5208, 44.963145], [-0.517647, 44.964189], [-0.518565, 44.973539], [-0.518001, 44.975354], [-0.518527, 44.977486], [-0.519111, 44.985699], [-0.516226, 44.985242], [-0.517379, 44.988192]]]}}, {"type": "Feature", "properties": {"nom": "Ambès", "code": "33004"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.596747, 45.040179], [-0.587045, 45.036735], [-0.575414, 45.033567], [-0.574031, 45.036886], [-0.566113, 45.036051], [-0.556043, 45.034119], [-0.534171, 45.023953], [-0.524759, 45.017219], [-0.520425, 45.013326], [-0.515967, 45.010831], [-0.509849, 45.008364], [-0.500451, 45.006037], [-0.494746, 45.002977], [-0.499984, 44.99523], [-0.504954, 44.997002], [-0.506311, 44.994535], [-0.504928, 44.994003], [-0.50782, 44.987622], [-0.517379, 44.988192], [-0.518629, 44.99032], [-0.529377, 44.988088], [-0.531993, 44.987265], [-0.534132, 44.986056], [-0.542704, 44.984398], [-0.549957, 44.988792], [-0.557406, 44.994466], [-0.555848, 44.995398], [-0.557929, 44.999812], [-0.569577, 45.006479], [-0.580362, 45.01157], [-0.584963, 45.014546], [-0.591839, 45.020069], [-0.596946, 45.026392], [-0.60253, 45.03454], [-0.596747, 45.040179]]]}}, {"type": "Feature", "properties": {"nom": "Artigues-près-Bordeaux", "code": "33013"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.472004, 44.865561], [-0.472427, 44.863326], [-0.471886, 44.862413], [-0.474893, 44.858529], [-0.473892, 44.856872], [-0.474914, 44.856879], [-0.475369, 44.854575], [-0.476448, 44.854731], [-0.476836, 44.852883], [-0.477355, 44.852855], [-0.47731, 44.852134], [-0.477798, 44.851873], [-0.47719, 44.851602], [-0.477539, 44.85114], [-0.479017, 44.851505], [-0.480186, 44.849614], [-0.482286, 44.847801], [-0.48525, 44.848374], [-0.490104, 44.848512], [-0.489732, 44.846991], [-0.490321, 44.846343], [-0.490523, 44.843379], [-0.492391, 44.844052], [-0.493963, 44.843962], [-0.49468, 44.842571], [-0.496193, 44.841518], [-0.499242, 44.84258], [-0.501554, 44.842891], [-0.501992, 44.845039], [-0.505494, 44.854352], [-0.504041, 44.862355], [-0.504036, 44.865992], [-0.504739, 44.868259], [-0.504559, 44.869788], [-0.503733, 44.870412], [-0.503774, 44.871807], [-0.503342, 44.87244], [-0.501465, 44.872375], [-0.502642, 44.872911], [-0.501558, 44.874161], [-0.500879, 44.873892], [-0.500316, 44.874409], [-0.498342, 44.874078], [-0.496773, 44.876812], [-0.495548, 44.876168], [-0.492004, 44.875587], [-0.489334, 44.874337], [-0.482415, 44.872539], [-0.476065, 44.871577], [-0.470167, 44.86925], [-0.47047, 44.868091], [-0.472868, 44.865852], [-0.472893, 44.865511], [-0.472004, 44.865561]]]}}, {"type": "Feature", "properties": {"nom": "Bassens", "code": "33032"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.54787, 44.916694], [-0.550147, 44.92378], [-0.539573, 44.924494], [-0.538553, 44.923864], [-0.536828, 44.923818], [-0.536344, 44.925739], [-0.532262, 44.92545], [-0.532421, 44.924365], [-0.52315, 44.922184], [-0.522771, 44.922698], [-0.521312, 44.922646], [-0.516989, 44.921851], [-0.516677, 44.921173], [-0.5149, 44.919989], [-0.514405, 44.919897], [-0.513958, 44.920558], [-0.513393, 44.920663], [-0.509835, 44.919694], [-0.505442, 44.916983], [-0.503757, 44.918573], [-0.501809, 44.918219], [-0.503792, 44.913619], [-0.503884, 44.910212], [-0.50277, 44.910011], [-0.503119, 44.905632], [-0.505388, 44.902649], [-0.507174, 44.901465], [-0.509257, 44.897179], [-0.514286, 44.896697], [-0.516215, 44.897145], [-0.516875, 44.894668], [-0.516113, 44.892888], [-0.516259, 44.890046], [-0.517108, 44.887968], [-0.519028, 44.888429], [-0.52246, 44.887947], [-0.530608, 44.88921], [-0.535256, 44.889111], [-0.535669, 44.892135], [-0.538989, 44.901623], [-0.540962, 44.90516], [-0.543794, 44.908995], [-0.54787, 44.916694]]]}}, {"type": "Feature", "properties": {"nom": "Bègles", "code": "33039"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.526616, 44.80613], [-0.527374, 44.804717], [-0.527128, 44.803382], [-0.525314, 44.796653], [-0.523064, 44.791715], [-0.527702, 44.790718], [-0.531153, 44.791228], [-0.531122, 44.790329], [-0.532655, 44.790197], [-0.533266, 44.789244], [-0.535429, 44.789637], [-0.536443, 44.786581], [-0.546571, 44.789376], [-0.55179, 44.787715], [-0.551542, 44.787363], [-0.552937, 44.786594], [-0.553741, 44.786961], [-0.554226, 44.78593], [-0.558383, 44.785349], [-0.557851, 44.783899], [-0.561225, 44.783237], [-0.566178, 44.783515], [-0.566818, 44.790932], [-0.568026, 44.796113], [-0.573498, 44.807657], [-0.573914, 44.808841], [-0.573915, 44.810741], [-0.571285, 44.811171], [-0.567366, 44.812564], [-0.565425, 44.812537], [-0.564408, 44.813281], [-0.558638, 44.81233], [-0.556907, 44.812506], [-0.537596, 44.82281], [-0.535273, 44.820531], [-0.532713, 44.816324], [-0.529745, 44.812551], [-0.526616, 44.80613]]]}}, {"type": "Feature", "properties": {"nom": "Blanquefort", "code": "33056"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.550147, 44.92378], [-0.54787, 44.916694], [-0.550601, 44.915969], [-0.550477, 44.914615], [-0.551419, 44.91397], [-0.553573, 44.915186], [-0.557486, 44.913767], [-0.56031, 44.914076], [-0.562032, 44.912727], [-0.570148, 44.912958], [-0.571051, 44.912639], [-0.569476, 44.91139], [-0.569576, 44.910164], [-0.571082, 44.909413], [-0.57413, 44.908838], [-0.576961, 44.908952], [-0.577065, 44.908022], [-0.577735, 44.907771], [-0.57998, 44.90782], [-0.579716, 44.908825], [-0.580485, 44.909453], [-0.588067, 44.908316], [-0.592565, 44.909317], [-0.599614, 44.909334], [-0.603117, 44.908537], [-0.605528, 44.90753], [-0.610028, 44.904184], [-0.606878, 44.901724], [-0.608243, 44.901184], [-0.611828, 44.90026], [-0.621233, 44.90017], [-0.628967, 44.898172], [-0.634688, 44.897884], [-0.636523, 44.897126], [-0.638936, 44.895317], [-0.642443, 44.89493], [-0.647241, 44.898164], [-0.647047, 44.900423], [-0.647526, 44.902134], [-0.649661, 44.90353], [-0.649724, 44.904797], [-0.648843, 44.906061], [-0.651611, 44.906484], [-0.651634, 44.907868], [-0.652102, 44.907884], [-0.652121, 44.908724], [-0.655111, 44.908899], [-0.655023, 44.909621], [-0.656901, 44.90996], [-0.655203, 44.911078], [-0.653778, 44.912974], [-0.651904, 44.91691], [-0.658441, 44.919794], [-0.661424, 44.918389], [-0.670684, 44.922738], [-0.672159, 44.925501], [-0.669744, 44.929993], [-0.670522, 44.929976], [-0.666574, 44.93832], [-0.638823, 44.944832], [-0.633866, 44.944746], [-0.633121, 44.945633], [-0.631441, 44.945653], [-0.630819, 44.948223], [-0.629753, 44.948221], [-0.62163, 44.947313], [-0.621429, 44.943585], [-0.620602, 44.941008], [-0.617778, 44.940909], [-0.61666, 44.941813], [-0.614961, 44.942173], [-0.610133, 44.940351], [-0.605874, 44.93771], [-0.600311, 44.935095], [-0.598196, 44.935625], [-0.572438, 44.934013], [-0.571051, 44.934336], [-0.57089, 44.936349], [-0.570181, 44.937583], [-0.5673, 44.937019], [-0.565677, 44.942597], [-0.55877, 44.941375], [-0.54907, 44.938829], [-0.550032, 44.936373], [-0.550618, 44.93312], [-0.550147, 44.92378]]]}}, {"type": "Feature", "properties": {"nom": "Bordeaux", "code": "33063"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.638323, 44.860734], [-0.636542, 44.860498], [-0.634699, 44.862394], [-0.633343, 44.861915], [-0.631483, 44.863805], [-0.631267, 44.864216], [-0.632063, 44.864786], [-0.634191, 44.865363], [-0.632988, 44.866592], [-0.630926, 44.871657], [-0.620065, 44.863967], [-0.613885, 44.860904], [-0.608085, 44.859681], [-0.598566, 44.854229], [-0.593855, 44.853183], [-0.588733, 44.860168], [-0.587664, 44.861116], [-0.575714, 44.865993], [-0.580326, 44.909007], [-0.579716, 44.908825], [-0.57998, 44.90782], [-0.577735, 44.907771], [-0.577065, 44.908022], [-0.576961, 44.908952], [-0.574446, 44.908811], [-0.571082, 44.909413], [-0.569523, 44.910336], [-0.569476, 44.91139], [-0.571051, 44.912639], [-0.570148, 44.912958], [-0.562032, 44.912727], [-0.56031, 44.914076], [-0.557486, 44.913767], [-0.553573, 44.915186], [-0.551419, 44.91397], [-0.550477, 44.914615], [-0.550601, 44.915969], [-0.54787, 44.916694], [-0.543794, 44.908995], [-0.540962, 44.90516], [-0.538989, 44.901623], [-0.535669, 44.892135], [-0.535238, 44.888875], [-0.535637, 44.882393], [-0.536284, 44.880601], [-0.539456, 44.875513], [-0.54112, 44.868778], [-0.536963, 44.868409], [-0.536694, 44.867608], [-0.539134, 44.856924], [-0.539157, 44.854651], [-0.537633, 44.849667], [-0.537714, 44.847674], [-0.538375, 44.84625], [-0.540396, 44.844165], [-0.540096, 44.84385], [-0.548001, 44.835687], [-0.533325, 44.827874], [-0.536611, 44.825971], [-0.534697, 44.824292], [-0.55734, 44.812383], [-0.564408, 44.813281], [-0.565425, 44.812537], [-0.567366, 44.812564], [-0.571285, 44.811171], [-0.573915, 44.810741], [-0.573531, 44.812708], [-0.574079, 44.812929], [-0.574729, 44.815146], [-0.575724, 44.816772], [-0.589211, 44.825371], [-0.593092, 44.823208], [-0.594024, 44.821875], [-0.595995, 44.820461], [-0.599248, 44.819003], [-0.602965, 44.818423], [-0.603858, 44.820044], [-0.605026, 44.819698], [-0.606702, 44.821895], [-0.608495, 44.821456], [-0.609414, 44.822339], [-0.61018, 44.822257], [-0.610543, 44.822656], [-0.612018, 44.82287], [-0.613151, 44.822514], [-0.613167, 44.823102], [-0.615036, 44.823073], [-0.614906, 44.825263], [-0.613892, 44.825386], [-0.613582, 44.826504], [-0.612613, 44.826636], [-0.61285, 44.827777], [-0.613792, 44.829092], [-0.613565, 44.83168], [-0.610318, 44.834192], [-0.608843, 44.836641], [-0.606869, 44.837006], [-0.6109, 44.838277], [-0.626965, 44.83894], [-0.628493, 44.840563], [-0.629319, 44.843639], [-0.63133, 44.844017], [-0.630439, 44.845509], [-0.633488, 44.846376], [-0.632788, 44.847997], [-0.633547, 44.848322], [-0.632138, 44.851397], [-0.637144, 44.851968], [-0.63707, 44.853776], [-0.636456, 44.853752], [-0.636054, 44.855053], [-0.637384, 44.855174], [-0.636958, 44.85615], [-0.63851, 44.856919], [-0.637011, 44.858574], [-0.638699, 44.859163], [-0.638323, 44.860734]]]}}, {"type": "Feature", "properties": {"nom": "Bouliac", "code": "33065"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.501395, 44.830445], [-0.49853, 44.830099], [-0.494563, 44.830594], [-0.486978, 44.828475], [-0.48599, 44.826941], [-0.475993, 44.826371], [-0.472543, 44.823836], [-0.473322, 44.822784], [-0.478441, 44.821466], [-0.48087, 44.818973], [-0.480954, 44.818116], [-0.481676, 44.817599], [-0.489104, 44.815244], [-0.493584, 44.813077], [-0.493671, 44.812316], [-0.494763, 44.81167], [-0.494258, 44.810656], [-0.494942, 44.807963], [-0.498359, 44.805562], [-0.502028, 44.804536], [-0.50696, 44.80403], [-0.508434, 44.803386], [-0.516729, 44.803551], [-0.520412, 44.802398], [-0.523858, 44.806371], [-0.526616, 44.80613], [-0.529745, 44.812551], [-0.532713, 44.816324], [-0.52545, 44.818294], [-0.523922, 44.819351], [-0.521812, 44.818865], [-0.519354, 44.819557], [-0.517127, 44.820866], [-0.513695, 44.821362], [-0.512875, 44.822382], [-0.510942, 44.823672], [-0.509393, 44.825455], [-0.509235, 44.826217], [-0.506844, 44.82748], [-0.503277, 44.828668], [-0.501395, 44.830445]]]}}, {"type": "Feature", "properties": {"nom": "Le Bouscat", "code": "33069"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.630926, 44.871657], [-0.630439, 44.873667], [-0.626205, 44.874867], [-0.62213, 44.876734], [-0.613695, 44.871039], [-0.605092, 44.872411], [-0.601104, 44.874497], [-0.598557, 44.873102], [-0.593768, 44.873157], [-0.595193, 44.871356], [-0.593334, 44.870552], [-0.590516, 44.870116], [-0.587544, 44.870194], [-0.583658, 44.869172], [-0.576063, 44.86928], [-0.575714, 44.865993], [-0.587664, 44.861116], [-0.594016, 44.853178], [-0.598566, 44.854229], [-0.608085, 44.859681], [-0.613885, 44.860904], [-0.620065, 44.863967], [-0.630926, 44.871657]]]}}, {"type": "Feature", "properties": {"nom": "Bruges", "code": "33075"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.62213, 44.876734], [-0.626864, 44.879601], [-0.629344, 44.881637], [-0.628351, 44.882834], [-0.628804, 44.883135], [-0.628199, 44.883721], [-0.62845, 44.88381], [-0.626338, 44.886063], [-0.62653, 44.886324], [-0.624887, 44.888889], [-0.626553, 44.889407], [-0.62714, 44.892774], [-0.629759, 44.898052], [-0.621233, 44.90017], [-0.611828, 44.90026], [-0.607658, 44.901397], [-0.606878, 44.901724], [-0.610028, 44.904184], [-0.606029, 44.907258], [-0.602861, 44.908605], [-0.599307, 44.909387], [-0.592565, 44.909317], [-0.588067, 44.908316], [-0.58196, 44.909471], [-0.580357, 44.909316], [-0.576063, 44.86928], [-0.583658, 44.869172], [-0.587544, 44.870194], [-0.590516, 44.870116], [-0.593334, 44.870552], [-0.595193, 44.871356], [-0.593768, 44.873157], [-0.598557, 44.873102], [-0.601104, 44.874497], [-0.605092, 44.872411], [-0.613695, 44.871039], [-0.62213, 44.876734]]]}}, {"type": "Feature", "properties": {"nom": "Carbon-Blanc", "code": "33096"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.501809, 44.918219], [-0.498121, 44.9179], [-0.494035, 44.916468], [-0.486955, 44.91762], [-0.485105, 44.916411], [-0.485021, 44.916008], [-0.484287, 44.91588], [-0.484641, 44.914021], [-0.487766, 44.912197], [-0.487267, 44.910624], [-0.489678, 44.90904], [-0.491622, 44.906828], [-0.495046, 44.898653], [-0.496467, 44.896266], [-0.504788, 44.888428], [-0.505104, 44.888586], [-0.508949, 44.886077], [-0.511754, 44.885665], [-0.512234, 44.886673], [-0.517388, 44.886978], [-0.516259, 44.890046], [-0.516113, 44.892888], [-0.516875, 44.894668], [-0.516215, 44.897145], [-0.514286, 44.896697], [-0.509257, 44.897179], [-0.507174, 44.901465], [-0.505388, 44.902649], [-0.503311, 44.905162], [-0.50277, 44.910011], [-0.503884, 44.910212], [-0.503792, 44.913619], [-0.501809, 44.918219]]]}}, {"type": "Feature", "properties": {"nom": "Cenon", "code": "33119"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.504739, 44.868259], [-0.504117, 44.866592], [-0.503981, 44.863428], [-0.505479, 44.854083], [-0.503186, 44.847984], [-0.511326, 44.847009], [-0.517166, 44.846773], [-0.51858, 44.84713], [-0.522865, 44.845809], [-0.526967, 44.843815], [-0.529562, 44.843833], [-0.539498, 44.842235], [-0.541422, 44.842359], [-0.540096, 44.84385], [-0.540396, 44.844165], [-0.538375, 44.84625], [-0.537617, 44.848152], [-0.537783, 44.850363], [-0.539157, 44.854651], [-0.539134, 44.856924], [-0.538296, 44.861314], [-0.535537, 44.860531], [-0.533852, 44.861998], [-0.532527, 44.861666], [-0.531426, 44.862477], [-0.531731, 44.863116], [-0.530884, 44.863555], [-0.530752, 44.863165], [-0.530134, 44.8631], [-0.527961, 44.864018], [-0.52132, 44.863788], [-0.504739, 44.868259]]]}}, {"type": "Feature", "properties": {"nom": "Eysines", "code": "33162"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.62213, 44.876734], [-0.626205, 44.874867], [-0.630439, 44.873667], [-0.63052, 44.87258], [-0.632988, 44.866592], [-0.634191, 44.865363], [-0.631267, 44.864216], [-0.633343, 44.861915], [-0.634699, 44.862394], [-0.636542, 44.860498], [-0.642773, 44.861331], [-0.646096, 44.862481], [-0.653109, 44.862754], [-0.65313, 44.861721], [-0.657389, 44.860127], [-0.660224, 44.857434], [-0.666548, 44.858284], [-0.665876, 44.863221], [-0.664581, 44.864926], [-0.66331, 44.868573], [-0.661325, 44.87132], [-0.665557, 44.87207], [-0.667262, 44.873241], [-0.66846, 44.875184], [-0.668532, 44.877967], [-0.66989, 44.878718], [-0.669888, 44.881621], [-0.669169, 44.882765], [-0.669335, 44.885628], [-0.667906, 44.88843], [-0.668601, 44.89126], [-0.668511, 44.892651], [-0.669283, 44.894032], [-0.669294, 44.895534], [-0.662854, 44.895603], [-0.658031, 44.897371], [-0.654899, 44.896051], [-0.648794, 44.896178], [-0.644969, 44.895596], [-0.643457, 44.894945], [-0.640804, 44.894992], [-0.63808, 44.895685], [-0.637007, 44.896824], [-0.634688, 44.897884], [-0.629759, 44.898271], [-0.62714, 44.892774], [-0.626553, 44.889407], [-0.624887, 44.888889], [-0.62653, 44.886324], [-0.626338, 44.886063], [-0.62845, 44.88381], [-0.628199, 44.883721], [-0.628804, 44.883135], [-0.628351, 44.882834], [-0.629344, 44.881637], [-0.626864, 44.879601], [-0.62213, 44.876734]]]}}, {"type": "Feature", "properties": {"nom": "Floirac", "code": "33167"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.532713, 44.816324], [-0.535273, 44.820531], [-0.537596, 44.82281], [-0.534697, 44.824292], [-0.536471, 44.826167], [-0.533325, 44.827874], [-0.548001, 44.835687], [-0.541422, 44.842359], [-0.539498, 44.842235], [-0.529562, 44.843833], [-0.526967, 44.843815], [-0.522865, 44.845809], [-0.51858, 44.84713], [-0.517166, 44.846773], [-0.511326, 44.847009], [-0.503186, 44.847984], [-0.501554, 44.842891], [-0.499242, 44.84258], [-0.496193, 44.841518], [-0.4976, 44.840505], [-0.498043, 44.837262], [-0.49742, 44.837137], [-0.49747, 44.836443], [-0.495223, 44.836073], [-0.494999, 44.835603], [-0.495348, 44.83468], [-0.500383, 44.833236], [-0.50171, 44.830417], [-0.501395, 44.830445], [-0.502447, 44.829257], [-0.509235, 44.826217], [-0.509393, 44.825455], [-0.510942, 44.823672], [-0.512875, 44.822382], [-0.513695, 44.821362], [-0.517127, 44.820866], [-0.519354, 44.819557], [-0.521812, 44.818865], [-0.523922, 44.819351], [-0.52545, 44.818294], [-0.532713, 44.816324]]]}}, {"type": "Feature", "properties": {"nom": "Gradignan", "code": "33192"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.64526, 44.778228], [-0.631434, 44.7837], [-0.625231, 44.786575], [-0.612689, 44.793995], [-0.605188, 44.793116], [-0.605126, 44.790493], [-0.602374, 44.790397], [-0.602106, 44.790858], [-0.598274, 44.787818], [-0.596313, 44.786977], [-0.59185, 44.786944], [-0.591906, 44.785691], [-0.593011, 44.783888], [-0.593247, 44.78264], [-0.58952, 44.783034], [-0.589218, 44.781837], [-0.590832, 44.781492], [-0.590112, 44.779926], [-0.588782, 44.77885], [-0.588963, 44.778517], [-0.587987, 44.778272], [-0.588205, 44.778059], [-0.587396, 44.777998], [-0.585471, 44.779121], [-0.587035, 44.776997], [-0.586479, 44.776751], [-0.587289, 44.775027], [-0.586856, 44.770396], [-0.589744, 44.769823], [-0.589943, 44.769249], [-0.5906, 44.765953], [-0.590029, 44.76277], [-0.59163, 44.763374], [-0.592339, 44.762438], [-0.595472, 44.76194], [-0.597077, 44.762353], [-0.598133, 44.76013], [-0.601339, 44.757674], [-0.604611, 44.757714], [-0.608235, 44.758492], [-0.609636, 44.756187], [-0.61266, 44.753026], [-0.615156, 44.749562], [-0.616331, 44.748635], [-0.618899, 44.74869], [-0.6191, 44.748159], [-0.6264, 44.747296], [-0.629997, 44.745473], [-0.629239, 44.742661], [-0.632862, 44.742197], [-0.633092, 44.744048], [-0.634272, 44.745105], [-0.633539, 44.747493], [-0.634116, 44.750042], [-0.631496, 44.751355], [-0.630769, 44.752275], [-0.630837, 44.75388], [-0.630449, 44.754324], [-0.631797, 44.755159], [-0.63534, 44.754946], [-0.635435, 44.757686], [-0.636006, 44.757489], [-0.637584, 44.761372], [-0.640858, 44.75954], [-0.643356, 44.760837], [-0.642037, 44.764076], [-0.643226, 44.76622], [-0.645081, 44.772108], [-0.647164, 44.776276], [-0.645422, 44.77754], [-0.64526, 44.778228]]]}}, {"type": "Feature", "properties": {"nom": "Le Haillan", "code": "33200"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.680517, 44.894885], [-0.678288, 44.893419], [-0.675572, 44.893443], [-0.671721, 44.894408], [-0.669294, 44.895534], [-0.669283, 44.894032], [-0.668511, 44.892651], [-0.668601, 44.89126], [-0.667906, 44.88843], [-0.669335, 44.885628], [-0.669169, 44.882765], [-0.669888, 44.881621], [-0.66989, 44.878718], [-0.668532, 44.877967], [-0.66846, 44.875184], [-0.667262, 44.873241], [-0.665557, 44.87207], [-0.661325, 44.87132], [-0.66331, 44.868573], [-0.664581, 44.864926], [-0.665876, 44.863221], [-0.666413, 44.858375], [-0.676044, 44.858762], [-0.719318, 44.847075], [-0.71817, 44.8534], [-0.710622, 44.855263], [-0.70709, 44.86024], [-0.694167, 44.866987], [-0.694341, 44.8688], [-0.693117, 44.868666], [-0.690936, 44.871933], [-0.692022, 44.872978], [-0.689084, 44.875507], [-0.688344, 44.877523], [-0.687065, 44.877429], [-0.686874, 44.877819], [-0.686961, 44.878738], [-0.686235, 44.879973], [-0.68651, 44.88081], [-0.687804, 44.882022], [-0.687695, 44.88234], [-0.685882, 44.884275], [-0.684244, 44.885116], [-0.687086, 44.887508], [-0.685712, 44.889015], [-0.685293, 44.89135], [-0.683777, 44.891927], [-0.683973, 44.89277], [-0.683607, 44.893377], [-0.682313, 44.893334], [-0.680517, 44.894885]]]}}, {"type": "Feature", "properties": {"nom": "Lormont", "code": "33249"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.494057, 44.882614], [-0.495681, 44.879315], [-0.496708, 44.878544], [-0.496393, 44.878258], [-0.49728, 44.87544], [-0.498342, 44.874078], [-0.500316, 44.874409], [-0.500879, 44.873892], [-0.501558, 44.874161], [-0.502642, 44.872911], [-0.501465, 44.872375], [-0.503342, 44.87244], [-0.503774, 44.871807], [-0.503733, 44.870412], [-0.504559, 44.869788], [-0.504739, 44.868259], [-0.52132, 44.863788], [-0.527961, 44.864018], [-0.530134, 44.8631], [-0.530752, 44.863165], [-0.530884, 44.863555], [-0.531731, 44.863116], [-0.531426, 44.862477], [-0.532527, 44.861666], [-0.533852, 44.861998], [-0.535537, 44.860531], [-0.538296, 44.861314], [-0.536694, 44.867608], [-0.536874, 44.868326], [-0.54112, 44.868778], [-0.539456, 44.875513], [-0.536284, 44.880601], [-0.535637, 44.882393], [-0.535256, 44.889111], [-0.530608, 44.88921], [-0.52246, 44.887947], [-0.518704, 44.8884], [-0.517108, 44.887968], [-0.517388, 44.886978], [-0.512234, 44.886673], [-0.511754, 44.885665], [-0.508221, 44.886379], [-0.505104, 44.888586], [-0.502999, 44.887459], [-0.499216, 44.886548], [-0.496543, 44.884811], [-0.494319, 44.882488], [-0.494057, 44.882614]]]}}, {"type": "Feature", "properties": {"nom": "Martignas-sur-Jalle", "code": "33273"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.746392, 44.850448], [-0.753152, 44.84904], [-0.754385, 44.846656], [-0.75694, 44.846694], [-0.757082, 44.845835], [-0.755791, 44.844944], [-0.7561, 44.84419], [-0.755019, 44.843517], [-0.755018, 44.842832], [-0.753971, 44.842186], [-0.754186, 44.84128], [-0.753587, 44.840757], [-0.753891, 44.840523], [-0.753835, 44.8325], [-0.760719, 44.832341], [-0.788728, 44.826841], [-0.802899, 44.823176], [-0.835796, 44.828792], [-0.836412, 44.840876], [-0.854797, 44.847978], [-0.837116, 44.85546], [-0.826348, 44.85778], [-0.816714, 44.860702], [-0.773407, 44.864305], [-0.766474, 44.86513], [-0.758424, 44.86706], [-0.751553, 44.856926], [-0.746392, 44.850448]]]}}, {"type": "Feature", "properties": {"nom": "Mérignac", "code": "33281"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.610543, 44.822656], [-0.611623, 44.821544], [-0.613556, 44.820481], [-0.613327, 44.82013], [-0.617304, 44.819028], [-0.618259, 44.817886], [-0.621319, 44.817808], [-0.623094, 44.817015], [-0.623581, 44.815905], [-0.625662, 44.815527], [-0.627425, 44.814569], [-0.629681, 44.814327], [-0.63155, 44.815352], [-0.634745, 44.814553], [-0.635136, 44.814058], [-0.635478, 44.814546], [-0.639198, 44.814422], [-0.642775, 44.813496], [-0.643493, 44.813466], [-0.644125, 44.813964], [-0.65035, 44.814183], [-0.652623, 44.813701], [-0.654787, 44.812526], [-0.659301, 44.811538], [-0.659116, 44.810993], [-0.659876, 44.810696], [-0.662962, 44.810149], [-0.663546, 44.810502], [-0.66512, 44.813515], [-0.671745, 44.8129], [-0.675026, 44.813095], [-0.679817, 44.812708], [-0.686902, 44.810152], [-0.701452, 44.802465], [-0.704502, 44.800233], [-0.706656, 44.801222], [-0.713206, 44.799782], [-0.721598, 44.802043], [-0.729455, 44.801598], [-0.728472, 44.803867], [-0.72891, 44.804268], [-0.72793, 44.805852], [-0.726616, 44.809674], [-0.726133, 44.813614], [-0.728311, 44.817417], [-0.734544, 44.826607], [-0.738281, 44.82955], [-0.753835, 44.8325], [-0.753891, 44.840523], [-0.753587, 44.840757], [-0.754186, 44.84128], [-0.753971, 44.842186], [-0.755018, 44.842832], [-0.755019, 44.843517], [-0.755887, 44.84383], [-0.755791, 44.844944], [-0.757082, 44.845835], [-0.757051, 44.846421], [-0.75694, 44.846694], [-0.754385, 44.846656], [-0.753152, 44.84904], [-0.746392, 44.850448], [-0.719318, 44.847075], [-0.676044, 44.858762], [-0.66677, 44.85831], [-0.660224, 44.857434], [-0.657389, 44.860127], [-0.65313, 44.861721], [-0.653109, 44.862754], [-0.646096, 44.862481], [-0.642773, 44.861331], [-0.638323, 44.860734], [-0.638699, 44.859163], [-0.637011, 44.858574], [-0.63851, 44.856919], [-0.636958, 44.85615], [-0.637384, 44.855174], [-0.636054, 44.855053], [-0.636456, 44.853752], [-0.63707, 44.853776], [-0.637144, 44.851968], [-0.632138, 44.851397], [-0.633547, 44.848322], [-0.632788, 44.847997], [-0.633488, 44.846376], [-0.630439, 44.845509], [-0.63133, 44.844017], [-0.629319, 44.843639], [-0.628493, 44.840563], [-0.626965, 44.83894], [-0.6109, 44.838277], [-0.606869, 44.837006], [-0.608843, 44.836641], [-0.610318, 44.834192], [-0.61363, 44.831567], [-0.613792, 44.829092], [-0.61285, 44.827777], [-0.612613, 44.826636], [-0.613582, 44.826504], [-0.613892, 44.825386], [-0.614906, 44.825263], [-0.615036, 44.823073], [-0.613167, 44.823102], [-0.613151, 44.822514], [-0.612018, 44.82287], [-0.610543, 44.822656]]]}}, {"type": "Feature", "properties": {"nom": "Parempuyre", "code": "33312"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.62163, 44.947313], [-0.623081, 44.950263], [-0.623109, 44.951131], [-0.625493, 44.955668], [-0.629267, 44.959087], [-0.628183, 44.961576], [-0.628181, 44.964327], [-0.621968, 44.964245], [-0.621462, 44.963784], [-0.611915, 44.96488], [-0.602402, 44.963647], [-0.565245, 44.971079], [-0.561702, 44.971946], [-0.557324, 44.974355], [-0.55304, 44.975435], [-0.550012, 44.975296], [-0.547534, 44.974241], [-0.547083, 44.973705], [-0.545431, 44.973463], [-0.540545, 44.974064], [-0.539555, 44.971561], [-0.539999, 44.959678], [-0.540404, 44.957626], [-0.545174, 44.94555], [-0.54907, 44.938829], [-0.55877, 44.941375], [-0.565677, 44.942597], [-0.5673, 44.937019], [-0.570181, 44.937583], [-0.57089, 44.936349], [-0.571051, 44.934336], [-0.572438, 44.934013], [-0.598196, 44.935625], [-0.600311, 44.935095], [-0.605874, 44.93771], [-0.610133, 44.940351], [-0.614961, 44.942173], [-0.61666, 44.941813], [-0.617778, 44.940909], [-0.620602, 44.941008], [-0.621429, 44.943585], [-0.62163, 44.947313]]]}}, {"type": "Feature", "properties": {"nom": "Pessac", "code": "33318"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.759015, 44.755422], [-0.733958, 44.775549], [-0.738292, 44.779775], [-0.734627, 44.781611], [-0.739264, 44.782854], [-0.735103, 44.79092], [-0.736379, 44.791431], [-0.733751, 44.796426], [-0.729455, 44.801598], [-0.721598, 44.802043], [-0.713206, 44.799782], [-0.706656, 44.801222], [-0.704502, 44.800233], [-0.701452, 44.802465], [-0.686902, 44.810152], [-0.679817, 44.812708], [-0.675026, 44.813095], [-0.671745, 44.8129], [-0.66512, 44.813515], [-0.663546, 44.810502], [-0.662962, 44.810149], [-0.659876, 44.810696], [-0.659116, 44.810993], [-0.659301, 44.811538], [-0.654787, 44.812526], [-0.652623, 44.813701], [-0.65035, 44.814183], [-0.644125, 44.813964], [-0.643493, 44.813466], [-0.642775, 44.813496], [-0.639198, 44.814422], [-0.635478, 44.814546], [-0.635136, 44.814058], [-0.634745, 44.814553], [-0.63155, 44.815352], [-0.629681, 44.814327], [-0.627425, 44.814569], [-0.625662, 44.815527], [-0.623581, 44.815905], [-0.623094, 44.817015], [-0.621319, 44.817808], [-0.618259, 44.817886], [-0.617304, 44.819028], [-0.613327, 44.82013], [-0.613556, 44.820481], [-0.611623, 44.821544], [-0.610543, 44.822656], [-0.61018, 44.822257], [-0.609414, 44.822339], [-0.608495, 44.821456], [-0.606702, 44.821895], [-0.605026, 44.819698], [-0.603858, 44.820044], [-0.602965, 44.818423], [-0.608302, 44.816231], [-0.611122, 44.81451], [-0.606914, 44.810825], [-0.605993, 44.810639], [-0.605633, 44.806414], [-0.606043, 44.800118], [-0.607442, 44.798401], [-0.603487, 44.795866], [-0.604613, 44.794751], [-0.605188, 44.793116], [-0.612689, 44.793995], [-0.616473, 44.791955], [-0.620618, 44.789047], [-0.631434, 44.7837], [-0.64503, 44.778257], [-0.645811, 44.778526], [-0.651176, 44.77777], [-0.651194, 44.777466], [-0.654228, 44.776816], [-0.65568, 44.776774], [-0.660276, 44.778112], [-0.662873, 44.778167], [-0.66624, 44.776668], [-0.66772, 44.777764], [-0.669102, 44.777596], [-0.669749, 44.777989], [-0.677286, 44.776259], [-0.68464, 44.779992], [-0.687055, 44.781635], [-0.688988, 44.782339], [-0.699664, 44.777469], [-0.713827, 44.771942], [-0.732503, 44.759527], [-0.750483, 44.749407], [-0.759015, 44.755422]]]}}, {"type": "Feature", "properties": {"nom": "Saint-Aubin-de-Médoc", "code": "33376"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.7546, 44.966656], [-0.7258, 44.956489], [-0.704877, 44.937453], [-0.698856, 44.930219], [-0.69711, 44.927561], [-0.710363, 44.923173], [-0.714478, 44.907672], [-0.714224, 44.905155], [-0.713113, 44.902002], [-0.716332, 44.901916], [-0.728523, 44.902986], [-0.735504, 44.905285], [-0.736729, 44.90506], [-0.742811, 44.905696], [-0.74385, 44.90603], [-0.750388, 44.910567], [-0.765269, 44.915758], [-0.798473, 44.918693], [-0.794893, 44.945238], [-0.786398, 44.94569], [-0.7546, 44.966656]]]}}, {"type": "Feature", "properties": {"nom": "Saint-Louis-de-Montferrand", "code": "33434"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.540545, 44.974064], [-0.543007, 44.982273], [-0.542704, 44.984398], [-0.534132, 44.986056], [-0.531993, 44.987265], [-0.529377, 44.988088], [-0.518629, 44.99032], [-0.516226, 44.985242], [-0.519111, 44.985699], [-0.518527, 44.977486], [-0.518001, 44.975354], [-0.518565, 44.973539], [-0.517647, 44.964189], [-0.5208, 44.963145], [-0.519619, 44.959352], [-0.518251, 44.959205], [-0.518038, 44.955791], [-0.518893, 44.954328], [-0.520692, 44.954372], [-0.522575, 44.953738], [-0.52374, 44.952232], [-0.523524, 44.951733], [-0.523825, 44.951428], [-0.526053, 44.951517], [-0.527565, 44.944472], [-0.529323, 44.941961], [-0.52218, 44.93959], [-0.523167, 44.937602], [-0.524192, 44.937283], [-0.527481, 44.939022], [-0.527591, 44.936389], [-0.531052, 44.937155], [-0.532605, 44.932614], [-0.531427, 44.932245], [-0.531984, 44.930859], [-0.532312, 44.930125], [-0.534023, 44.930381], [-0.534909, 44.929143], [-0.536828, 44.923818], [-0.538553, 44.923864], [-0.539573, 44.924494], [-0.550147, 44.92378], [-0.550687, 44.93214], [-0.550032, 44.936373], [-0.54884, 44.939285], [-0.545174, 44.94555], [-0.54151, 44.954313], [-0.540107, 44.958813], [-0.539555, 44.971561], [-0.540545, 44.974064]]]}}, {"type": "Feature", "properties": {"nom": "Saint-Médard-en-Jalles", "code": "33449"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.719318, 44.847075], [-0.746392, 44.850448], [-0.751553, 44.856926], [-0.758424, 44.86706], [-0.766474, 44.86513], [-0.773407, 44.864305], [-0.816714, 44.860702], [-0.826348, 44.85778], [-0.837116, 44.85546], [-0.854797, 44.847978], [-0.873584, 44.851736], [-0.881221, 44.857609], [-0.884091, 44.885579], [-0.866182, 44.884273], [-0.842748, 44.89557], [-0.836997, 44.912547], [-0.834559, 44.918534], [-0.83365, 44.922353], [-0.832381, 44.925063], [-0.82177, 44.924562], [-0.798423, 44.918683], [-0.765269, 44.915758], [-0.750388, 44.910567], [-0.74385, 44.90603], [-0.740717, 44.905336], [-0.735504, 44.905285], [-0.728523, 44.902986], [-0.716332, 44.901916], [-0.713113, 44.902002], [-0.714084, 44.904883], [-0.711939, 44.904136], [-0.708493, 44.904196], [-0.705733, 44.902639], [-0.697239, 44.90001], [-0.694396, 44.899663], [-0.688156, 44.89784], [-0.686574, 44.896017], [-0.686881, 44.895828], [-0.685968, 44.894189], [-0.682067, 44.894666], [-0.68188, 44.895519], [-0.680517, 44.894885], [-0.682313, 44.893334], [-0.683607, 44.893377], [-0.683973, 44.89277], [-0.683777, 44.891927], [-0.685293, 44.89135], [-0.685712, 44.889015], [-0.687086, 44.887508], [-0.684244, 44.885116], [-0.685882, 44.884275], [-0.687695, 44.88234], [-0.687804, 44.882022], [-0.68651, 44.88081], [-0.686235, 44.879973], [-0.686961, 44.878738], [-0.686874, 44.877819], [-0.687065, 44.877429], [-0.688344, 44.877523], [-0.689084, 44.875507], [-0.692022, 44.872978], [-0.690936, 44.871933], [-0.693117, 44.868666], [-0.694341, 44.8688], [-0.694167, 44.866987], [-0.70709, 44.86024], [-0.710622, 44.855263], [-0.71817, 44.8534], [-0.719318, 44.847075]]]}}, {"type": "Feature", "properties": {"nom": "Saint-Vincent-de-Paul", "code": "33487"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.494746, 45.002977], [-0.493859, 45.002559], [-0.492255, 45.004438], [-0.484545, 45.003212], [-0.47874, 45.000745], [-0.476657, 44.998239], [-0.474919, 44.995882], [-0.474247, 44.993429], [-0.472872, 44.986198], [-0.472677, 44.979103], [-0.471392, 44.973453], [-0.466842, 44.966917], [-0.458686, 44.959011], [-0.454996, 44.95324], [-0.459702, 44.95196], [-0.4588, 44.949793], [-0.463046, 44.946862], [-0.462976, 44.945964], [-0.461986, 44.945701], [-0.461787, 44.945274], [-0.463702, 44.945046], [-0.464355, 44.942905], [-0.463973, 44.942123], [-0.464225, 44.942072], [-0.463933, 44.940045], [-0.463395, 44.939932], [-0.464009, 44.936389], [-0.47215, 44.939058], [-0.470854, 44.941608], [-0.473461, 44.942764], [-0.473132, 44.943489], [-0.478183, 44.945509], [-0.478214, 44.946279], [-0.475641, 44.949917], [-0.475662, 44.951785], [-0.478576, 44.953667], [-0.479065, 44.954454], [-0.480018, 44.954723], [-0.480086, 44.955512], [-0.484909, 44.956407], [-0.485417, 44.956826], [-0.484795, 44.957156], [-0.496834, 44.967642], [-0.501845, 44.984738], [-0.507499, 44.985302], [-0.50804, 44.987573], [-0.504928, 44.994003], [-0.506311, 44.994535], [-0.504954, 44.997002], [-0.499984, 44.99523], [-0.494746, 45.002977]]]}}, {"type": "Feature", "properties": {"nom": "Le Taillan-Médoc", "code": "33519"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.69711, 44.927561], [-0.68725, 44.931158], [-0.669744, 44.929993], [-0.672159, 44.925501], [-0.670684, 44.922738], [-0.661424, 44.918389], [-0.658441, 44.919794], [-0.651904, 44.91691], [-0.653778, 44.912974], [-0.655203, 44.911078], [-0.656901, 44.90996], [-0.655023, 44.909621], [-0.655111, 44.908899], [-0.652121, 44.908724], [-0.652102, 44.907884], [-0.651634, 44.907868], [-0.651611, 44.906484], [-0.648843, 44.906061], [-0.649724, 44.904797], [-0.649661, 44.90353], [-0.647526, 44.902134], [-0.647047, 44.900423], [-0.647241, 44.898164], [-0.642443, 44.89493], [-0.648794, 44.896178], [-0.655161, 44.896089], [-0.658031, 44.897371], [-0.662854, 44.895603], [-0.669729, 44.895493], [-0.671721, 44.894408], [-0.675572, 44.893443], [-0.678288, 44.893419], [-0.68188, 44.895519], [-0.682067, 44.894666], [-0.685968, 44.894189], [-0.686881, 44.895828], [-0.686574, 44.896017], [-0.688156, 44.89784], [-0.694396, 44.899663], [-0.697239, 44.90001], [-0.705733, 44.902639], [-0.708493, 44.904196], [-0.711939, 44.904136], [-0.714084, 44.904883], [-0.714478, 44.907672], [-0.710363, 44.923173], [-0.69711, 44.927561]]]}}, {"type": "Feature", "properties": {"nom": "Talence", "code": "33522"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.572564, 44.805543], [-0.577235, 44.798844], [-0.58067, 44.795127], [-0.581355, 44.795256], [-0.581531, 44.79437], [-0.58435, 44.791691], [-0.584733, 44.790642], [-0.586752, 44.789479], [-0.587386, 44.787563], [-0.595811, 44.786841], [-0.598274, 44.787818], [-0.602106, 44.790858], [-0.602374, 44.790397], [-0.605126, 44.790493], [-0.604994, 44.794097], [-0.603487, 44.795866], [-0.607442, 44.798401], [-0.606043, 44.800118], [-0.605633, 44.806414], [-0.605993, 44.810639], [-0.606914, 44.810825], [-0.611122, 44.81451], [-0.608302, 44.816231], [-0.602965, 44.818423], [-0.599248, 44.819003], [-0.595995, 44.820461], [-0.594024, 44.821875], [-0.593092, 44.823208], [-0.589211, 44.825371], [-0.575724, 44.816772], [-0.574729, 44.815146], [-0.574079, 44.812929], [-0.573531, 44.812708], [-0.573914, 44.808841], [-0.572564, 44.805543]]]}}, {"type": "Feature", "properties": {"nom": "Villenave-d'Ornon", "code": "33550"}, "geometry": {"type": "Polygon", "coordinates": [[[-0.511734, 44.773815], [-0.511411, 44.773039], [-0.511484, 44.769367], [-0.513974, 44.769472], [-0.516208, 44.770636], [-0.517827, 44.769818], [-0.521666, 44.769305], [-0.5237, 44.770016], [-0.52437, 44.768438], [-0.525442, 44.768178], [-0.525687, 44.767581], [-0.527216, 44.767388], [-0.529441, 44.767645], [-0.529614, 44.768063], [-0.533087, 44.768055], [-0.534493, 44.768652], [-0.535248, 44.767867], [-0.534966, 44.766841], [-0.537102, 44.764524], [-0.537393, 44.763204], [-0.538532, 44.762839], [-0.538865, 44.762009], [-0.53956, 44.761571], [-0.544609, 44.760821], [-0.548402, 44.759409], [-0.548652, 44.758795], [-0.551725, 44.759027], [-0.554018, 44.758418], [-0.554179, 44.758743], [-0.556053, 44.757483], [-0.557804, 44.756895], [-0.55665, 44.754462], [-0.560738, 44.753423], [-0.565793, 44.753039], [-0.566259, 44.752482], [-0.566164, 44.751636], [-0.564683, 44.749304], [-0.562437, 44.742061], [-0.565579, 44.74171], [-0.566187, 44.742681], [-0.567327, 44.742497], [-0.570426, 44.743409], [-0.571474, 44.743245], [-0.575903, 44.747233], [-0.577302, 44.747378], [-0.576808, 44.748426], [-0.576137, 44.74876], [-0.57721, 44.749184], [-0.578694, 44.750995], [-0.578946, 44.750608], [-0.580425, 44.750582], [-0.581687, 44.752647], [-0.585775, 44.753216], [-0.587325, 44.754282], [-0.590434, 44.763875], [-0.59059, 44.766383], [-0.589744, 44.769823], [-0.586856, 44.770396], [-0.587289, 44.775027], [-0.586479, 44.776751], [-0.587035, 44.776997], [-0.585471, 44.779121], [-0.587396, 44.777998], [-0.588205, 44.778059], [-0.587987, 44.778272], [-0.588963, 44.778517], [-0.588782, 44.77885], [-0.590112, 44.779926], [-0.590832, 44.781492], [-0.589218, 44.781837], [-0.58952, 44.783034], [-0.593247, 44.78264], [-0.59328, 44.783024], [-0.591906, 44.785691], [-0.59185, 44.786944], [-0.587386, 44.787563], [-0.586752, 44.789479], [-0.584733, 44.790642], [-0.58435, 44.791691], [-0.581531, 44.79437], [-0.581355, 44.795256], [-0.58067, 44.795127], [-0.577235, 44.798844], [-0.572564, 44.805543], [-0.568026, 44.796113], [-0.566818, 44.790932], [-0.566178, 44.783515], [-0.561225, 44.783237], [-0.557851, 44.783899], [-0.558383, 44.785349], [-0.554226, 44.78593], [-0.553741, 44.786961], [-0.552937, 44.786594], [-0.551542, 44.787363], [-0.55179, 44.787715], [-0.546571, 44.789376], [-0.536443, 44.786581], [-0.535429, 44.789637], [-0.533266, 44.789244], [-0.532655, 44.790197], [-0.531122, 44.790329], [-0.531153, 44.791228], [-0.527702, 44.790718], [-0.523064, 44.791715], [-0.519403, 44.7891], [-0.518869, 44.785756], [-0.516574, 44.780641], [-0.512963, 44.776141], [-0.511734, 44.773815]]]}}];

const W = 1000;
const H = 760;
const MENTION_VALUES = SCHOOLS.map((school) => school.mentions).filter((value) => typeof value === "number");
const MENTION_MIN = Math.min(...MENTION_VALUES);
const MENTION_MAX = Math.max(...MENTION_VALUES);
const MENTION_RANGE = Math.max(1, MENTION_MAX - MENTION_MIN);
const LABEL_POSITIONS = {
  Bordeaux: [-0.552, 44.888],
  Talence: [-0.615, 44.786],
  Gradignan: [-0.625, 44.752],
  "Villenave-d'Ornon": [-0.545, 44.745],
};
const MAJOR_LABELS = new Set([
  "Bordeaux", "Mérignac", "Pessac", "Talence", "Gradignan", "Blanquefort",
  "Lormont", "Cenon", "Saint-Médard-en-Jalles", "Le Taillan-Médoc",
  "Villenave-d'Ornon", "Ambarès-et-Lagrave",
]);
const DENSE_LABELS = new Set([
  "Le Bouscat", "Bruges", "Eysines", "Le Haillan", "Floirac", "Bègles",
  "Bouliac", "Artigues-près-Bordeaux", "Bassens", "Carbon-Blanc",
  "Saint-Louis-de-Montferrand",
]);

function geometryPoints(geometry) {
  const points = [];
  function walk(value) {
    if (Array.isArray(value) && typeof value[0] === "number") points.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
  }
  walk(geometry.coordinates);
  return points;
}

const ALL_POINTS = COMMUNES.flatMap((commune) => geometryPoints(commune.geometry));
const LONS = ALL_POINTS.map((point) => point[0]);
const LATS = ALL_POINTS.map((point) => point[1]);
const LON_MIN = Math.min(...LONS);
const LON_MAX = Math.max(...LONS);
const LAT_MIN = Math.min(...LATS);
const LAT_MAX = Math.max(...LATS);
const COS_LAT = Math.cos(((LAT_MIN + LAT_MAX) / 2) * Math.PI / 180);
const BASE_W = (LON_MAX - LON_MIN) * COS_LAT;
const BASE_H = LAT_MAX - LAT_MIN;
const BASE_SCALE = Math.min((W - 64) / BASE_W, (H - 64) / BASE_H);
const CENTER_X = BASE_W / 2;
const CENTER_Y = BASE_H / 2;

function project(lon, lat, zoom) {
  const baseX = (lon - LON_MIN) * COS_LAT;
  const baseY = LAT_MAX - lat;
  return {
    x: W / 2 + (baseX - CENTER_X) * BASE_SCALE * zoom,
    y: H / 2 + (baseY - CENTER_Y) * BASE_SCALE * zoom,
  };
}

function geometryPath(geometry, zoom) {
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  return polygons.map((polygon) => polygon.map((ring) => {
    const points = ring.map((point) => project(point[0], point[1], zoom));
    return points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(" ") + " Z";
  }).join(" ")).join(" ");
}

function communeCenter(commune) {
  const points = geometryPoints(commune.geometry);
  const lons = points.map((point) => point[0]);
  const lats = points.map((point) => point[1]);
  return [
    (Math.min(...lons) + Math.max(...lons)) / 2,
    (Math.min(...lats) + Math.max(...lats)) / 2,
  ];
}

function layoutMarkers(items, zoom) {
  const minDistance = 26;
  const maxOffset = 20 / Math.sqrt(zoom);
  const markers = items.map((school) => ({
    school,
    anchorX: school.x,
    anchorY: school.y,
    x: school.x,
    y: school.y,
  }));

  for (let iteration = 0; iteration < 240; iteration += 1) {
    for (let i = 0; i < markers.length; i += 1) {
      for (let j = i + 1; j < markers.length; j += 1) {
        const a = markers[i];
        const b = markers[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let distance = Math.hypot(dx, dy);
        if (distance >= minDistance) continue;
        if (distance < 0.001) {
          const angle = ((i + 1) * 12.9898 + (j + 1) * 78.233) % (2 * Math.PI);
          dx = Math.cos(angle);
          dy = Math.sin(angle);
          distance = 1;
        }
        const nx = dx / distance;
        const ny = dy / distance;
        const push = (minDistance - distance) / 2;
        a.x -= nx * push;
        a.y -= ny * push;
        b.x += nx * push;
        b.y += ny * push;
      }
    }
    for (const marker of markers) {
      marker.x += (marker.anchorX - marker.x) * 0.03;
      marker.y += (marker.anchorY - marker.y) * 0.03;
      const dx = marker.x - marker.anchorX;
      const dy = marker.y - marker.anchorY;
      const distance = Math.hypot(dx, dy);
      if (distance > maxOffset) {
        const ratio = maxOffset / distance;
        marker.x = marker.anchorX + dx * ratio;
        marker.y = marker.anchorY + dy * ratio;
      }
    }
  }
  return markers;
}

function gradientColor(ratio) {
  const clamped = Math.max(0, Math.min(1, ratio));
  const hue = clamped * 217;
  return `hsl(${hue.toFixed(1)} 72% 42%)`;
}

function colorFor(school) {
  if (typeof school.mentions !== "number") return "#64748b";
  return gradientColor((school.mentions - MENTION_MIN) / MENTION_RANGE);
}

function textColorFor(school) {
  if (typeof school.mentions !== "number") return "#ffffff";
  const hue = Math.max(0, Math.min(1, (school.mentions - MENTION_MIN) / MENTION_RANGE)) * 217;
  return hue >= 45 && hue <= 175 ? "#0f172a" : "#ffffff";
}

const GRADIENT_CSS = `linear-gradient(90deg, ${[0, 0.25, 0.5, 0.75, 1].map((ratio) => gradientColor(ratio)).join(", ")})`;

function formatValue(value, suffix = "") {
  if (value === null || value === undefined) return "Non publié";
  return `${Number(value).toLocaleString("fr-FR")}${suffix}`;
}

function formatSigned(value, suffix = "") {
  if (value === null || value === undefined) return "Non publié";
  const number = Number(value);
  return `${number > 0 ? "+" : ""}${number.toLocaleString("fr-FR")}${suffix}`;
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-1 text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}

export default function LyceesApp() {
  const [filter, setFilter] = useState("Tous");
  const [selectedUai, setSelectedUai] = useState(null);
  const [view, setView] = useState({ zoom: 1, panX: 0, panY: 0 });
  const dragRef = useRef(null);
  const movedRef = useRef(false);

  const visibleSchools = useMemo(() => SCHOOLS.filter((school) => filter === "Tous" || school.statut === filter), [filter]);
  const selected = SCHOOLS.find((school) => school.uai === selectedUai) || null;
  const communePaths = useMemo(() => COMMUNES.map((commune) => ({
    commune,
    path: geometryPath(commune.geometry, view.zoom),
  })), [view.zoom]);
  const markers = useMemo(() => {
    const items = visibleSchools.map((school) => ({
      ...school,
      ...project(school.lon, school.lat, view.zoom),
    }));
    return layoutMarkers(items, view.zoom);
  }, [visibleSchools, view.zoom]);

  function changeFilter(nextFilter) {
    setFilter(nextFilter);
    setSelectedUai(null);
  }

  function zoomBy(factor) {
    setView((current) => {
      const zoom = Math.min(6, Math.max(1, current.zoom * factor));
      return {
        zoom,
        panX: zoom === 1 ? 0 : current.panX,
        panY: zoom === 1 ? 0 : current.panY,
      };
    });
  }

  function resetView() {
    setView({ zoom: 1, panX: 0, panY: 0 });
  }

  function pointerDown(event) {
    if (event.button !== 0) return;
    movedRef.current = false;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      panX: view.panX,
      panY: view.panY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) movedRef.current = true;
    setView((current) => ({ ...current, panX: drag.panX + dx, panY: drag.panY + dy }));
  }

  function pointerUp(event) {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  }

  function selectMarker(event, uai) {
    event.stopPropagation();
    if (movedRef.current) return;
    setSelectedUai(uai);
  }

  const orderedMarkers = [...markers].sort((a, b) => {
    if (a.school.uai === selectedUai) return 1;
    if (b.school.uai === selectedUai) return -1;
    return a.school.rang - b.school.rang;
  });

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-900" style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}>
      <header className="mx-auto mb-4 max-w-[1500px]">
        <h1 className="text-2xl font-bold tracking-tight">Lycées GT de Bordeaux Métropole</h1>
        <p className="mt-1 text-sm text-slate-600">
          Classement indicatif 2025, voie générale et technologique, 30 établissements dans les 28 communes de la métropole.
        </p>
      </header>

      <main className="mx-auto grid max-w-[1500px] grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-3">
            <div className="flex flex-wrap gap-2" aria-label="Filtrer par statut">
              {["Tous", "Public", "Privé"].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={filter === value}
                  onClick={() => changeFilter(value)}
                  className={`rounded-full px-3 py-1.5 text-sm ${filter === value ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                >
                  {value === "Tous" ? "Tous" : value === "Public" ? "Publics" : "Privés"}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => zoomBy(1 / 1.25)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-lg leading-none hover:bg-slate-50" aria-label="Réduire le zoom">−</button>
              <span className="w-14 text-center text-xs text-slate-600">{Math.round(view.zoom * 100)} %</span>
              <button type="button" onClick={() => zoomBy(1.25)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-lg leading-none hover:bg-slate-50" aria-label="Augmenter le zoom">+</button>
              <button type="button" onClick={resetView} className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs hover:bg-slate-50">Réinitialiser</button>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block h-auto w-full cursor-grab touch-none bg-[#edf3f5] active:cursor-grabbing"
            role="img"
            aria-label="Carte interactive des lycées généraux et technologiques de Bordeaux Métropole"
            onPointerDown={pointerDown}
            onPointerMove={pointerMove}
            onPointerUp={pointerUp}
            onPointerCancel={pointerUp}
          >
            <g transform={`translate(${view.panX} ${view.panY})`}>
              {communePaths.map(({ commune, path }) => (
                <path
                  key={commune.properties.code}
                  d={path}
                  fill={commune.properties.nom === "Bordeaux" ? "#e2e8f0" : "#f8fafc"}
                  stroke="#94a3b8"
                  strokeWidth={1.1 / Math.sqrt(view.zoom)}
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {COMMUNES.map((commune) => {
                const name = commune.properties.nom;
                const center = LABEL_POSITIONS[name] || communeCenter(commune);
                const point = project(center[0], center[1], view.zoom);
                const major = MAJOR_LABELS.has(name);
                if (!major && DENSE_LABELS.has(name) && view.zoom < 1.4) return null;
                return (
                  <text
                    key={`label-${commune.properties.code}`}
                    x={point.x}
                    y={point.y}
                    textAnchor="middle"
                    fontSize={major ? 12 : 10}
                    fontWeight={major ? 600 : 500}
                    fill="#64748b"
                    stroke="#f8fafc"
                    strokeWidth={3}
                    paintOrder="stroke"
                    pointerEvents="none"
                  >
                    {name}
                  </text>
                );
              })}

              {markers.map((marker) => {
                const distance = Math.hypot(marker.x - marker.anchorX, marker.y - marker.anchorY);
                if (distance < 1.5) return null;
                return (
                  <line
                    key={`leader-${marker.school.uai}`}
                    x1={marker.x}
                    y1={marker.y}
                    x2={marker.anchorX}
                    y2={marker.anchorY}
                    stroke={colorFor(marker.school)}
                    strokeWidth={1.2}
                    opacity={0.65}
                    pointerEvents="none"
                  />
                );
              })}

              {markers.map((marker) => (
                <circle
                  key={`anchor-${marker.school.uai}`}
                  cx={marker.anchorX}
                  cy={marker.anchorY}
                  r={2.6}
                  fill={colorFor(marker.school)}
                  stroke="#ffffff"
                  strokeWidth={1}
                  pointerEvents="none"
                />
              ))}

              {orderedMarkers.map((marker) => {
                const school = marker.school;
                const isSelected = school.uai === selectedUai;
                return (
                  <g
                    key={school.uai}
                    transform={`translate(${marker.x} ${marker.y})`}
                    onClick={(event) => selectMarker(event, school.uai)}
                    className="cursor-pointer"
                    role="button"
                    aria-label={`${school.rang}. ${school.nom}, ${school.commune}`}
                  >
                    <title>{`${school.rang}. ${school.nom} (${school.commune}) : ${formatValue(school.mentions, " %")} de mentions`}</title>
                    {isSelected ? <circle r={14} fill="none" stroke="#0f172a" strokeWidth={2} /> : null}
                    <circle
                      r={11}
                      fill={colorFor(school)}
                      stroke="#ffffff"
                      strokeWidth={2}
                      strokeDasharray={school.statut === "Privé" ? "3 2" : undefined}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={school.rang >= 10 ? 9 : 10}
                      fontWeight={700}
                      fill={textColorFor(school)}
                      pointerEvents="none"
                    >
                      {school.rang}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
            <span className="flex items-center gap-2">
              <span>Mentions</span>
              <span>{MENTION_MIN} %</span>
              <span className="inline-block h-3 w-28 rounded-full" style={{ background: GRADIENT_CSS }} aria-label="Dégradé du rouge pour les mentions faibles au bleu pour les mentions élevées" />
              <span>{MENTION_MAX} %</span>
            </span>
            <span>Bleu : mentions élevées, rouge : mentions faibles.</span>
            <span>Contour plein : public, pointillé : privé sous contrat.</span>
            <span>Le point marque l’adresse exacte. Le trait signale un décalage nécessaire à la lisibilité.</span>
            <span>Faire glisser la carte pour la déplacer.</span>
          </div>

          <details className="border-t border-slate-200 px-4 py-3 text-sm">
            <summary className="cursor-pointer font-semibold">Méthode, limites et sources</summary>
            <div className="mt-3 space-y-3 leading-relaxed text-slate-700">
              <p>{META.methode}</p>
              <p>{META.avertissement}</p>
              <p>
                {META.totalRecenses} établissements GT recensés, {META.totalClasses} classés. Hors top 30 : {EXCLUDED.map((school) => `${school.nom} (${school.commune}, ${formatValue(school.mentions, " %")} de mentions)`).join(" ; ")}.
              </p>
              <ul className="list-disc space-y-1 pl-5">
                {META.sources.map((source) => (
                  <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="text-blue-700 underline">{source.nom}</a></li>
                ))}
              </ul>
            </div>
          </details>
        </section>

        <aside className="space-y-4">
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            {selected ? (
              <div>
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold" style={{ backgroundColor: colorFor(selected), color: textColorFor(selected), border: selected.statut === "Privé" ? "2px dashed #64748b" : "2px solid #cbd5e1" }}>{selected.rang}</span>
                  <div>
                    <h2 className="text-lg font-bold leading-tight">{selected.nom}</h2>
                    <p className="mt-1 text-sm text-slate-600">{selected.commune} · {selected.statut} · UAI {selected.uai}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{selected.adresse}{selected.adresse2 ? `, ${selected.adresse2}` : ""}, {selected.codePostal} {selected.commune}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Metric label="Présents au bac GT" value={formatValue(selected.presents)} />
                  <Metric label="Taux de réussite" value={formatValue(selected.reussite, " %")} />
                  <Metric label="Taux de mentions" value={formatValue(selected.mentions, " %")} />
                  <Metric label="VA des mentions" value={formatSigned(selected.vaMentions, " point")} />
                  <Metric label="VA de la réussite" value={formatSigned(selected.vaReussite, " point")} />
                  <Metric label="Accès seconde-bac" value={formatValue(selected.accesSecondeBac, " %")} />
                  <Metric label="Accès première-bac" value={formatValue(selected.accesPremiereBac, " %")} />
                  <Metric label="Accès terminale-bac" value={formatValue(selected.accesTerminaleBac, " %")} />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Metric label="Seconde" value={formatValue(selected.effectifSeconde)} />
                  <Metric label="Première" value={formatValue(selected.effectifPremiere)} />
                  <Metric label="Terminale" value={formatValue(selected.effectifTerminale)} />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  Indicateurs GT uniquement, même lorsque l’établissement est polyvalent. VA : valeur ajoutée, en points de pourcentage. Les effectifs sont ceux publiés dans les IVAL.
                </p>
                {selected.web ? <a href={selected.web} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-blue-700 underline">Site de l’établissement</a> : null}
              </div>
            ) : (
              <div className="py-6 text-center">
                <h2 className="font-semibold">Fiche établissement</h2>
                <p className="mt-2 text-sm text-slate-600">Sélectionnez une pastille ou une ligne de la liste pour afficher les indicateurs IVAL 2025.</p>
              </div>
            )}
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-4 py-3">
              <h2 className="font-semibold">Classement indicatif</h2>
              <p className="text-xs text-slate-500">{visibleSchools.length} établissements affichés, triés par mentions puis réussite.</p>
            </div>
            <div className="max-h-[520px] overflow-y-auto p-2">
              {visibleSchools.map((school) => (
                <button
                  key={school.uai}
                  type="button"
                  onClick={() => setSelectedUai(school.uai)}
                  className={`mb-1 flex w-full items-center gap-3 rounded-lg p-2 text-left ${selectedUai === school.uai ? "bg-slate-200" : "hover:bg-slate-50"}`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold" style={{ backgroundColor: colorFor(school), color: textColorFor(school), border: school.statut === "Privé" ? "2px dashed #64748b" : "2px solid #cbd5e1" }}>{school.rang}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{school.nom}</span>
                    <span className="block truncate text-xs text-slate-500">{school.commune} · {school.statut}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-sm font-semibold">{formatValue(school.mentions, " %")}</span>
                    <span className="block text-[10px] text-slate-500">mentions</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}
