/**
 * GEORGIUS KITCHEN - SCRIPT PRINCIPAL
 * Version: 7.1.0
 * Système de Gacha Réaliste + Cuisine Interactive + Quotas + 10 Paquets Max
 */

// ==========================================
// 1. BASE DE DONNÉES DES RECETTES
// ==========================================
const RECIPES_DB = [
    // --- MYTHIC (Rouge / Feu divin) ---
    {
        id: "m1",
        title: "Bœuf Wellington Royal & Jus Truffé",
        rarity: "MYTHIC",
        toques: 1500,
        prepTime: "2h 30m",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
        quote: "L'art ultime de la pâte feuilletée dorée et du filet pur.",
        ingredients: ["Filet de Bœuf Black Angus", "Pâte Feuilletée Pure Beurre", "Duxelles de Cèpes & Truffe Noire", "Jambon de Parme AOP", "Dorure à l'œuf bio"],
        steps: [
            { desc: "Saisir le filet à feu vif sur chaque face pendant 2 min pour emprisonner les sucs.", actionType: "sear" },
            { desc: "Hacher finement les cèpes et la truffe pour préparer une duxelles bien sèche.", actionType: "cut" },
            { desc: "Enrouler le filet refroidi dans le jambon de Parme et la duxelles serrée.", actionType: "roll" },
            { desc: "Badigeonner au jaune d'œuf et tracer des croisillons réguliers.", actionType: "paint" },
            { desc: "Enfourner à 200°C jusqu'à atteindre précisément 52°C à cœur (cuisson rosée).", actionType: "bake" }
        ]
    },
    {
        id: "m2",
        title: "Soufflé Flambé Grand Marnier & Or",
        rarity: "MYTHIC",
        toques: 1350,
        prepTime: "1h 15m",
        image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=600&q=80",
        quote: "Une colonne aérienne dressée vers le ciel, flambée minute.",
        ingredients: ["Liqueur Grand Marnier Centenaire", "Blancs d'œufs fermiers montés", "Feuilles d'Or 24 carats", "Crème Pâtissière Vanille Bourbon", "Zestes d'oranges amères"],
        steps: [
            { desc: "Chemiser les ramequins de beurre pommade avec des mouvements verticaux stricts.", actionType: "butter" },
            { desc: "Monter les blancs en neige ferme avec une pincée de sucre pour serrer.", actionType: "whisk" },
            { desc: "Incorporer délicatement les blancs à la crème parfumée sans casser les bulles d'air.", actionType: "fold" },
            { desc: "Cuire 14 min à 190°C sans jamais ouvrir la porte du four.", actionType: "bake" },
            { desc: "Flamber au Grand Marnier fumant dès la sortie et poser la feuille d'or.", actionType: "flame" }
        ]
    },

    // --- LEGENDAIRE (Or) ---
    {
        id: "l1",
        title: "Homard Bleu Rôti au Beurre Blanc Corallien",
        rarity: "LEGENDAIRE",
        toques: 850,
        prepTime: "50m",
        image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=600&q=80",
        quote: "La noblesse de la côte bretonne dans une émulsion nacrée.",
        ingredients: ["Homard Bleu Breton vivant", "Échalotes de Roscoff", "Vin Blanc Muscadet Sèvre & Maine", "Beurre doux de baratte", "Corail de homard"],
        steps: [
            { desc: "Fendre le homard en deux dans la longueur d'un geste net et précis.", actionType: "cut" },
            { desc: "Réduire les échalotes ciselées avec le vin blanc jusqu'à quasi-évaporation.", actionType: "simmer" },
            { desc: "Monter au beurre bien froid par parcelles au fouet à feu très doux.", actionType: "whisk" },
            { desc: "Rôtir les demi-homards sous le grill avec une noisette de beurre d'estragon.", actionType: "bake" }
        ]
    },
    {
        id: "l2",
        title: "Risotto Acquerello à la Truffe d'Alba",
        rarity: "LEGENDAIRE",
        toques: 780,
        prepTime: "45m",
        image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=600&q=80",
        quote: "Une onde crémeuse 'all'onda' aux éclats de diamant blanc.",
        ingredients: ["Riz Acquerello vieilli 1 an", "Truffe Blanche d'Alba", "Bouillon de Chapon clarifié", "Parmigiano Reggiano 36 mois", "Beurre d'Isigny AOP"],
        steps: [
            { desc: "Nacrer le riz dans un filet d'huile d'olive jusqu'à translucidité des grains.", actionType: "sear" },
            { desc: "Mouiller louche par louche avec le bouillon bouillant tout en remuant régulièrement.", actionType: "stir" },
            { desc: "Mantecatura vigoureuse hors du feu avec le beurre glacé et le parmesan fraîchement râpé.", actionType: "whisk" },
            { desc: "Râper la truffe blanche en lamelles translucides à la mandoline à table.", actionType: "cut" }
        ]
    },
    {
        id: "l3",
        title: "Magret de Canard Laqué au Miel de Châtaignier",
        rarity: "LEGENDAIRE",
        toques: 720,
        prepTime: "40m",
        image: "https://images.unsplash.com/photo-1514944298352-f6745143a571?auto=format&fit=crop&w=600&q=80",
        quote: "Peau caramélisée croustillante et chair fondante et épicée.",
        ingredients: ["Magret de Canard du Sud-Ouest", "Miel de châtaignier artisanal", "Étoile de badiane & Poivre de Sichuan", "Sauce Soja foncée", "Vinaigre de cidre fermier"],
        steps: [
            { desc: "Quadriller la graisse du magret sans entamer la chair.", actionType: "cut" },
            { desc: "Démarrer la cuisson côté peau à poêle froide pour faire fondre le gras.", actionType: "sear" },
            { desc: "Badigeonner de la laque miel-épices et caraméliser sous le grill.", actionType: "paint" },
            { desc: "Laisser reposer 7 minutes sous feuille d'aluminium avant de découper.", actionType: "rest" }
        ]
    },
    {
        id: "l4",
        title: "Pavé de Saumon Sauvage en Croûte d'Herbes",
        rarity: "LEGENDAIRE",
        toques: 700,
        prepTime: "35m",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80",
        quote: "Une robe émeraude croustillante sur une chair moelleuse.",
        ingredients: ["Pavé de Saumon d'Alaska", "Chapelure Panko", "Aneth, Cerfeuil & Persil plat", "Moutarde à l'ancienne", "Zeste de citron bio"],
        steps: [
            { desc: "Mixer les herbes fraîches avec le panko et une goutte d'huile pour obtenir un vert intense.", actionType: "blend" },
            { desc: "Badigeonner le dessus du pavé d'une fine couche de moutarde.", actionType: "paint" },
            { desc: "Presser fermement la panure d'herbes sur le poisson.", actionType: "press" },
            { desc: "Cuire au four à 180°C pendant 12 minutes pour un cœur nacré.", actionType: "bake" }
        ]
    },
    {
        id: "l5",
        title: "Tarte Tatin Caramélisée aux Pommes Confites",
        rarity: "LEGENDAIRE",
        toques: 680,
        prepTime: "1h 10m",
        image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=600&q=80",
        quote: "Le caramel ambré qui enrobe des pommes fondantes à cœur.",
        ingredients: ["Pommes Reinettes", "Beurre demi-sel", "Sucre blond de canne", "Pâte Brisée pur beurre", "Gousse de vanille"],
        steps: [
            { desc: "Réaliser un caramel ambré directement dans le moule en cuivre.", actionType: "caramel" },
            { desc: "Dresser les quartiers de pommes bien serrés verticalement.", actionType: "arrange" },
            { desc: "Recouvrir avec le disque de pâte et border les bords à l'intérieur.", actionType: "tuck" },
            { desc: "Cuire 40 min à 180°C puis démouler encore chaud avec assurance.", actionType: "flip" }
        ]
    },

    // --- EPIC (Violet) ---
    {
        id: "e1",
        title: "Burger Gourmand Brioché au Morbier Fondu",
        rarity: "EPIC",
        toques: 450,
        prepTime: "25m",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
        quote: "Pain brioché maison toasté, steak croustillant et coulée de morbier au lait cru.",
        ingredients: ["Buns briochés artisanaux", "Steak haché de bœuf maturé 150g", "Morbier AOP affiné", "Oignons confits au cidre", "Sauce mayonnaise fumée"],
        steps: [
            { desc: "Toaster les faces intérieures des buns au beurre clarifié.", actionType: "toast" },
            { desc: "Saisir le steak sur plancha brûlante (1 min 30 par face).", actionType: "sear" },
            { desc: "Déposer l'épaisse tranche de morbier sous une cloche pour le faire fondre.", actionType: "melt" },
            { desc: "Monter le burger avec compotée d'oignons et sauce fumée.", actionType: "stack" }
        ]
    },
    {
        id: "e2",
        title: "Ramen Tonkotsu au Bouillon Velouté 12h",
        rarity: "EPIC",
        toques: 430,
        prepTime: "1h 45m",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
        quote: "Un bouillon riche et soyeux, œuf ajitsuke et chashu fondant.",
        ingredients: ["Nouilles de blé alcalines", "Bouillon d'os de porc mijoté", "Porc Chashu braisé", "Œuf mollet mariné (Ajitsuke)", "Feuille de Nori & Huile d'ail noir"],
        steps: [
            { desc: "Chauffer les bols en grès avec de l'eau chaude.", actionType: "prep" },
            { desc: "Cuire les nouilles fermes (katame) pendant précisément 75 secondes.", actionType: "boil" },
            { desc: "Verser la tare shoyu puis fouetter le bouillon brûlant.", actionType: "pour" },
            { desc: "Dresser les nouilles pliées, poser l'œuf coupé en deux et le porc torché.", actionType: "arrange" }
        ]
    },
    {
        id: "e3",
        title: "Carbonara Authentique au Guanciale Poivré",
        rarity: "EPIC",
        toques: 400,
        prepTime: "20m",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=600&q=80",
        quote: "Aucune crème ! Juste jaunes d'œufs fermiers, pecorino et guanciale croustillant.",
        ingredients: ["Spaghetti di Gragnano IGP", "Guanciale affiné", "Jaunes d'œufs frais de plein air", "Pecorino Romano râpé", "Poivre noir en grains torréfié"],
        steps: [
            { desc: "Dorer les lardons de guanciale à feu doux pour rendre tout le gras.", actionType: "crisp" },
            { desc: "Battre les jaunes avec le pecorino et beaucoup de poivre pour créer la 'carbocreme'.", actionType: "whisk" },
            { desc: "Égoutter les pâtes al dente et les enrober dans la graisse de guanciale.", actionType: "toss" },
            { desc: "Hors du feu, verser la crème d'œufs avec un filet d'eau de cuisson pour créer une émulsion parfaite.", actionType: "emulsify" }
        ]
    },
    {
        id: "e4",
        title: "Fondant Coulant au Chocolat Noir 70%",
        rarity: "EPIC",
        toques: 380,
        prepTime: "25m",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
        quote: "Une croûte craquelée retenant un cœur de ganache liquide.",
        ingredients: ["Chocolat noir Guanaja 70%", "Beurre doux", "Œufs entiers", "Sucre en poudre", "Farine fluide T45"],
        steps: [
            { desc: "Fondre le chocolat avec le beurre au bain-marie sans dépasser 45°C.", actionType: "melt" },
            { desc: "Fouetter les œufs entiers avec le sucre jusqu'au ruban.", actionType: "whisk" },
            { desc: "Incorporer le mélange chocolaté puis la farine tamisée à la spatule.", actionType: "fold" },
            { desc: "Cuire exactement 8 minutes et 30 secondes à 200°C.", actionType: "bake" }
        ]
    },

    // --- RARE (Bleu) ---
    {
        id: "r1",
        title: "Poulet Rôti au Thym Frais & Ail en Chemise",
        rarity: "RARE",
        toques: 220,
        prepTime: "1h",
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=80",
        quote: "Peau dorée et croustillante, jus infusé aux herbes du jardin.",
        ingredients: ["Poulet fermier Label Rouge", "Gousses d'ail rose", "Thym & Romarin frais", "Beurre pommade", "Gros sel gris"],
        steps: [
            { desc: "Glisser du beurre aromatisé sous la peau des suprêmes.", actionType: "stuff" },
            { desc: "Farcir le coffre de branches de thym et de gousses d'ail.", actionType: "stuff" },
            { desc: "Arroser du jus toutes les 15 minutes au cours de la cuisson.", actionType: "baste" }
        ]
    },
    {
        id: "r2",
        title: "Velouté de Potimarron & Graines Torréfiées",
        rarity: "RARE",
        toques: 190,
        prepTime: "30m",
        image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=600&q=80",
        quote: "Douceur de noisette automnale réchauffée d'un trait de crème.",
        ingredients: ["Potimarron bio", "Bouillon de légumes", "Crème fraîche épaisse", "Graines de courge torréfiées", "Noix de muscade"],
        steps: [
            { desc: "Couper le potimarron en gros dés sans ôter la peau comestible.", actionType: "cut" },
            { desc: "Cuire dans le bouillon à frémissement pendant 20 minutes.", actionType: "boil" },
            { desc: "Mixer à pleine puissance avec la crème et râper la muscade.", actionType: "blend" }
        ]
    },
    {
        id: "r3",
        title: "Quiche Lorraine Traditionnelle aux Lardons Fumés",
        rarity: "RARE",
        toques: 210,
        prepTime: "45m",
        image: "https://images.unsplash.com/photo-1554998171-89445e31c52b?auto=format&fit=crop&w=600&q=80",
        quote: "Appareil crémeux et lardons fumés au bois de hêtre.",
        ingredients: ["Pâte brisée pur beurre", "Lardons fumés épais", "Crème fraîche épaisse", "Œufs entiers", "Poivre du moulin"],
        steps: [
            { desc: "Faire suer les lardons à la poêle pour enlever l'excès de gras.", actionType: "crisp" },
            { desc: "Fouetter les œufs avec la crème sans incorporer trop d'air.", actionType: "whisk" },
            { desc: "Garnir le fond de tarte et cuire 35 min à 180°C.", actionType: "bake" }
        ]
    },
    {
        id: "r4",
        title: "Tiramisu Vénitien au Mascarpone & Café Serré",
        rarity: "RARE",
        toques: 200,
        prepTime: "30m",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
        quote: "Biscuits savoiardi imbibés d'un expresso ristretto.",
        ingredients: ["Biscuits à la cuillère", "Mascarpone", "Café expresso serré", "Cacao amer pur", "Jaunes d'œufs & Sucre"],
        steps: [
            { desc: "Imbiber rapidement les biscuits dans le café froid.", actionType: "dip" },
            { desc: "Alterner couches de biscuits et crème onctueuse au mascarpone.", actionType: "layer" },
            { desc: "Saupoudrer généreusement de cacao amer avant dégustation.", actionType: "dust" }
        ]
    },

    // --- COMMUN (Gris) ---
    {
        id: "c1",
        title: "Omelette Baveuse aux Fines Herbes",
        rarity: "COMMUN",
        toques: 100,
        prepTime: "10m",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
        quote: "Le test fondamental de tout grand chef de brigade.",
        ingredients: ["3 Œufs frais plein air", "Ciboulette & Persil ciselés", "Beurre doux", "Sel fin & Poivre blanc"],
        steps: [
            { desc: "Battre les œufs à la fourchette sans trop faire mousser.", actionType: "whisk" },
            { desc: "Faire fondre le beurre noisette dans la poêle sans le brûler.", actionType: "heat" },
            { desc: "Cuire à feu vif en remuant constamment pour créer des plis souples.", actionType: "stir" },
            { desc: "Rouler délicatement l'omelette en fuseau brillant sur l'assiette.", actionType: "roll" }
        ]
    },
    {
        id: "c2",
        title: "Crêpes Dorées au Sucre Vanillé",
        rarity: "COMMUN",
        toques: 90,
        prepTime: "15m",
        image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80",
        quote: "Dentelle fine et croustillante sur les bords, fondante au centre.",
        ingredients: ["Farine de froment", "Lait entier de ferme", "Œufs frais", "Beurre fondu", "Sucre vanillé"],
        steps: [
            { desc: "Mélanger les ingrédients au fouet pour éliminer tout grumeau.", actionType: "whisk" },
            { desc: "Laisser reposer la pâte 30 minutes à température ambiante.", actionType: "rest" },
            { desc: "Cuire chaque crêpe dans une poêle bien chaude légèrement huilée.", actionType: "flip" }
        ]
    },
    {
        id: "c3",
        title: "Salade César Croustillante & Parmesan",
        rarity: "COMMUN",
        toques: 85,
        prepTime: "15m",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80",
        quote: "Cœur de romaine croquant, croûtons dorés à l'huile d'ail.",
        ingredients: ["Laitue Romaine", "Croûtons de pain de campagne", "Copeaux de parmesan", "Sauce César à l'anchois", "Filet de citron"],
        steps: [
            { desc: "Laver et essorer méticuleusement les cœurs de romaine.", actionType: "wash" },
            { desc: "Faire dorer les croûtons à l'huile d'olive avec une gousse d'ail écrasée.", actionType: "fry" },
            { desc: "Enrober la salade de sauce et parsemer de généreux copeaux de parmesan.", actionType: "toss" }
        ]
    },
    {
        id: "c4",
        title: "Pancakes Moelleux & Sirop d'Érable",
        rarity: "COMMUN",
        toques: 95,
        prepTime: "15m",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=600&q=80",
        quote: "Disques épais et spongieux parfaits pour absorber le sirop d'érable.",
        ingredients: ["Farine T55", "Levure chimique", "Lait demi-écrémé", "Œuf entier", "Sirop d'érable pur"],
        steps: [
            { desc: "Mélanger rapidement sans trop travailler pour garder des grumeaux légers.", actionType: "stir" },
            { desc: "Verser une louche sur la poêle chaude jusqu'à apparition de bulles.", actionType: "pour" },
            { desc: "Retourner d'un coup de poignet sec et dorer l'autre face 1 min.", actionType: "flip" }
        ]
    }
];

