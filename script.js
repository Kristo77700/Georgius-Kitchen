/**
 * GEORGIUS KITCHEN — MOTEUR GLOBAL DU JEU
 * Inclus : Authentification, Multi-comptes, Inventaire avec doublons (xN),
 * 3 Bannières (Mondiale, Pays 7j, Guilde), Arbre de talents de Guilde & Bourse d'échange.
 */

// ==========================================
// 1. BASE DE DONNÉES DES 30 RECETTES
// ==========================================
const RECIPES_DB = [
    // --- COMMUN (10) ---
    {
        id: "c1",
        name: "Œuf Parfait aux Herbes",
        origin: "France",
        rarity: "common",
        difficulty: 1,
        time: "45 min",
        prepTime: "10 min",
        cookTime: "35 min",
        servings: 2,
        calories: 180,
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80",
        description: "Œuf cuit avec précision à 64°C pendant 45 minutes, déposé sur lit de crème ciboulette et croûtons dorés.",
        ingredients: ["2 Œufs extra-frais", "10cl Crème liquide 35%", "1 Botte Ciboulette", "1 Tranche Pain de mie", "Fleur de sel & Piment d'Espelette"],
        steps: ["Préchauffer un bain marie thermo-plongé à 64°C.", "Plonger délicatement les œufs entiers pendant 45 minutes.", "Tailler le pain en petits croûtons réguliers et faire dorer au beurre noisette.", "Émulsionner la crème liquide avec la ciboulette finement ciselée, sel et poivre.", "Écaler délicatement l'œuf, le dresser en assiette creuse sur la crème et parsemer de croûtons."]
    },
    {
        id: "c2",
        name: "Bruschetta Pomodoro",
        origin: "Italie",
        rarity: "common",
        difficulty: 1,
        time: "15 min",
        prepTime: "10 min",
        cookTime: "5 min",
        servings: 4,
        calories: 220,
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=700&q=80",
        description: "Pain de campagne frotté à l'ail frais, concassé de tomates San Marzano mûries au soleil et basilic frais.",
        ingredients: ["4 Tranches Pain ciabatta", "4 Tomates mûres", "2 Gousses Ail", "8 Feuilles Basilic frais", "4 c.s Huile d'olive extra vierge"],
        steps: ["Couper les tomates en petits dés et les épépiner soigneusement.", "Mélanger avec l'huile d'olive, le basilic ciselé, sel et poivre dans un bol.", "Faire griller les tranches de pain au four ou à la plancha.", "Frotter immédiatement chaque tranche chaude avec une gousse d'ail coupée.", "Répartir généreusement la concassée de tomates fraîches."]
    },
    {
        id: "c3",
        name: "Guacamole Traditionnel",
        origin: "Mexique",
        rarity: "common",
        difficulty: 1,
        time: "10 min",
        prepTime: "10 min",
        cookTime: "0 min",
        servings: 4,
        calories: 260,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        description: "Écrasé d'avocats Hass au mortier avec coriandre fraîche, piment jalapeño et jus de lime pressé.",
        ingredients: ["3 Avocats Hass mûrs", "1 Lime pressée", "1/2 Oignon blanc", "1/2 Piment Jalapeño", "1 Bouquet Coriandre"],
        steps: ["Évider les avocats et les écraser au pilon dans un molcajete ou un bol.", "Ajouter l'oignon finement ciselé et le jalapeño sans les pépins.", "Arroser immédiatement avec le jus de lime pour éviter l'oxydation.", "Incorporer la coriandre fraîchement hachée et une pincée de sel de mer.", "Servir bien frais avec des tortillas de maïs croustillantes."]
    },
    {
        id: "c4",
        name: "Edamame Grillé Fleur de Sel",
        origin: "Japon",
        rarity: "common",
        difficulty: 1,
        time: "10 min",
        prepTime: "2 min",
        cookTime: "8 min",
        servings: 2,
        calories: 140,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80",
        description: "Jeunes fèves de soja japonaises sautées vives à l'huile de sésame grillé et sel marin de Maldon.",
        ingredients: ["300g Fèves Edamame en cosses", "1 c.s Huile de sésame torréfié", "1 c.s Fleur de sel de mer", "1 Pincée Piment Shichimi Togarashi"],
        steps: ["Porter une casserole d'eau salée à ébullition et cuire les edamames 5 min.", "Égoutter parfaitement.", "Faire chauffer un wok avec l'huile de sésame et sauter les cosses à feu vif 2 min.", "Débarrasser dans un bol et saupoudrer de fleur de sel et d'épices."]
    },
    {
        id: "c5",
        name: "Salade Grecque Horiatiki",
        origin: "Grèce",
        rarity: "common",
        difficulty: 1,
        time: "15 min",
        prepTime: "15 min",
        cookTime: "0 min",
        servings: 4,
        calories: 280,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        description: "Concombres croquants, tomates gorgées de soleil, olives Kalamata et bloc entier de véritable Feta AOP.",
        ingredients: ["200g Feta AOP", "4 Tomates de grappe", "1 Concombre Noa", "1 Oignon rouge", "80g Olives Kalamata", "Origan sauvage séché"],
        steps: ["Couper les tomates en quartiers et le concombre en demi-rondelles.", "Émincer l'oignon rouge en fines lamelles.", "Déposer les légumes et les olives dans un plat creux.", "Poser la tranche de feta entière sur le dessus.", "Arroser abondamment d'huile d'olive de Crète et d'origan séché."]
    },
    {
        id: "c6",
        name: "Pancakes Moelleux au Sirop",
        origin: "États-Unis",
        rarity: "common",
        difficulty: 1,
        time: "20 min",
        prepTime: "10 min",
        cookTime: "10 min",
        servings: 4,
        calories: 340,
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=80",
        description: "Pancakes épais et aériens, cuits dorés au beurre et nappés de pur sirop d'érable du Québec.",
        ingredients: ["250g Farine", "2 c.s Sucre blond", "1 Sachet Levure chimique", "2 Œufs bio", "30cl Lait entier", "Sirop d'érable pur"],
        steps: ["Mélanger les poudres sèches dans un grand cul-de-poule.", "Battre les œufs avec le lait et incorporer délicatement sans trop travailler l'appareil.", "Laisser reposer la pâte 10 minutes à température ambiante.", "Cuire des louches de pâte sur une poêle bien chaude beurrée jusqu'à apparition de bulles.", "Retourner et cuire 1 minute supplémentaire. Servir empilé avec sirop."]
    },
    {
        id: "c7",
        name: "Tortilla Española",
        origin: "Espagne",
        rarity: "common",
        difficulty: 1,
        time: "30 min",
        prepTime: "15 min",
        cookTime: "15 min",
        servings: 6,
        calories: 310,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80",
        description: "Omelette espagnole généreuse et fondante aux pommes de terre confites à l'huile d'olive et oignons doux.",
        ingredients: ["6 Œufs frais", "500g Pommes de terre fondantes", "1 Gros oignon jaune", "15cl Huile d'olive vierge extra", "Sel de mer"],
        steps: ["Peler et tailler les pommes de terre en fines lamelles régulières.", "Confire les pommes de terre et l'oignon émincé à feu moyen dans l'huile d'olive 15 min.", "Égoutter soigneusement les légumes en réservant un peu d'huile.", "Battre les œufs vigoureusement avec du sel et incorporer les pommes de terre tièdes.", "Cuire l'omelette à la poêle 4 min par face en la retournant à l'aide d'une assiette."]
    },
    {
        id: "c8",
        name: "Gazpacho Andaluz",
        origin: "Espagne",
        rarity: "common",
        difficulty: 1,
        time: "20 min",
        prepTime: "20 min",
        cookTime: "0 min",
        servings: 4,
        calories: 160,
        image: "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=700&q=80",
        description: "Soupe froide andalouse veloutée aux tomates bien mûres, poivrons rouges, concombre et vinaigre de Xérès.",
        ingredients: ["1kg Tomates mûres", "1 Poivron rouge doux", "1 Concombre", "1 Gousse d'ail", "3 c.s Vinaigre de Xérès", "10cl Huile d'olive"],
        steps: ["Laver et tailler tous les légumes en gros morceaux.", "Placer le tout dans un blender avec l'ail dégermé et le vinaigre.", "Mixer à haute vitesse jusqu'à consistance soyeuse.", "Monter progressivement à l'huile d'olive tout en continuant de mixer.", "Passer au chinois fin et réserver au réfrigérateur au moins 3 heures avant dégustation."]
    },
    {
        id: "c9",
        name: "Shakshuka Maghrébine",
        origin: "Maroc",
        rarity: "common",
        difficulty: 1,
        time: "25 min",
        prepTime: "10 min",
        cookTime: "15 min",
        servings: 3,
        calories: 270,
        image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=700&q=80",
        description: "Œufs pochés minute sur une sauce mijotée de poivrons doux, tomates fraîches, cumin et paprika fumé.",
        ingredients: ["4 Œufs bio", "4 Tomates mûres concassées", "2 Poivrons doux", "2 Gousses d'ail", "1 c.c Cumin moulu", "1 c.c Paprika fumé"],
        steps: ["Faire revenir l'ail et les poivrons émincés dans une sauteuse à l'huile d'olive.", "Ajouter les tomates et les épices, laisser réduire 10 minutes jusqu'à épaississement.", "Former 4 petits puits avec une spatule dans la préparation mijotée.", "Casser un œuf délicatement dans chaque puits.", "Couvrir et cuire à feu doux 5 minutes jusqu'à ce que le blanc soit pris mais le jaune encore coulant."]
    },
    {
        id: "c10",
        name: "Croque-Monsieur Doré au Comté",
        origin: "France",
        rarity: "common",
        difficulty: 1,
        time: "20 min",
        prepTime: "10 min",
        cookTime: "10 min",
        servings: 2,
        calories: 460,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
        description: "Pain de mie artisanal beurré, jambon blanc fermier, sauce béchamel onctueuse et Comté affiné 18 mois gratiné.",
        ingredients: ["4 Tranches Pain de mie épais", "2 Tranches Jambon blanc fermier", "120g Comté râpé AOP", "20g Beurre", "20g Farine", "25cl Lait entier"],
        steps: ["Réaliser un roux avec le beurre et la farine, verser le lait chaud pour confectionner une béchamel nappante.", "Assaisonner avec noix de muscade râpée, sel et poivre du moulin.", "Tartiner les tranches de pain de béchamel, ajouter le jambon et une poignée de Comté.", "Refermer les sandwichs, recouvrir le dessus de béchamel et de fromage râpé.", "Enfourner à 210°C sous le gril pendant 8 à 10 minutes pour une belle coloration dorée."]
    },

    // --- RARE (10) ---
    {
        id: "r1",
        name: "Ramen Tonkotsu Traditionnel",
        origin: "Japon",
        rarity: "rare",
        difficulty: 2,
        time: "1h 30 min",
        prepTime: "30 min",
        cookTime: "1h 00 min",
        servings: 2,
        calories: 680,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80",
        description: "Bouillon riche et laiteux de porc mijoté, nouilles fraîches alcalines, tranches de chashu et œuf ajitsuke mariné.",
        ingredients: ["300g Nouilles fraîches pour Ramen", "1L Bouillon concentré Tonkotsu", "4 Tranches Chashu de porc", "2 Œufs mollets marinés Ajitsuke", "Bambou Menma & Nori"],
        steps: ["Porter le bouillon riche à frémissement doux.", "Cuire les nouilles fraîches 90 secondes dans une eau bouillante non salée.", "Verser la tare de soja et d'ail au fond des deux bols.", "Ajouter le bouillon fumant et déposer les nouilles pliées.", "Dresser harmonieusement le chashu tiédi, le demi-œuf mariné, menma et feuille de nori."]
    },
    {
        id: "r2",
        name: "Risotto Ai Funghi Porcini",
        origin: "Italie",
        rarity: "rare",
        difficulty: 2,
        time: "40 min",
        prepTime: "15 min",
        cookTime: "25 min",
        servings: 4,
        calories: 520,
        image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=700&q=80",
        description: "Riz Carnaroli nacré au vin blanc sec, cèpes sautés au thym, mantecatura soyeuse au beurre froid et Parmigiano Reggiano.",
        ingredients: ["320g Riz Carnaroli", "300g Cèpes frais émincés", "1L Bouillon de volaille maison", "1 Échalote grise", "80g Beurre doux très froid", "70g Parmesan 24 mois"],
        steps: ["Sauter vivement les cèpes au beurre avec une gousse d'ail, réserver.", "Suer l'échalote dans un rondeau, nacrer le riz 2 minutes jusqu'à translucidité.", "Déglacer au vin blanc sec et laisser évaporer.", "Mouiller louche par louche avec le bouillon frémissant en remuant continuellement.", "Hors du feu, réaliser la mantecatura en fouettant avec le beurre glacé et le parmesan."]
    },
    {
        id: "r3",
        name: "Ceviche Péruvien Clasico",
        origin: "Pérou",
        rarity: "rare",
        difficulty: 2,
        time: "25 min",
        prepTime: "25 min",
        cookTime: "0 min",
        servings: 2,
        calories: 290,
        image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=700&q=80",
        description: "Dés de cabillaud sauvage ultra-frais marinés minute dans la 'leche de tigre', patate douce glacée et maïs cancha croquant.",
        ingredients: ["400g Filet de cabillaud très frais", "6 Limes pressées", "1 Piment Ají Limo ciselé", "1 Oignon rouge émincé fin", "1 Patate douce cuite", "Maïs cancha grillé"],
        steps: ["Découper le poisson en cubes réguliers de 1,5 cm de côté.", "Frotter le fond du cul-de-poule avec le piment ají limo.", "Déposer le poisson salé au fond et arroser de jus de lime frais minute.", "Mélanger 60 secondes pour créer la leche de tigre émulsionnée.", "Ajouter l'oignon rouge lavé à l'eau glacée, la coriandre et servir aussitôt avec patate douce."]
    },
    {
        id: "r4",
        name: "Tagliatelle al Ragù Bolognese",
        origin: "Italie",
        rarity: "rare",
        difficulty: 2,
        time: "2h 30 min",
        prepTime: "20 min",
        cookTime: "2h 10 min",
        servings: 4,
        calories: 610,
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=80",
        description: "Pâtes fraîches laminées aux œufs nappées du véritable ragoût mijoté de bœuf, pancetta, soffritto et trait de lait entier.",
        ingredients: ["400g Tagliatelles fraîches", "300g Bœuf haché gros", "150g Pancetta italienne", "1 Carotte, 1 Céleri, 1 Oignon", "50cl Coulis San Marzano", "10cl Lait entier"],
        steps: ["Dorer la pancetta finement hachée dans une cocotte en fonte.", "Ajouter le soffritto (carotte, oignon, céleri en brunoise) et suer sans coloration.", "Ajouter le bœuf, saisir puis déglacer au vin rouge sec.", "Incorporer les tomates et mijoter à feu très doux 2 heures.", "Ajouter le lait en fin de cuisson pour arrondir l'acidité, mélanger aux tagliatelles al dente."]
    },
    {
        id: "r5",
        name: "Tacos Al Pastor Authentiques",
        origin: "Mexique",
        rarity: "rare",
        difficulty: 2,
        time: "50 min",
        prepTime: "30 min",
        cookTime: "20 min",
        servings: 4,
        calories: 490,
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=700&q=80",
        description: "Échine de porc finement tranchée marinée à l'achiote et piments guajillo, ananas frais rôti et coriandre sur tortillas maison.",
        ingredients: ["500g Échine de porc", "3 c.s Pâte d'Achiote", "2 Piments Guajillo séchés", "1/2 Ananas frais tranché", "12 Tortillas de maïs", "Oignon blanc et coriandre"],
        steps: ["Réhydrater les piments et les mixer avec l'achiote, ail, vinaigre et jus d'orange.", "Trancher la viande très finement et laisser mariner 2 heures minimum.", "Saisir la viande à la poêle très chaude ou au gril pour obtenir des bords croustillants.", "Rôtir les tranches d'ananas jusqu'à caramélisation.", "Garnir les tortillas chaudes avec la viande, l'ananas en dés, oignon et coriandre."]
    },
    {
        id: "r6",
        name: "Poulet Tikka Masala",
        origin: "Inde",
        rarity: "rare",
        difficulty: 2,
        time: "45 min",
        prepTime: "25 min",
        cookTime: "20 min",
        servings: 4,
        calories: 580,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80",
        description: "Suprêmes de volaille marinés au yaourt et épices tandoori, grillés puis nappés d'une sauce crémeuse à la tomate et fenugrec.",
        ingredients: ["600g Blancs de poulet fermier", "150g Yaourt grec", "2 c.s Épices Garam Masala", "40cl Pulpe de tomates", "15cl Crème liquide", "Feuilles de fenugrec Kasuri Methi"],
        steps: ["Faire mariner le poulet en cubes dans le yaourt, ail, gingembre et épices tandoori.", "Griller les morceaux sous le gril du four à très haute température pour les marquer.", "Faire fondre du beurre avec les oignons, ajouter la tomate et les épices garam masala.", "Laisser mijoter 15 minutes puis incorporer la crème et le fenugrec froissé.", "Ajouter le poulet grillé dans la sauce frémissante et servir avec du riz basmati."]
    },
    {
        id: "r7",
        name: "Bao Buns au Porc Braisé",
        origin: "Chine",
        rarity: "rare",
        difficulty: 2,
        time: "1h 15 min",
        prepTime: "40 min",
        cookTime: "35 min",
        servings: 3,
        calories: 510,
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80",
        description: "Petits pains briochés cuits à la vapeur de bambou, poitrine de porc fondante laquée au soja, pickles de concombre et cacahuètes concassées.",
        ingredients: ["6 Pains Bao vapeur", "400g Poitrine de porc braisée", "3 c.s Sauce Hoisin", "1 Concombre en lamelles marinées", "50g Cacahuètes grillées écrasées"],
        steps: ["Braiser la poitrine de porc aux cinq-épices et sauce soja pendant 2 heures.", "Chauffer les pains bao dans un panier en bambou au-dessus d'une eau frémissante 8 min.", "Ouvrir délicatement les pains chauds sans les fendre en deux.", "Badigeonner l'intérieur d'une cuillère de sauce hoisin sucrée-salée.", "Insérer une tranche de porc fondante, des pickles croquants et des cacahuètes."]
    },
    {
        id: "r8",
        name: "Moules de Bouchot Marinière",
        origin: "France",
        rarity: "rare",
        difficulty: 2,
        time: "25 min",
        prepTime: "15 min",
        cookTime: "10 min",
        servings: 2,
        calories: 390,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
        description: "Moules bretonnes de bouchot ouvertes au vin blanc Muscadet sec, échalotes blondes, persil plat et pointe de beurre breton.",
        ingredients: ["1.5kg Moules de bouchot fraîches", "2 Échalotes françaises", "20cl Vin blanc sec Muscadet", "40g Beurre demi-sel", "1/2 Botte Persil plat haché"],
        steps: ["Nettoyer et ébarber soigneusement les moules sous l'eau fraîche.", "Faire suer les échalotes émincées dans le beurre fondu dans un grand faitout.", "Verser le vin blanc sec et porter à franche ébullition.", "Jeter les moules d'un coup, couvrir immédiatement avec un couvercle hermétique.", "Secouer 2 fois la cocotte pendant 5 minutes. Dès ouverture complète, parsemer de persil."]
    },
    {
        id: "r9",
        name: "Tartare de Bœuf au Couteau",
        origin: "France",
        rarity: "rare",
        difficulty: 2,
        time: "25 min",
        prepTime: "25 min",
        cookTime: "0 min",
        servings: 2,
        calories: 450,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
        description: "Charolais taillé méticuleusement au couteau, câpres de Pantelleria, cornichons fins, sauce Worcestershire et jaune d'œuf frais.",
        ingredients: ["360g Filet de bœuf Charolais ultra-frais", "2 Jaunes d'œufs", "2 c.s Câpres hachées", "2 c.s Cornichons taillés", "1 c.s Sauce Worcestershire", "1 c.c Tabasco"],
        steps: ["Garder le filet de bœuf sur un lit de glace pour conserver une fraîcheur irréprochable.", "Tailler la viande en très petits cubes réguliers au couteau bien affûté.", "Préparer l'assaisonnement dans un bol : jaunes d'œufs, moutarde, câpres, échalotes, sauces.", "Mélanger délicatement la viande hachée avec la préparation sans l'écraser.", "Mettre en forme à l'emporte-pièce et servir avec frites croustillantes."]
    },
    {
        id: "r10",
        name: "Bibimbap Coréen au Bœuf",
        origin: "Corée du Sud",
        rarity: "rare",
        difficulty: 2,
        time: "45 min",
        prepTime: "25 min",
        cookTime: "20 min",
        servings: 2,
        calories: 630,
        image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=700&q=80",
        description: "Bol de riz coréen garni de bœuf mariné Bulgogi, assortiment de namul de légumes sautés, pâte Gochujang et œuf coulant.",
        ingredients: ["300g Riz rond coréen", "200g Faux-filet émincé", "100g Pousses de soja", "100g Épinards frais", "2 c.s Pâte de piment Gochujang", "2 Œufs bio"],
        steps: ["Cuire le riz coréen à la perfection.", "Blanchir les épinards et les pousses de soja, les assaisonner à l'huile de sésame.", "Saisir vivement le bœuf émincé dans une poêle brûlante.", "Dans un bol chaud en pierre (dolsot), déposer le riz puis disposer chaque légume en éventail.", "Ajouter l'œuf au centre, la pâte gochujang et mélanger énergiquement à la cuillère."]
    },

    // --- ÉPIQUE (6) ---
    {
        id: "e1",
        name: "Canard Laqué Pékinois Impérial",
        origin: "Chine",
        rarity: "epic",
        difficulty: 3,
        time: "3h 00 min",
        prepTime: "1h 00 min",
        cookTime: "2h 00 min",
        servings: 4,
        calories: 780,
        image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=700&q=80",
        description: "Canard entier séché à l'air, soufflé sous peau, laqué au miel de maltose et épices, servi avec crêpes fines de blé.",
        ingredients: ["1 Canard entier prêt à cuire", "3 c.s Miel de maltose", "2 c.s Vinaigre de riz rouge", "12 Crêpes mandarines fines", "Bâtonnets de concombre et ciboule", "Sauce Tianmianjiang"],
        steps: ["Ébouillanter la peau du canard pour resserrer les pores.", "Laquer généreusement au pinceau avec le sirop de maltose tiède.", "Suspendre le canard 24 heures dans un endroit frais et aéré pour déshydrater la peau.", "Rôtir au four suspendu jusqu'à ce que la peau devienne translucide et craquante.", "Découper la peau croustillante en lamelles devant les convives, rouler dans les crêpes."]
    },
    {
        id: "e2",
        name: "Bœuf Bourguignon Tradition",
        origin: "France",
        rarity: "epic",
        difficulty: 3,
        time: "3h 30 min",
        prepTime: "30 min",
        cookTime: "3h 00 min",
        servings: 6,
        calories: 720,
        image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=700&q=80",
        description: "Paleron de bœuf mariné 24h au Pinot Noir de Bourgogne, mijoté en cocotte en fonte avec lardons fumés et champignons de Paris.",
        ingredients: ["1.2kg Paleron de bœuf", "1 Bouteille Pinot Noir de Bourgogne", "200g Lardons fumés fermiers", "250g Champignons de Paris", "2 Carottes", "Bouquet garni frais"],
        steps: ["Mariner la viande 24 heures dans le vin rouge avec carottes et bouquet garni.", "Égoutter et sécher la viande, la saisir vivement au beurre dans la cocotte.", "Singer avec 2 cuillères de farine et torréfier 2 minutes.", "Mouiller avec la marinade filtrée et le fond de veau, couvrir hermétiquement.", "Mijoter au four doux à 140°C pendant 3 heures. Ajouter la garniture forestière sautée."]
    },
    {
        id: "e3",
        name: "Homard Bleu Grillé au Beurre d'Estragon",
        origin: "France",
        rarity: "epic",
        difficulty: 3,
        time: "40 min",
        prepTime: "25 min",
        cookTime: "15 min",
        servings: 2,
        calories: 540,
        image: "https://images.unsplash.com/photo-1559737558-245cb382c695?auto=format&fit=crop&w=700&q=80",
        description: "Homard bleu de nos côtes fendu vivant en deux, lustré au beurre clarifié d'estragon frais et flambé au Cognac Fine Champagne.",
        ingredients: ["2 Homards bleus vivants (600g chacun)", "120g Beurre pommade", "1 Botte Estragon frais haché", "5cl Cognac AOC", "1 Citron jaune bio"],
        steps: ["Fendre les homards en deux par la tête d'un geste net au couteau de chef.", "Retirer la poche de sable, concasser délicatement les pinces.", "Préparer un beurre manié avec l'estragon, fleur de sel et zeste de citron.", "Badigeonner la chair généreusement et griller côté carapace puis côté chair 6 minutes.", "Arroser de Cognac et flamber immédiatement devant le convive."]
    },
    {
        id: "e4",
        name: "Black Cod Mariné au Miso Saikyo",
        origin: "Japon",
        rarity: "epic",
        difficulty: 3,
        time: "30 min",
        prepTime: "10 min",
        cookTime: "20 min",
        servings: 2,
        calories: 460,
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80",
        description: "Morue charbonnière sauvage d'Alaska marinée 72 heures dans le miso blanc de Kyoto, saké et mirin, caramélisée au chalumeau.",
        ingredients: ["2 Pavés de Black Cod sauvage (200g)", "200g Pâte Miso blanc doux Saikyo", "5cl Saké de dégustation", "5cl Mirin authentique", "3 c.s Sucre de canne"],
        steps: ["Porter le saké et le mirin à ébullition, incorporer le miso blanc et le sucre.", "Laisser refroidir complètement la marinade.", "Enrober les pavés de poisson et laisser mariner 72 heures au frais.", "Essuyer délicatement l'excédent de marinade sur le poisson.", "Cuire sous le gril du four à 200°C pendant 12 minutes jusqu'à belle caramélisation dorée."]
    },
    {
        id: "e5",
        name: "Côte de Bœuf Tomahawk Maturée 45 Jours",
        origin: "États-Unis",
        rarity: "epic",
        difficulty: 3,
        time: "55 min",
        prepTime: "15 min",
        cookTime: "40 min",
        servings: 3,
        calories: 890,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
        description: "Pièce d'exception Black Angus persillée avec os long, saisie au barbecue kamado et arrosée de beurre au romarin et ail fumé.",
        ingredients: ["1 Tomahawk steak Black Angus (1.2kg)", "60g Beurre demi-sel", "3 Branches Romarin frais", "1 Tête Ail fumé coupée en deux", "Fleur de sel de Guérande"],
        steps: ["Tempérer la viande 2 heures avant cuisson hors du réfrigérateur.", "Saisir à chaleur directe 4 minutes par côté sur des braises ardentes.", "Transférer en zone de cuisson indirecte à 120°C jusqu'à température à cœur de 50°C.", "Arroser copieusement de beurre moussant parfumé à l'ail et au romarin.", "Laisser reposer 15 minutes sous papier d'aluminium avant tranchage."]
    },
    {
        id: "e6",
        name: "Ris de Veau Croustillants aux Morilles",
        origin: "France",
        rarity: "epic",
        difficulty: 3,
        time: "1h 10 min",
        prepTime: "35 min",
        cookTime: "35 min",
        servings: 2,
        calories: 640,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
        description: "Noix de ris de veau de lait dégorgées, blanchies, pressées puis dorées au sautoir avec morilles fraîches crémées au vin jaune du Jura.",
        ingredients: ["500g Noix de ris de veau fraîches", "150g Morilles fraîches ou réhydratées", "10cl Vin Jaune du Jura AOC", "20cl Crème double d'Isigny", "50g Beurre noisette"],
        steps: ["Dégorger les ris de veau à l'eau glacée puis les blanchir 5 minutes.", "Éplucher délicatement la membrane extérieure et mettre sous presse avec un poids 2h.", "Poêler au beurre mousseux jusqu'à ce que les ris soient dorés et croustillants.", "Sauter les morilles séparément, déglacer au Vin Jaune et crémer.", "Réunir les ris de veau et la sauce aux morilles dans l'assiette chaude."]
    },

    // --- LÉGENDAIRE (3) ---
    {
        id: "l1",
        name: "Bœuf Wellington Royal",
        origin: "Royaume-Uni",
        rarity: "legendary",
        difficulty: 3,
        time: "2h 00 min",
        prepTime: "1h 00 min",
        cookTime: "1h 00 min",
        servings: 6,
        calories: 820,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
        description: "Cœur de filet de bœuf saisi, duxelles de champignons de Paris à la truffe, jambon de Parme et feuilletage pur beurre doré à l'or fin.",
        ingredients: ["800g Cœur de filet de bœuf", "500g Champignons de Paris & cèpes", "8 Tranches Jambon de Parme", "1 Pâte feuilletée inversée maison", "30g Pâte de truffe noire", "Moutarde anglaise forte"],
        steps: ["Saisir le filet de bœuf 60 secondes par face sur poêle fumante, badigeonner de moutarde.", "Mixer les champignons et les dessécher complètement à la poêle avec la truffe.", "Étaler du film alimentaire, disposer le jambon de Parme, la duxelles et enrouler le filet bien serré.", "Enrober de pâte feuilletée, chiqueter les bords et dorer au jaune d'œuf avec motifs au couteau.", "Cuire à 200°C jusqu'à 48°C à cœur (environ 28 min). Reposer 15 min avant découpe."]
    },
    {
        id: "l2",
        name: "Lièvre à la Royale Façon Sénateur Couteaux",
        origin: "France",
        rarity: "legendary",
        difficulty: 3,
        time: "6h 00 min",
        prepTime: "1h 30 min",
        cookTime: "4h 30 min",
        servings: 6,
        calories: 950,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
        description: "Monument de la grande cuisine française : lièvre de chasse désossé, farci de foie gras et truffes noires du Périgord, sauce liée au sang.",
        ingredients: ["1 Lièvre entier sauvage avec son sang", "250g Foie gras de canard cru", "50g Truffes noires Melanosporum", "1 Bouteille Pomerol ou Côte-Rôtie", "30 Gousses d'ail confites", "Fond de gibier corsé"],
        steps: ["Désosser le lièvre entièrement sans déchirer la peau externe.", "Garnir la chair avec les lobes de foie gras et de généreux bâtonnets de truffe fraîche.", "Rouloter en ballotine hermétique ficelée.", "Cuire à feu très doux dans une braisière avec le vin rouge et les échalotes pendant 4 heures.", "Lier la réduction onctueuse avec le sang réservé et le foie mixé hors du feu sans bouillir."]
    },
    {
        id: "l3",
        name: "Sole Soufflée aux Perles de Caviar Osciètre",
        origin: "France",
        rarity: "legendary",
        difficulty: 3,
        time: "1h 15 min",
        prepTime: "45 min",
        cookTime: "30 min",
        servings: 2,
        calories: 590,
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80",
        description: "Filets de grosse sole de ligne farcis d'une mousseline de langoustines aérienne, sauce champagne brut et caviar impérial.",
        ingredients: ["2 Grosses soles de ligne levées", "200g Mousseline de langoustines fraîches", "50g Caviar Osciètre impérial", "20cl Champagne Blanc de Blancs", "15cl Crème d'Isigny réduite", "Fumet de sole réduit"],
        steps: ["Farcir les filets de sole de mousseline de langoustines parfumée aux herbes.", "Pocher doucement les poissons dans le fumet de poisson et le champagne.", "Retirer les soles délicatement et faire réduire le jus de cuisson de trois quarts.", "Monter la sauce à la crème fraîche et au beurre doux.", "Dresser la sole, napper de sauce au champagne et couronner de caviar osciètre bien frais."]
    },

    // --- MYTHIQUE (1) ---
    {
        id: "m1",
        name: "Symphonie Wagyu A5 à la Truffe Blanche d'Alba",
        origin: "Japon",
        rarity: "mythic",
        difficulty: 3,
        time: "1h 00 min",
        prepTime: "30 min",
        cookTime: "30 min",
        servings: 2,
        calories: 990,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
        description: "Bœuf de Miyazaki A5 marbrure BMS 12 saisi sur galet volcanique de lave du Mont Fuji, râpée de Truffe Blanche d'Alba et feuilles d'or pur 24 carats.",
        ingredients: ["300g Bœuf Wagyu de Miyazaki A5 certifié", "30g Truffe blanche d'Alba fraîche", "Feuilles d'or pur alimentaire 24 carats", "Fleur de sel fossile du Japon", "Sauce ponzu vieillie 10 ans au bois de cèdre"],
        steps: ["Découper la pièce de Wagyu A5 tempérée en rectangles parfaits de 2 cm.", "Chauffer une pierre volcanique au four à 300°C.", "Saisir chaque tranche 15 secondes par face sans matière grasse (le gras persillé suffit).", "Dresser aussitôt sur porcelaine noire impériale, déposer les feuilles d'or.", "Râper la truffe blanche fraîche d'Alba en abondance directement à la table des convives."]
    }
];