// ==========================================
// 2. CONSTANTES DE JEU & ÉCONOMIE
// ==========================================
const STORAGE_KEY = "gk_chef_v8";

// PARAMÈTRES PAQUETS : 10 MAX !
const MAX_PACKS = 10;
const REFILL_INTERVAL = 10 * 60 * 1000; // 1 paquet (5 cartes) toutes les 10 minutes

// QUOTAS & PITY (1 paquet = 5 cartes)
const PITY_LEGENDARY_MAX = 40; // 1 légendaire garantie tous les 40 paquets max
const PITY_MYTHIC_MAX = 120;   // 1 mythique garantie tous les 120 paquets max

// Couleurs par rareté
const RARITY_COLORS = {
    MYTHIC: "#eb2f06",
    LEGENDAIRE: "#f1c40f",
    EPIC: "#a55eea",
    RARE: "#0984e3",
    COMMUN: "#718093"
};

// ==========================================
// 3. ÉTAT DU JOUEUR (PERSISTANT)
// ==========================================
const DEFAULT_STATE = {
    toques: 0,
    unlockedCards: ["c1"],
    packsAvailable: 10, // Démarre toujours plein (10/10)
    lastRefillTime: Date.now(),
    legendaryPity: 0,
    mythicPity: 0,
    cookedCount: 0
};