// Liste des pays disponibles pour la Bannière Pays
const COUNTRIES_LIST = ["France", "Italie", "Japon", "Mexique", "Espagne", "États-Unis", "Chine", "Corée du Sud", "Pérou", "Maroc", "Inde", "Grèce", "Royaume-Uni"];

// ==========================================
// 2. CONFIGURATION DES BANNIÈRES & TAUX
// ==========================================
const BANNER_CONFIGS = {
    mondiale: {
        id: "mondiale",
        name: "Bannière Mondiale",
        subtitle: "L'ensemble des cuisines d'exception du monde entier.",
        rates: {
            common: 0.65,
            rare: 0.25,
            epic: 0.08,
            legendary: 0.017,
            mythic: 0.003
        }
    },
    pays: {
        id: "pays",
        name: "Bannière Terroir & Pays",
        subtitle: "Tirages exclusivement issus de votre pays de spécialité choisi.",
        rates: {
            common: 0.65,
            rare: 0.25,
            epic: 0.08,
            legendary: 0.017,
            mythic: 0.003
        }
    },
    guilde: {
        id: "guilde",
        name: "Bannière Sanctuaire de Guilde",
        subtitle: "Taux légendaires et mythiques décuplés pour l'élite des clans.",
        rates: {
            common: 0.45,
            rare: 0.35,
            epic: 0.14,
            legendary: 0.05,  // Taux boosté 5%
            mythic: 0.01     // Taux boosté 1%
        }
    }
};