let playerState = loadState();

function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { ...DEFAULT_STATE };
    try {
        const parsed = JSON.parse(saved);
        // Migration sécurisée si l'ancienne version avait packsAvailable < 10 ou invalide
        if (typeof parsed.packsAvailable !== "number") parsed.packsAvailable = MAX_PACKS;
        if (parsed.packsAvailable > MAX_PACKS) parsed.packsAvailable = MAX_PACKS;
        return { ...DEFAULT_STATE, ...parsed };
    } catch (e) {
        return { ...DEFAULT_STATE };
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(playerState));
    updateGlobalUI();
}

// ==========================================
// 4. MOTEUR AUDIO SYNTHÉTISÉ (Sans fichier externe)
// ==========================================
const AudioFX = {
    ctx: null,
    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) this.ctx = new AudioContext();
        }
    },
    playFlip() {
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(320, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.12);
    },
    playRarityReveal(rarity) {
        this.init();
        if (!this.ctx) return;
        const freqs = {
            COMMUN: [260, 330],
            RARE: [330, 440, 550],
            EPIC: [440, 554, 659, 880],
            LEGENDAIRE: [523, 659, 784, 1046, 1318],
            MYTHIC: [440, 554, 659, 880, 1108, 1760]
        }[rarity] || [440];

        freqs.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = rarity === "MYTHIC" ? "sawtooth" : "triangle";
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.08);
            gain.gain.setValueAtTime(0.15, this.ctx.currentTime + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.08 + 0.35);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(this.ctx.currentTime + idx * 0.08);
            osc.stop(this.ctx.currentTime + idx * 0.08 + 0.36);
        });
    },
    playCookSuccess() {
        this.init();
        if (!this.ctx) return;
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.1);
            gain.gain.setValueAtTime(0.2, this.ctx.currentTime + idx * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.1 + 0.4);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(this.ctx.currentTime + idx * 0.1);
            osc.stop(this.ctx.currentTime + idx * 0.1 + 0.45);
        });
    }
};