// ==========================================
// 3. QUÊTES PAR DÉFAUT
// ==========================================
const DEFAULT_QUESTS = [
    { id: "q1", title: "Premier Coup de Fourchette", desc: "Ouvrir votre tout premier pack de cartes de cuisine.", target: 1, type: "pulls", rewardToques: 5, rewardPacks: 1 },
    { id: "q2", title: "Chef Émergent", desc: "Ouvrir un total de 5 packs culinaires.", target: 5, type: "pulls", rewardToques: 15, rewardPacks: 2 },
    { id: "q3", title: "Maître du Piano", desc: "Cuisiner avec succès 3 recettes gastronomiques.", target: 3, type: "cook", rewardToques: 25, rewardPacks: 2 },
    { id: "q4", title: "Collectionneur Étoilé", desc: "Posséder au moins 5 recettes différentes dans votre livre.", target: 5, type: "collection", rewardToques: 30, rewardPacks: 3 },
    { id: "q5", title: "L'Appel de la Légende", desc: "Obtenir une recette de rang Légendaire ou Mythique.", target: 1, type: "legendary", rewardToques: 50, rewardPacks: 5 },
    { id: "q6", title: "Grand Négociateur", desc: "Compléter un échange de recette avec un autre joueur.", target: 1, type: "trade", rewardToques: 20, rewardPacks: 2 },
    { id: "q7", title: "Esprit de Corps", desc: "Rejoindre ou fonder une Guilde gastronomique.", target: 1, type: "guild", rewardToques: 40, rewardPacks: 3 }
];