// ==========================================
// 5. CALCUL DU RATE-UP QUOTIDIEN
// ==========================================
function getDailyRateUps() {
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();

    function pseudoRandom(s) {
        const x = Math.sin(s) * 10000;
        return x - Math.floor(x);
    }

    const mythics = RECIPES_DB.filter(r => r.rarity === "MYTHIC");
    const legendaries = RECIPES_DB.filter(r => r.rarity === "LEGENDAIRE");

    const mythicIndex = Math.floor(pseudoRandom(seed) * mythics.length);
    const chosenMythic = mythics[mythicIndex] || mythics[0];
    const mythicBoost = +(0.1 + pseudoRandom(seed + 1) * 0.9).toFixed(1); // +0.1% à +1.0%

    // Choisir 3 Légendaires uniques
    const legShuffled = [...legendaries].sort((a, b) => pseudoRandom(seed + a.id.charCodeAt(1)) - 0.5);
    const chosenLegs = legShuffled.slice(0, 3).map((item, idx) => {
        const boost = +(0.1 + pseudoRandom(seed + idx + 10) * 9.9).toFixed(1); // +0.1% à +10.0%
        return { ...item, boostPercent: boost };
    });

    return {
        mythic: { ...chosenMythic, boostPercent: mythicBoost },
        legendaries: chosenLegs
    };
}

// ==========================================
// 6. GESTION DE LA RECHARGE D'ÉNERGIE (10 MAX)
// ==========================================
function updateStamina() {
    const now = Date.now();
    const elapsed = now - playerState.lastRefillTime;

    if (playerState.packsAvailable < MAX_PACKS) {
        const packsToAdd = Math.floor(elapsed / REFILL_INTERVAL);
        if (packsToAdd > 0) {
            playerState.packsAvailable = Math.min(MAX_PACKS, playerState.packsAvailable + packsToAdd);
            playerState.lastRefillTime = now - (elapsed % REFILL_INTERVAL);
            saveState();
        }
    } else {
        playerState.lastRefillTime = now;
    }

    renderStaminaTimer();
}

function renderStaminaTimer() {
    const timerElem = document.getElementById("packTimerDisplay");
    const barElem = document.getElementById("staminaFill");
    const stockElem = document.getElementById("packStockDisplay");
    const openPackBtn = document.getElementById("openPackBtn");

    if (stockElem) {
        stockElem.textContent = `${playerState.packsAvailable} / ${MAX_PACKS}`;
    }

    if (barElem) {
        const pct = (playerState.packsAvailable / MAX_PACKS) * 100;
        barElem.style.width = `${pct}%`;
    }

    if (openPackBtn) {
        openPackBtn.disabled = playerState.packsAvailable < 1;
        if (playerState.packsAvailable < 1) {
            openPackBtn.innerHTML = `<span>⏳ RECHARGE EN COURS...</span>`;
        } else {
            openPackBtn.innerHTML = `<span>✨ OUVRIR 1 BOOSTER (5 CARTES)</span>`;
        }
    }

    if (timerElem) {
        if (playerState.packsAvailable >= MAX_PACKS) {
            timerElem.innerHTML = `<span style="color:#2ed573;">● STOCK MAXIMUM (${MAX_PACKS}/${MAX_PACKS}) - PRÊT !</span>`;
        } else {
            const now = Date.now();
            const elapsed = now - playerState.lastRefillTime;
            const remaining = Math.max(0, REFILL_INTERVAL - (elapsed % REFILL_INTERVAL));
            const mins = Math.floor(remaining / 60000);
            const secs = Math.floor((remaining % 60000) / 1000);
            const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
            timerElem.innerHTML = `Prochain paquet (+5 cartes) dans : <strong>${timeStr}</strong>`;
        }
    }
}