// ==========================================
// 4. STORAGE KEYS & ÉTAT MULTI-COMPTES
// ==========================================
const STORAGE_KEYS = {
    ACCOUNTS: "gk_accounts_v2",
    ACTIVE_USER: "gk_session_active_v2",
    LEGACY: "gk_chef_v9",
    GUILDS: "gk_guilds_v1",
    TRADES: "gk_trades_v1"
};

let currentUser = null;
let currentBannerKey = "mondiale";

// Initialisation globale
(function initGameEngine() {
    verifyAuthentication();
    initAudioEngine();
    setupEnergyRefillTimer();
})();

// ==========================================
// 5. GESTION DE SESSION & SÉCURITÉ
// ==========================================
function verifyAuthentication() {
    const isLoginPage = window.location.pathname.endsWith("login.html");
    const activeUsername = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
    const accounts = getStoredAccounts();

    if (!activeUsername || !accounts[activeUsername]) {
        if (!isLoginPage) {
            window.location.replace("login.html");
        }
        return;
    }

    currentUser = accounts[activeUsername];
    migrateUserInventorySchema(currentUser);

    if (isLoginPage) {
        window.location.replace("index.html");
    } else {
        syncSidebarMiniProfile();
    }
}

function getStoredAccounts() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.ACCOUNTS)) || {};
    } catch (e) {
        return {};
    }
}