// ==========================================
// 7. SYSTÈME DE TIRAGE (GACHA GÉORGIUS)
// ==========================================
function rollSingleCard(isGuaranteedEpic = false) {
    const rateUps = getDailyRateUps();

    // 1. Vérification de la Pity Mythique (120 paquets)
    if (playerState.mythicPity >= PITY_MYTHIC_MAX) {
        playerState.mythicPity = 0;
        playerState.legendaryPity = 0;
        const mythics = RECIPES_DB.filter(r => r.rarity === "MYTHIC");
        return mythics[Math.floor(Math.random() * mythics.length)];
    }

    // 2. Vérification de la Pity Légendaire (40 paquets)
    if (playerState.legendaryPity >= PITY_LEGENDARY_MAX) {
        playerState.legendaryPity = 0;
        const legs = RECIPES_DB.filter(r => r.rarity === "LEGENDAIRE");
        return legs[Math.floor(Math.random() * legs.length)];
    }

    // 3. Calcul des probabilités de base
    // Mythic: 0.2%, Legendary: 3.5%, Epic: 15.0%, Rare: 35.0%, Common: 46.3%
    const rand = Math.random() * 100;

    let targetRarity = "COMMUN";
    if (rand < 0.2) {
        targetRarity = "MYTHIC";
    } else if (rand < 3.7) {
        targetRarity = "LEGENDAIRE";
    } else if (rand < 18.7 || isGuaranteedEpic) {
        targetRarity = "EPIC";
    } else if (rand < 53.7 && !isGuaranteedEpic) {
        targetRarity = "RARE";
    } else if (!isGuaranteedEpic) {
        targetRarity = "COMMUN";
    }

    // Gestion du Rate-Up si Rareté = MYTHIC ou LEGENDAIRE
    if (targetRarity === "MYTHIC" && Math.random() < 0.5) {
        return RECIPES_DB.find(r => r.id === rateUps.mythic.id) || RECIPES_DB.find(r => r.rarity === "MYTHIC");
    }

    if (targetRarity === "LEGENDAIRE" && Math.random() < 0.6) {
        const pickedLeg = rateUps.legendaries[Math.floor(Math.random() * rateUps.legendaries.length)];
        return RECIPES_DB.find(r => r.id === pickedLeg.id) || RECIPES_DB.find(r => r.rarity === "LEGENDAIRE");
    }

    const pool = RECIPES_DB.filter(r => r.rarity === targetRarity);
    return pool[Math.floor(Math.random() * pool.length)] || RECIPES_DB[0];
}

function openBoosterPack() {
    if (playerState.packsAvailable < 1) {
        alert("Stock de paquets épuisé ! Attendez la prochaine recharge de 10 minutes.");
        return;
    }

    // Consommer 1 paquet
    playerState.packsAvailable -= 1;
    playerState.mythicPity += 1;
    playerState.legendaryPity += 1;

    // Générer exactement 5 cartes (1 garantie EPIC ou mieux)
    const cards = [];
    // Carte 1 : Garantie EPIC ou supérieur
    cards.push(rollSingleCard(true));
    // Cartes 2 à 5 : Tirage standard
    for (let i = 0; i < 4; i++) {
        cards.push(rollSingleCard(false));
    }

    // Mettre à jour les déblocages
    cards.forEach(card => {
        if (card.rarity === "MYTHIC") playerState.mythicPity = 0;
        if (card.rarity === "LEGENDAIRE") playerState.legendaryPity = 0;
        if (!playerState.unlockedCards.includes(card.id)) {
            playerState.unlockedCards.push(card.id);
        }
    });

    saveState();
    displayPackModal(cards);
}