function saveActiveUser() {
    if (!currentUser || !currentUser.username) return;
    const accounts = getStoredAccounts();
    accounts[currentUser.username] = currentUser;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
    syncSidebarMiniProfile();
}

/**
 * Migration d'inventaire : conversion des anciennes listes unlockedCards
 * vers le dictionnaire d'exemplaires inventory: { cardId: count }
 */
function migrateUserInventorySchema(user) {
    if (!user.inventory) {
        user.inventory = {};
    }
    if (Array.isArray(user.unlockedCards)) {
        user.unlockedCards.forEach(cid => {
            if (!user.inventory[cid] || user.inventory[cid] < 1) {
                user.inventory[cid] = 1;
            }
        });
    }
    // Maintient un unlockedCards synchronisé pour compatibilité
    user.unlockedCards = Object.keys(user.inventory).filter(id => user.inventory[id] > 0);

    // Initialisation des champs Guilde & Bannière Pays
    if (!user.chosenCountry) user.chosenCountry = "France";
    if (!user.countryBannerLockedUntil) user.countryBannerLockedUntil = 0;
    if (user.guildId === undefined) user.guildId = null;
    if (!user.tradesDoneCount) user.tradesDoneCount = 0;
    if (!user.totalPullsCount) user.totalPullsCount = 0;

    saveActiveUser();
}

// Obtenir la quantité possédée d'une carte
function getCardQuantity(cardId) {
    if (!currentUser || !currentUser.inventory) return 0;
    return currentUser.inventory[cardId] || 0;
}

// Obtenir le nombre de cartes distinctes possédées
function getOwnedDistinctCount() {
    if (!currentUser || !currentUser.inventory) return 0;
    return Object.keys(currentUser.inventory).filter(id => currentUser.inventory[id] > 0).length;
}

// ==========================================
// 6. GESTION DE L'ÉNERGIE (BOOSTERS)
// ==========================================
function setupEnergyRefillTimer() {
    refillEnergyTick();
    setInterval(refillEnergyTick, 10000); // Vérification périodique
}

function refillEnergyTick() {
    if (!currentUser) return;
    const now = Date.now();
    const tenMinutes = 10 * 60 * 1000;
    const maxPacks = 10;

    if (currentUser.packsAvailable < maxPacks) {
        const timePassed = now - (currentUser.lastRefillTime || now);
        if (timePassed >= tenMinutes) {
            const packsToAdd = Math.floor(timePassed / tenMinutes);
            currentUser.packsAvailable = Math.min(maxPacks, currentUser.packsAvailable + packsToAdd);
            currentUser.lastRefillTime = now - (timePassed % tenMinutes);
            saveActiveUser();
        }
    } else {
        currentUser.lastRefillTime = now;
    }
}

// ==========================================
// 7. GESTION DE LA GUILDE & ARBRE D'AMÉLIORATION
// ==========================================
function getStoredGuilds() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.GUILDS)) || {};
    } catch (e) {
        return {};
    }
}

function saveGuilds(guilds) {
    localStorage.setItem(STORAGE_KEYS.GUILDS, JSON.stringify(guilds));
}

function getUserGuild() {
    if (!currentUser || !currentUser.guildId) return null;
    const guilds = getStoredGuilds();
    return guilds[currentUser.guildId] || null;
}

/**
 * Créer un clan
 */