// ==========================================
// 8. AFFICHAGE MODAL DES 5 CARTES TIRÉES
// ==========================================
function displayPackModal(cards) {
    const modal = document.getElementById("packRevealModal");
    const container = document.getElementById("cardsRevealGrid");
    if (!modal || !container) return;

    container.innerHTML = "";
    modal.classList.add("active");

    cards.forEach((card, idx) => {
        const cardElem = document.createElement("div");
        cardElem.className = `gacha-reveal-card rarity-${card.rarity.toLowerCase()}`;
        cardElem.style.animationDelay = `${idx * 0.15}s`;

        cardElem.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <span class="card-badge ${card.rarity.toLowerCase()}">${card.rarity}</span>
                    <img src="${card.image}" alt="${card.title}" class="card-img" />
                    <h3 class="card-name">${card.title}</h3>
                    <p class="card-quote">"${card.quote}"</p>
                    <div class="card-footer">
                        <span>👨‍🍳 +${card.toques} Toques</span>
                        <span>⏱️ ${card.prepTime}</span>
                    </div>
                </div>
            </div>
        `;

        cardElem.addEventListener("click", () => {
            AudioFX.playFlip();
            AudioFX.playRarityReveal(card.rarity);
        });

        container.appendChild(cardElem);

        // Déclencher le son automatiquement à l'apparition
        setTimeout(() => {
            AudioFX.playRarityReveal(card.rarity);
        }, idx * 160 + 100);
    });
}

function closePackModal() {
    const modal = document.getElementById("packRevealModal");
    if (modal) modal.classList.remove("active");
}

// ==========================================
// 9. RENDU DU PANNEAU RATE-UP QUOTIDIEN
// ==========================================
function renderRateUpPanel() {
    const panel = document.getElementById("rateUpCardsContainer");
    if (!panel) return;

    const rateUps = getDailyRateUps();
    panel.innerHTML = "";

    // 1. Carte Mythique en vedette
    const m = rateUps.mythic;
    const mCard = document.createElement("div");
    mCard.className = "rateup-item mythic-highlight";
    mCard.innerHTML = `
        <div class="rateup-boost-tag">+${m.boostPercent}% CHANCE</div>
        <img src="${m.image}" alt="${m.title}" />
        <div class="rateup-info">
            <span class="badge mythic">MYTHIQUE DU JOUR</span>
            <h4>${m.title}</h4>
            <p>👨‍🍳 +${m.toques} Toques d'or</p>
        </div>
    `;
    panel.appendChild(mCard);

    // 2. Les 3 Légendaires en vedette
    rateUps.legendaries.forEach(leg => {
        const legCard = document.createElement("div");
        legCard.className = "rateup-item leg-item";
        legCard.innerHTML = `
            <div class="rateup-boost-tag">+${leg.boostPercent}%</div>
            <img src="${leg.image}" alt="${leg.title}" />
            <div class="rateup-info">
                <span class="badge legendaire">LÉGENDAIRE</span>
                <h4>${leg.title}</h4>
                <p>👨‍🍳 +${leg.toques} Toques</p>
            </div>
        `;
        panel.appendChild(legCard);
    });
}

// ==========================================
// 10. CARTE 3D FLOTTANTE INTERACTIVE
// ==========================================
function setupFloatingCardPreview() {
    const card = document.getElementById("floatingPreviewCard");
    const container = document.getElementById("cardScene");
    if (!card || !container) return;

    const rateUps = getDailyRateUps();
    const showcaseRecipe = rateUps.mythic;

    const badge = card.querySelector(".badge");
    const title = card.querySelector("h3");
    const img = card.querySelector(".showcase-img");
    const quote = card.querySelector(".showcase-quote");
    const val = card.querySelector(".toques-val");

    if (badge) badge.textContent = showcaseRecipe.rarity;
    if (title) title.textContent = showcaseRecipe.title;
    if (img) img.src = showcaseRecipe.image;
    if (quote) quote.textContent = `"${showcaseRecipe.quote}"`;
    if (val) val.textContent = `+${showcaseRecipe.toques} Toques d'or`;

    // Effet d'inclinaison 3D au curseur
    container.addEventListener("mousemove", (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateX = -(y / (rect.height / 2)) * 14;
        const rotateY = (x / (rect.width / 2)) * 14;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    container.addEventListener("mouseleave", () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
}

// ==========================================
// 11. GESTION DU LIVRE DE RECETTES (recettes.html)
// ==========================================
function renderRecipeBook() {
    const grid = document.getElementById("recipeBookGrid");
    const countElem = document.getElementById("unlockedCount");
    if (!grid) return;

    grid.innerHTML = "";
    if (countElem) {
        countElem.textContent = `${playerState.unlockedCards.length} / ${RECIPES_DB.length}`;
    }

    RECIPES_DB.forEach(recipe => {
        const isUnlocked = playerState.unlockedCards.includes(recipe.id);
        const card = document.createElement("div");
        card.className = `recipe-collection-card ${isUnlocked ? 'unlocked' : 'locked'} rarity-${recipe.rarity.toLowerCase()}`;

        if (isUnlocked) {
            card.innerHTML = `
                <div class="card-glow"></div>
                <span class="card-badge ${recipe.rarity.toLowerCase()}">${recipe.rarity}</span>
                <img src="${recipe.image}" alt="${recipe.title}" class="card-img" />
                <div class="card-content">
                    <h3>${recipe.title}</h3>
                    <p class="recipe-desc">"${recipe.quote}"</p>
                    <div class="recipe-meta">
                        <span>👨‍🍳 +${recipe.toques} Toques</span>
                        <span>⏱️ ${recipe.prepTime}</span>
                    </div>
                    <a href="cuisine.html?id=${recipe.id}" class="cook-action-btn">🍳 CUISINER CETTE RECETTE</a>
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="locked-overlay">
                    <span class="lock-icon">🔒</span>
                    <h4>RECETTE VERROUILLÉE</h4>
                    <p>Obtenez cette carte dans un Booster de Cuisine pour débloquer sa préparation.</p>
                    <span class="card-badge ${recipe.rarity.toLowerCase()}">${recipe.rarity}</span>
                </div>
            `;
        }
        grid.appendChild(card);
    });
}

// ==========================================
// 12. GESTION DE LA CUISINE INTERACTIVE (cuisine.html)
// ==========================================
let currentCookingRecipe = null;
let currentStepIndex = 0;

function initCookingStation() {
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get("id") || playerState.unlockedCards[0] || "c1";
    currentCookingRecipe = RECIPES_DB.find(r => r.id === recipeId) || RECIPES_DB[0];

    const titleElem = document.getElementById("stationRecipeTitle");
    const badgeElem = document.getElementById("stationRecipeBadge");
    const imgElem = document.getElementById("stationRecipeImg");
    const ingList = document.getElementById("stationIngredientsList");

    if (titleElem) titleElem.textContent = currentCookingRecipe.title;
    if (badgeElem) {
        badgeElem.textContent = currentCookingRecipe.rarity;
        badgeElem.className = `card-badge ${currentCookingRecipe.rarity.toLowerCase()}`;
    }
    if (imgElem) imgElem.src = currentCookingRecipe.image;

    if (ingList) {
        ingList.innerHTML = "";
        currentCookingRecipe.ingredients.forEach(ing => {
            const li = document.createElement("li");
            li.innerHTML = `<span>🥢</span> ${ing}`;
            ingList.appendChild(li);
        });
    }

    currentStepIndex = 0;
    renderCookingStep();
}

function renderCookingStep() {
    const container = document.getElementById("currentStepContainer");
    const progressElem = document.getElementById("cookingProgressBar");
    if (!container || !currentCookingRecipe) return;

    const totalSteps = currentCookingRecipe.steps.length;
    if (progressElem) {
        progressElem.style.width = `${(currentStepIndex / totalSteps) * 100}%`;
    }

    if (currentStepIndex >= totalSteps) {
        // Plat terminé !
        const gain = currentCookingRecipe.toques;
        playerState.toques += gain;
        playerState.cookedCount += 1;
        saveState();
        AudioFX.playCookSuccess();

        container.innerHTML = `
            <div class="cooking-success-box">
                <h2>🎉 PLAT PARFAITEMENT DRESSÉ !</h2>
                <p>Vous avez exécuté toutes les étapes avec la précision d'un Grand Chef.</p>
                <div class="reward-gain">+${gain} TOQUES D'OR 👨‍🍳</div>
                <div class="success-actions">
                    <button class="primary-btn" onclick="initCookingStation()">🔄 REFAIRE CE PLAT</button>
                    <a href="recettes.html" class="secondary-btn">📖 LIVRE DES RECETTES</a>
                </div>
            </div>
        `;
        return;
    }

    const step = currentCookingRecipe.steps[currentStepIndex];
    container.innerHTML = `
        <div class="cooking-step-card">
            <div class="step-num">ÉTAPE ${currentStepIndex + 1} / ${totalSteps}</div>
            <p class="step-desc">${step.desc}</p>
            <div class="interactive-workstation">
                <button class="action-trigger-btn" onclick="executeCurrentStep()">
                    🔥 EXÉCUTER LE GESTE CULINAIRE
                </button>
            </div>
        </div>
    `;
}

function executeCurrentStep() {
    AudioFX.playFlip();
    currentStepIndex++;
    renderCookingStep();
}

// ==========================================
// 13. UI GLOBALE & INITIALISATION
// ==========================================
function updateGlobalUI() {
    document.querySelectorAll(".toques-count").forEach(el => {
        el.textContent = playerState.toques.toLocaleString();
    });

    document.querySelectorAll(".pity-leg-count").forEach(el => {
        el.textContent = `${playerState.legendaryPity} / ${PITY_LEGENDARY_MAX}`;
    });

    document.querySelectorAll(".pity-mythic-count").forEach(el => {
        el.textContent = `${playerState.mythicPity} / ${PITY_MYTHIC_MAX}`;
    });

    renderStaminaTimer();
}

document.addEventListener("DOMContentLoaded", () => {
    // Calcul de l'énergie au démarrage
    updateStamina();
    setInterval(updateStamina, 1000); // Mise à jour de l'horloge chaque seconde

    // Initialisation des pages
    renderRateUpPanel();
    setupFloatingCardPreview();
    renderRecipeBook();

    if (window.location.pathname.includes("cuisine.html")) {
        initCookingStation();
    }

    updateGlobalUI();

    // Gestionnaire du bouton d'ouverture
    const openPackBtn = document.getElementById("openPackBtn");
    if (openPackBtn) {
        openPackBtn.addEventListener("click", openBoosterPack);
    }

    const closeBtn = document.getElementById("closeModalBtn");
    if (closeBtn) {
        closeBtn.addEventListener("click", closePackModal);
    }
});