function createGuild(name, tag, description) {
    if (!currentUser) return { success: false, msg: "Non connecté" };
    if (currentUser.guildId) return { success: false, msg: "Vous appartenez déjà à une guilde !" };
    if (!name || name.trim().length < 3) return { success: false, msg: "Nom de guilde invalide (3 caractères min)." };
    if (!tag || tag.trim().length < 2 || tag.trim().length > 5) return { success: false, msg: "Le TAG doit faire 2 à 5 caractères." };

    const cost = 50; // 50 Toques pour fonder un clan
    if (currentUser.toques < cost) return { success: false, msg: `Il vous faut ${cost} Toques pour fonder une guilde !` };

    currentUser.toques -= cost;

    const guildId = "guild_" + Date.now();
    const newGuild = {
        id: guildId,
        name: name.trim(),
        tag: tag.trim().toUpperCase(),
        description: description ? description.trim() : "Guilde gastronomique d'élite.",
        leader: currentUser.username,
        createdAt: Date.now(),
        bankToques: 0,
        members: [
            {
                username: currentUser.username,
                role: "Maître de Guilde",
                donatedToques: 0,
                joinedAt: Date.now()
            }
        ],
        tree: {
            capacityLevel: 1,      // Nv. 1 = 5 membres, Nv. 2 = 10, Nv. 3 = 20, Nv. 4 = 50
            tradeLimitLevel: 1,    // Nv. 1 = 2/jour, Nv. 2 = 5/jour, Nv. 3 = illimité
            bannerUnlocked: false, // Débloque la Bannière de Guilde
            dropRateBonusLevel: 0  // Boost de chance général
        }
    };

    const guilds = getStoredGuilds();
    guilds[guildId] = newGuild;
    saveGuilds(guilds);

    currentUser.guildId = guildId;
    saveActiveUser();
    triggerQuestProgress("guild", 1);

    return { success: true, guild: newGuild };
}

/**
 * Rejoindre un clan
 */
function joinGuild(guildId) {
    if (!currentUser) return { success: false, msg: "Non connecté" };
    if (currentUser.guildId) return { success: false, msg: "Vous appartenez déjà à une guilde !" };

    const guilds = getStoredGuilds();
    const guild = guilds[guildId];
    if (!guild) return { success: false, msg: "Guilde introuvable." };

    const maxMembers = guild.tree.capacityLevel === 1 ? 5 : (guild.tree.capacityLevel === 2 ? 10 : (guild.tree.capacityLevel === 3 ? 20 : 50));
    if (guild.members.length >= maxMembers) {
        return { success: false, msg: "Cette guilde est complète ! Améliorez l'Arbre de Guilde pour l'agrandir." };
    }

    guild.members.push({
        username: currentUser.username,
        role: "Membre",
        donatedToques: 0,
        joinedAt: Date.now()
    });

    saveGuilds(guilds);
    currentUser.guildId = guildId;
    saveActiveUser();
    triggerQuestProgress("guild", 1);

    return { success: true, guild };
}

/**
 * Quitter un clan
 */
function leaveGuild() {
    if (!currentUser || !currentUser.guildId) return { success: false, msg: "Vous n'avez pas de guilde." };

    const guilds = getStoredGuilds();
    const guild = guilds[currentUser.guildId];

    if (guild) {
        guild.members = guild.members.filter(m => m.username !== currentUser.username);
        // Si le leader part, attribuer au suivant ou dissoudre
        if (guild.leader === currentUser.username) {
            if (guild.members.length > 0) {
                guild.leader = guild.members[0].username;
                guild.members[0].role = "Maître de Guilde";
            } else {
                delete guilds[guild.id];
            }
        }
        saveGuilds(guilds);
    }

    currentUser.guildId = null;
    saveActiveUser();
    return { success: true };
}

/**
 * Faire un don au coffre de guilde
 */
function donateToGuild(amount) {
    amount = parseInt(amount, 10);
    if (!amount || amount <= 0) return { success: false, msg: "Montant invalide." };
    if (!currentUser || !currentUser.guildId) return { success: false, msg: "Aucune guilde active." };
    if (currentUser.toques < amount) return { success: false, msg: "Toques d'Or insuffisantes !" };

    const guilds = getStoredGuilds();
    const guild = guilds[currentUser.guildId];
    if (!guild) return { success: false, msg: "Guilde introuvable." };

    currentUser.toques -= amount;
    guild.bankToques = (guild.bankToques || 0) + amount;

    const member = guild.members.find(m => m.username === currentUser.username);
    if (member) {
        member.donatedToques = (member.donatedToques || 0) + amount;
    }

    saveGuilds(guilds);
    saveActiveUser();
    return { success: true, bankToques: guild.bankToques };
}

/**
 * Améliorer une compétence de l'Arbre de Guilde (Upgrade Tree)
 */
function upgradeGuildSkill(skillKey) {
    const guild = getUserGuild();
    if (!guild) return { success: false, msg: "Vous n'êtes pas dans une guilde !" };

    // Coûts de l'arbre
    const SKILL_COSTS = {
        capacityLevel: [0, 80, 200, 500],       // Prix pour passer aux paliers 2, 3, 4
        tradeLimitLevel: [0, 60, 150],           // Paliers 2, 3
        bannerUnlocked: 120,                     // Débloque la Bannière Spéciale
        dropRateBonusLevel: [0, 100, 250, 600]   // Boosts de chance
    };

    const guilds = getStoredGuilds();
    const targetGuild = guilds[guild.id];

    if (skillKey === "bannerUnlocked") {
        if (targetGuild.tree.bannerUnlocked) return { success: false, msg: "Bannière déjà débloquée !" };
        const cost = SKILL_COSTS.bannerUnlocked;
        if (targetGuild.bankToques < cost) return { success: false, msg: `Fonds insuffisants ! Il faut ${cost} Toques dans le coffre du clan.` };

        targetGuild.bankToques -= cost;
        targetGuild.tree.bannerUnlocked = true;
    } else if (skillKey === "capacityLevel") {
        const cur = targetGuild.tree.capacityLevel;
        if (cur >= 4) return { success: false, msg: "Niveau de capacité maximal atteint !" };
        const cost = SKILL_COSTS.capacityLevel[cur];
        if (targetGuild.bankToques < cost) return { success: false, msg: `Fonds insuffisants (${cost} Toques nécessaires).` };

        targetGuild.bankToques -= cost;
        targetGuild.tree.capacityLevel += 1;
    } else if (skillKey === "tradeLimitLevel") {
        const cur = targetGuild.tree.tradeLimitLevel;
        if (cur >= 3) return { success: false, msg: "Limite d'échanges maximale atteinte !" };
        const cost = SKILL_COSTS.tradeLimitLevel[cur];
        if (targetGuild.bankToques < cost) return { success: false, msg: `Fonds insuffisants (${cost} Toques nécessaires).` };

        targetGuild.bankToques -= cost;
        targetGuild.tree.tradeLimitLevel += 1;
    } else if (skillKey === "dropRateBonusLevel") {
        const cur = targetGuild.tree.dropRateBonusLevel;
        if (cur >= 3) return { success: false, msg: "Bonus de chance maximal !" };
        const cost = SKILL_COSTS.dropRateBonusLevel[cur + 1];
        if (targetGuild.bankToques < cost) return { success: false, msg: `Fonds insuffisants (${cost} Toques nécessaires).` };

        targetGuild.bankToques -= cost;
        targetGuild.tree.dropRateBonusLevel += 1;
    } else {
        return { success: false, msg: "Compétence inconnue." };
    }

    saveGuilds(guilds);
    return { success: true, guild: targetGuild };
}

// ==========================================
// 8. BOURSE D'ÉCHANGES (TRADE MARKETPLACE)
// ==========================================
function getStoredTrades() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.TRADES)) || [];
    } catch (e) {
        return [];
    }
}

function saveTrades(trades) {
    localStorage.setItem(STORAGE_KEYS.TRADES, JSON.stringify(trades));
}

/**
 * Publier une offre d'échange
 * Règle : Dès qu'on possède la recette à x1, on peut l'échanger !
 */
function createTradeOffer(offeredCardId, requestedCardId, guildOnly = false) {
    if (!currentUser) return { success: false, msg: "Non connecté." };
    if (getCardQuantity(offeredCardId) < 1) {
        return { success: false, msg: "Vous devez posséder au moins 1 exemplaire (x1) pour l'échanger !" };
    }
    if (offeredCardId === requestedCardId) {
        return { success: false, msg: "Vous ne pouvez pas échanger une recette contre elle-même !" };
    }
    if (guildOnly && !currentUser.guildId) {
        return { success: false, msg: "Vous devez être dans une guilde pour publier une offre réservée au clan." };
    }

    // Déduction d'un exemplaire pour mise en bourse
    currentUser.inventory[offeredCardId] -= 1;
    if (currentUser.inventory[offeredCardId] <= 0) {
        delete currentUser.inventory[offeredCardId];
    }
    currentUser.unlockedCards = Object.keys(currentUser.inventory);
    saveActiveUser();

    const trade = {
        id: "tr_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        creatorUser: currentUser.username,
        creatorGuildId: currentUser.guildId,
        offeredCardId,
        requestedCardId, // Peut être 'any' ou un cardId précis
        guildOnly: !!guildOnly,
        status: "open",
        createdAt: Date.now()
    };

    const trades = getStoredTrades();
    trades.unshift(trade);
    saveTrades(trades);

    return { success: true, trade };
}

/**
 * Annuler une offre et récupérer sa carte
 */
function cancelTradeOffer(tradeId) {
    const trades = getStoredTrades();
    const trade = trades.find(t => t.id === tradeId && t.status === "open");

    if (!trade) return { success: false, msg: "Offre introuvable ou déjà terminée." };
    if (trade.creatorUser !== currentUser.username) return { success: false, msg: "Cette offre ne vous appartient pas." };

    trade.status = "cancelled";
    saveTrades(trades);

    // Restitution de la carte au joueur
    currentUser.inventory[trade.offeredCardId] = (currentUser.inventory[trade.offeredCardId] || 0) + 1;
    currentUser.unlockedCards = Object.keys(currentUser.inventory);
    saveActiveUser();

    return { success: true };
}

/**
 * Conclure / Accepter une offre de troc
 */
function acceptTradeOffer(tradeId) {
    if (!currentUser) return { success: false, msg: "Non connecté." };
    const trades = getStoredTrades();
    const trade = trades.find(t => t.id === tradeId && t.status === "open");

    if (!trade) return { success: false, msg: "Offre indisponible." };
    if (trade.creatorUser === currentUser.username) return { success: false, msg: "Vous ne pouvez pas accepter votre propre offre !" };
    if (trade.guildOnly && trade.creatorGuildId !== currentUser.guildId) {
        return { success: false, msg: "Cette offre est exclusivement réservée aux membres de la guilde du vendeur !" };
    }

    // Vérifier si le joueur possède la carte demandée
    if (trade.requestedCardId !== "any" && getCardQuantity(trade.requestedCardId) < 1) {
        return { success: false, msg: "Vous ne possédez pas la recette demandée (x1 minimum requis) !" };
    }

    const accounts = getStoredAccounts();
    const creatorUserObj = accounts[trade.creatorUser];

    // Transaction pour l'acheteur (currentUser)
    if (trade.requestedCardId !== "any") {
        currentUser.inventory[trade.requestedCardId] -= 1;
        if (currentUser.inventory[trade.requestedCardId] <= 0) {
            delete currentUser.inventory[trade.requestedCardId];
        }
    }
    currentUser.inventory[trade.offeredCardId] = (currentUser.inventory[trade.offeredCardId] || 0) + 1;
    currentUser.unlockedCards = Object.keys(currentUser.inventory);

    // Transaction pour le vendeur (creatorUserObj)
    if (creatorUserObj) {
        if (!creatorUserObj.inventory) creatorUserObj.inventory = {};
        if (trade.requestedCardId !== "any") {
            creatorUserObj.inventory[trade.requestedCardId] = (creatorUserObj.inventory[trade.requestedCardId] || 0) + 1;
            creatorUserObj.unlockedCards = Object.keys(creatorUserObj.inventory);
        }
        creatorUserObj.tradesDoneCount = (creatorUserObj.tradesDoneCount || 0) + 1;
        accounts[trade.creatorUser] = creatorUserObj;
    }

    currentUser.tradesDoneCount = (currentUser.tradesDoneCount || 0) + 1;
    trade.status = "completed";
    trade.completedWith = currentUser.username;
    trade.completedAt = Date.now();

    saveTrades(trades);
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
    saveActiveUser();

    triggerQuestProgress("trade", 1);
    playSfx("fanfare");

    return { success: true };
}

// ==========================================
// 9. BANNIÈRE PAYS : SÉLECTION & VERROU 7 JOURS
// ==========================================
function selectCountryForBanner(newCountry) {
    if (!currentUser) return { success: false, msg: "Non connecté." };
    if (!COUNTRIES_LIST.includes(newCountry)) return { success: false, msg: "Pays non disponible." };

    const now = Date.now();
    const lockDuration = 7 * 24 * 60 * 60 * 1000; // 7 jours en ms

    if (currentUser.countryBannerLockedUntil && now < currentUser.countryBannerLockedUntil) {
        const remainingHours = Math.ceil((currentUser.countryBannerLockedUntil - now) / (1000 * 60 * 60));
        return {
            success: false,
            msg: `Vous avez déjà changé de pays récemment ! Prochain changement possible dans ${remainingHours}h.`
        };
    }

    currentUser.chosenCountry = newCountry;
    currentUser.countryBannerLockedUntil = now + lockDuration;
    saveActiveUser();

    return {
        success: true,
        country: newCountry,
        nextChangeDate: new Date(currentUser.countryBannerLockedUntil).toLocaleDateString()
    };
}

// ==========================================
// 10. MOTEUR GACHA & 3 BANNIÈRES
// ==========================================
function switchBanner(bannerKey) {
    if (!BANNER_CONFIGS[bannerKey]) return false;
    currentBannerKey = bannerKey;
    return true;
}

/**
 * Calcul du tirage aléatoire selon la bannière active
 */
function rollOneCard(bannerKey = "mondiale") {
    let pool = [...RECIPES_DB];

    // Filtrage pour la Bannière Pays
    if (bannerKey === "pays") {
        const selected = currentUser.chosenCountry || "France";
        pool = RECIPES_DB.filter(r => r.origin.toLowerCase() === selected.toLowerCase());
        // Filet de sécurité au cas où un pays n'aurait pas assez de recettes
        if (pool.length === 0) pool = [...RECIPES_DB];
    }

    // Gestion Pity Paliers
    currentUser.legendaryPity = (currentUser.legendaryPity || 0) + 1;
    currentUser.mythicPity = (currentUser.mythicPity || 0) + 1;

    let targetRarity = null;
    if (currentUser.mythicPity >= 120) {
        targetRarity = "mythic";
    } else if (currentUser.legendaryPity >= 40) {
        targetRarity = "legendary";
    } else {
        const cfg = BANNER_CONFIGS[bannerKey] || BANNER_CONFIGS.mondiale;
        const rand = Math.random();
        let cumulative = 0;

        if (rand < (cumulative += cfg.rates.mythic)) {
            targetRarity = "mythic";
        } else if (rand < (cumulative += cfg.rates.legendary)) {
            targetRarity = "legendary";
        } else if (rand < (cumulative += cfg.rates.epic)) {
            targetRarity = "epic";
        } else if (rand < (cumulative += cfg.rates.rare)) {
            targetRarity = "rare";
        } else {
            targetRarity = "common";
        }
    }

    // Filtrer la réserve par la rareté sélectionnée
    let availableInPool = pool.filter(c => c.rarity === targetRarity);
    if (availableInPool.length === 0) {
        // Si le pays n'a pas cette rareté spécifique, chercher dans toute la DB
        availableInPool = RECIPES_DB.filter(c => c.rarity === targetRarity);
    }

    const pickedCard = availableInPool[Math.floor(Math.random() * availableInPool.length)];

    // Réinitialisation Pity selon le palier obtenu
    if (pickedCard.rarity === "mythic") {
        currentUser.mythicPity = 0;
        triggerQuestProgress("legendary", 1);
    } else if (pickedCard.rarity === "legendary") {
        currentUser.legendaryPity = 0;
        triggerQuestProgress("legendary", 1);
    }

    // Sauvegarde dans l'inventaire avec incrément du nombre de doublons
    currentUser.inventory[pickedCard.id] = (currentUser.inventory[pickedCard.id] || 0) + 1;
    currentUser.unlockedCards = Object.keys(currentUser.inventory);
    currentUser.toques = (currentUser.toques || 0) + 1; // 1 Toque gagnée par carte tirée

    return pickedCard;
}

/**
 * Tirer un pack complet (5 cartes)
 */
function pullBoosterPack(bannerKey = "mondiale") {
    if (!currentUser) return { success: false, msg: "Non connecté" };
    if (currentUser.packsAvailable <= 0) {
        return { success: false, msg: "Votre réserve d'énergie est vide ! Attendez la recharge." };
    }

    // Vérification d'accès à la bannière de Guilde
    if (bannerKey === "guilde") {
        const guild = getUserGuild();
        if (!guild) {
            return { success: false, msg: "Bannière verrouillée ! Vous devez faire partie d'une guilde." };
        }
        if (!guild.tree.bannerUnlocked) {
            return { success: false, msg: "Bannière verrouillée ! Votre guilde doit débloquer cette amélioration dans l'Arbre de Clan." };
        }
    }

    currentUser.packsAvailable -= 1;
    currentUser.totalPullsCount = (currentUser.totalPullsCount || 0) + 1;

    const cardsObtained = [];
    for (let i = 0; i < 5; i++) {
        cardsObtained.push(rollOneCard(bannerKey));
    }

    saveActiveUser();
    triggerQuestProgress("pulls", 1);
    triggerQuestProgress("collection", getOwnedDistinctCount());

    return { success: true, cards: cardsObtained };
}

// ==========================================
// 11. GESTION DES QUÊTES
// ==========================================
function getQuests() {
    if (!currentUser) return DEFAULT_QUESTS;
    if (!currentUser.completedQuests) currentUser.completedQuests = [];
    return DEFAULT_QUESTS;
}

function triggerQuestProgress(type, amount) {
    if (!currentUser) return;
    const quests = getQuests();
    let updated = false;

    quests.forEach(q => {
        if (q.type === type && !currentUser.completedQuests.includes(q.id)) {
            // Auto-complétion vérifiée par les compteurs du joueur
            let currentVal = 0;
            if (type === "pulls") currentVal = currentUser.totalPullsCount || 0;
            if (type === "cook") currentVal = currentUser.cookedCount || 0;
            if (type === "collection") currentVal = getOwnedDistinctCount();
            if (type === "trade") currentVal = currentUser.tradesDoneCount || 0;
            if (type === "guild") currentVal = currentUser.guildId ? 1 : 0;
            if (type === "legendary") currentVal = amount;

            if (currentVal >= q.target) {
                // Quête éligible à la réclamation
                updated = true;
            }
        }
    });

    if (updated) {
        syncSidebarMiniProfile();
    }
}

function claimQuestReward(questId) {
    if (!currentUser) return { success: false, msg: "Non connecté" };
    if (!currentUser.completedQuests) currentUser.completedQuests = [];
    if (currentUser.completedQuests.includes(questId)) {
        return { success: false, msg: "Récompense déjà récupérée !" };
    }

    const quest = DEFAULT_QUESTS.find(q => q.id === questId);
    if (!quest) return { success: false, msg: "Quête inconnue." };

    currentUser.completedQuests.push(questId);
    currentUser.toques = (currentUser.toques || 0) + (quest.rewardToques || 0);
    currentUser.packsAvailable = Math.min(10, (currentUser.packsAvailable || 0) + (quest.rewardPacks || 0));

    saveActiveUser();
    playSfx("fanfare");

    return {
        success: true,
        toques: quest.rewardToques,
        packs: quest.rewardPacks
    };
}

// ==========================================
// 12. GESTION DE LA CUISINE
// ==========================================
function cookRecipe(recipeId) {
    if (!currentUser) return { success: false, msg: "Non connecté" };
    if (getCardQuantity(recipeId) < 1) {
        return { success: false, msg: "Vous ne possédez pas cette recette dans votre livre !" };
    }

    const recipe = RECIPES_DB.find(r => r.id === recipeId);
    if (!recipe) return { success: false, msg: "Recette introuvable." };

    const costMap = { common: 0, rare: 2, epic: 5, legendary: 10, mythic: 20 };
    const cost = costMap[recipe.rarity] || 0;

    if (currentUser.toques < cost) {
        return { success: false, msg: `Toques insuffisantes ! Il vous faut ${cost} Toques d'Or pour cuisiner ce plat.` };
    }

    currentUser.toques -= cost;
    currentUser.cookedCount = (currentUser.cookedCount || 0) + 1;
    saveActiveUser();

    triggerQuestProgress("cook", 1);
    playSfx("fanfare");

    return { success: true, recipe };
}

// ==========================================
// 13. INTERFACE UTILISATEUR & SYNCHRONISATION
// ==========================================
function syncSidebarMiniProfile() {
    const avatarEl = document.getElementById("sidebar-user-avatar");
    const nameEl = document.getElementById("sidebar-username");
    const titleEl = document.getElementById("sidebar-user-title");
    const toquesEl = document.getElementById("sidebar-toques-count");
    const packsEl = document.getElementById("sidebar-packs-count");
    const headerToques = document.getElementById("header-toques");
    const headerPacks = document.getElementById("header-packs");

    if (!currentUser) return;

    if (avatarEl) {
        if (currentUser.profileAvatar && (currentUser.profileAvatar.startsWith("http") || currentUser.profileAvatar.startsWith("data:"))) {
            avatarEl.innerHTML = `<img src="${currentUser.profileAvatar}" alt="Avatar" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
        } else {
            avatarEl.textContent = currentUser.profileAvatar || "👨‍🍳";
        }
    }

    if (nameEl) nameEl.textContent = currentUser.username || "Chef Invité";
    if (titleEl) titleEl.textContent = currentUser.profileTitle || "Commis de Cuisine";
    if (toquesEl) toquesEl.textContent = currentUser.toques || 0;
    if (packsEl) packsEl.textContent = `${currentUser.packsAvailable || 0}/10`;
    if (headerToques) headerToques.textContent = currentUser.toques || 0;
    if (headerPacks) headerPacks.textContent = `${currentUser.packsAvailable || 0}/10`;

    // Logout button handler
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
        logoutBtn.onclick = () => {
            localStorage.removeItem(STORAGE_KEYS.ACTIVE_USER);
            window.location.replace("login.html");
        };
    }
}

// Notification Toast moderne
function showToast(message, type = "info") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast-pill toast-${type}`;
    const icon = type === "success" ? "fa-circle-check" : (type === "warning" ? "fa-triangle-exclamation" : "fa-circle-info");
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-10px)";
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

// ==========================================
// 14. EFFETS SONORES (WEB AUDIO API SYNTHÉTISÉ)
// ==========================================
let audioCtx = null;
function initAudioEngine() {
    window.addEventListener("click", () => {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }, { once: true });
}

function playSfx(type) {
    if (!currentUser || currentUser.soundEnabled === false) return;
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const vol = currentUser.soundVolume !== undefined ? currentUser.soundVolume : 0.8;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === "pull") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(750, now + 0.25);
        gain.gain.setValueAtTime(vol * 0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.26);
    } else if (type === "fanfare") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554.37, now + 0.1);
        osc.frequency.setValueAtTime(659.25, now + 0.2);
        osc.frequency.setValueAtTime(880, now + 0.3);
        gain.gain.setValueAtTime(vol * 0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.55);
        osc.start(now);
        osc.stop(now + 0.56);
    }
}

// Export des fonctions d'API pour les vues HTML
window.GK = {
    RECIPES_DB,
    COUNTRIES_LIST,
    BANNER_CONFIGS,
    getCurrentUser: () => currentUser,
    getCardQuantity,
    getOwnedDistinctCount,
    pullBoosterPack,
    switchBanner,
    selectCountryForBanner,
    createGuild,
    joinGuild,
    leaveGuild,
    donateToGuild,
    upgradeGuildSkill,
    getUserGuild,
    getStoredGuilds,
    getStoredTrades,
    createTradeOffer,
    cancelTradeOffer,
    acceptTradeOffer,
    cookRecipe,
    claimQuestReward,
    showToast,
    playSfx
};
