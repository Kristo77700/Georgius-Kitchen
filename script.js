/**
 * GEORGIUS KITCHEN - MOTEUR DU JEU
 * Recettes réelles du monde entier + Photographies Gastronomiques HD
 * 10 Paquets Max (Recharge 1 paquet / 10 min) + Quotas & Pity
 */

// ==========================================
// 1. BASE DE DONNÉES DES VRAIES RECETTES DU MONDE
// ==========================================
const RECIPES_DB = [
    // --- MYTHIC (Prestige Mondial) ---
    {
        id: "m1",
        title: "Bœuf Wellington Royal & Jus Truffé",
        origin: "Royaume-Uni / France",
        rarity: "MYTHIC",
        toques: 1500,
        prepTime: "2h 30m",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
        quote: "Filet pur de bœuf enrobé de duxelles de cèpes et pâte feuilletée dorée.",
        ingredients: ["Cœur de filet de bœuf Black Angus", "Pâte feuilletée pure beurre", "Duxelles de truffe noire & cèpes", "Jambon de Parme AOP", "Dorure jaune d'œuf bio"],
        steps: [
            { desc: "Saisir le filet de bœuf 2 min par face à la poêle très chaude pour emprisonner les sucs.", actionType: "sear" },
            { desc: "Préparer une duxelles fine de champignons et truffe noire bien asséchée.", actionType: "cut" },
            { desc: "Rouler le filet fermement dans le jambon de Parme et la pâte feuilletée.", actionType: "roll" },
            { desc: "Cuire à 200°C jusqu'à atteindre précisément 52°C à cœur pour une chair rosée.", actionType: "bake" }
        ]
    },
    {
        id: "m2",
        title: "Canard Laqué Impérial de Pékin",
        origin: "Chine (Pékin)",
        rarity: "MYTHIC",
        toques: 1450,
        prepTime: "3h 00m",
        image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=700&q=80",
        quote: "Peau soufflée croustillante laquée au maltose et galettes de blé fines.",
        ingredients: ["Canard entier de Barbarie", "Sirop de maltose et vinaigre de riz", "Épice cinq-parfums", "Galettes fines de blé maison", "Concombre et ciboule en julienne"],
        steps: [
            { desc: "Échauder la peau du canard à l'eau bouillante puis badigeonner au maltose.", actionType: "baste" },
            { desc: "Suspendre le canard 24h dans un courant d'air frais pour sécher la peau.", actionType: "dry" },
            { desc: "Rôtir au four suspendu à bois d'arbre fruitier jusqu'à laquage acajou.", actionType: "roast" },
            { desc: "Découper 108 fines lamelles de peau croustillante et chair fondante.", actionType: "carve" }
        ]
    },
    {
        id: "m3",
        title: "Bœuf Wagyu A5 de Kobe & Ail Croustillant",
        origin: "Japon (Kobe)",
        rarity: "MYTHIC",
        toques: 1400,
        prepTime: "40m",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=80",
        quote: "Persillage de grade A5 fondant à la température du palais sur teppanyaki.",
        ingredients: ["Faux-filet de bœuf Wagyu de Kobe A5", "Sel marin d'Okinawa", "Chips d'ail frites", "Wasabi frais râpé à la peau de requin", "Sauce ponzu artisanale"],
        steps: [
            { desc: "Tailler la pièce de Kobe en cubes réguliers de 2 cm.", actionType: "cut" },
            { desc: "Saisir sur la plaque teppanyaki 30 secondes par face sans matière grasse.", actionType: "sear" },
            { desc: "Dresser avec les éclats d'ail doré et une pointe de wasabi frais.", actionType: "plate" }
        ]
    },

    // --- LEGENDAIRE (Grands Classiques Mondiaux) ---
    {
        id: "l1",
        title: "Tacos de Birria de Res & Consomé Épicé",
        origin: "Mexique (Jalisco)",
        rarity: "LEGENDAIRE",
        toques: 850,
        prepTime: "2h",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=80",
        quote: "Tortillas dorées dans la graisse de bœuf, garnies de viande effilochée et fromage fondant.",
        ingredients: ["Paleron de bœuf mijoté", "Piments Guajillo & Ancho", "Fromage Oaxaca fondant", "Tortillas de maïs nixtamalisé", "Consomé mijoté aux herbes"],
        steps: [
            { desc: "Mijoter la viande avec la pâte de piments et les épices pendant 3 heures.", actionType: "simmer" },
            { desc: "Tremper les tortillas dans le bouillon gras et les dorer à la plancha.", actionType: "sear" },
            { desc: "Garnir de bœuf effiloché et fromage, plier et servir avec le consomé chaud.", actionType: "fold" }
        ]
    },
    {
        id: "l2",
        title: "Biryani Impérial d'Hyderabad au Safran",
        origin: "Inde (Hyderabad)",
        rarity: "LEGENDAIRE",
        toques: 820,
        prepTime: "1h 45m",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80",
        quote: "Riz basmati étuvé en couches scellées à la pâte (cuisson Dum) avec agneau mariné.",
        ingredients: ["Riz Basmati extra-long", "Gigot d'agneau mariné au yaourt", "Pistils de safran du Cachemire", "Oignons frits croustillants (Birista)", "Garam Masala maison"],
        steps: [
            { desc: "Mariner la viande d'agneau dans les épices et le yaourt toute une nuit.", actionType: "marinate" },
            { desc: "Monter en couches alternées riz mi-cuit, viande et infusion de safran.", actionType: "layer" },
            { desc: "Sceller la cocotte avec un cordon de pâte et cuire à l'étouffée (Dum).", actionType: "bake" }
        ]
    },
    {
        id: "l3",
        title: "Tajine d'Agneau aux Pruneaux & Amandes",
        origin: "Maroc",
        rarity: "LEGENDAIRE",
        toques: 790,
        prepTime: "1h 30m",
        image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=700&q=80",
        quote: "Alliance sucrée-salée raffinée de viande fondante, cannelle et graines de sésame.",
        ingredients: ["Épaule d'agneau fermier", "Pruneaux confits au miel et cannelle", "Amandes émondées dorées", "Gingembre, curcuma et safran", "Graines de sésame torréfiées"],
        steps: [
            { desc: "Faire revenir la viande avec les oignons et les épices dans le plat en terre cuite.", actionType: "sear" },
            { desc: "Cuire à feu doux avec un fond d'eau jusqu'à ce que la viande soit confite.", actionType: "simmer" },
            { desc: "Caraméliser les pruneaux au miel et dresser avec les amandes croquantes.", actionType: "glaze" }
        ]
    },
    {
        id: "l4",
        title: "Ceviche Classique de Bar au Lait de Tigre",
        origin: "Pérou (Lima)",
        rarity: "LEGENDAIRE",
        toques: 750,
        prepTime: "30m",
        image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=700&q=80",
        quote: "Poisson cru ultra-frais mariné minute dans le jus de lime, piment Rocoto et coriandre.",
        ingredients: ["Filet de bar sauvage ultra-frais", "Jus de lime fraîchement pressé (Leche de Tigre)", "Piment Ají Limo", "Oignon rouge émincé très fin", "Maïs Choclo & Patate douce"],
        steps: [
            { desc: "Tailler le bar en dés réguliers de 1.5 cm d'un geste net de couteau.", actionType: "cut" },
            { desc: "Assaisonner de sel, d'ají limo et arroser du jus de lime 1 minute avant de servir.", actionType: "toss" },
            { desc: "Dresser immédiatement avec la patate douce vapeur et le maïs choclo.", actionType: "plate" }
        ]
    },

    // --- EPIC (Spécialités Emblématiques) ---
    {
        id: "e1",
        title: "Ramen Tonkotsu au Bouillon Velouté 18h",
        origin: "Japon (Fukuoka)",
        rarity: "EPIC",
        toques: 450,
        prepTime: "1h 30m",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80",
        quote: "Bouillon d'os de porc émulsionné, nouilles alcalines fermes et œuf ajitsuke.",
        ingredients: ["Nouilles ramen fraîches", "Bouillon riche d'os de porc", "Roulé de porc Chashu braisé", "Œuf mollet mariné au soja", "Huile d'ail noir Mayu"],
        steps: [
            { desc: "Pocher les nouilles fraîches dans l'eau bouillante pendant 70 secondes.", actionType: "boil" },
            { desc: "Verser la sauce tare et le bouillon fumant émulsionné au fouet.", actionType: "pour" },
            { desc: "Dresser les tranches de chashu, l'œuf mariné coupé et l'huile d'ail noir.", actionType: "plate" }
        ]
    },
    {
        id: "e2",
        title: "Pad Thaï aux Crevettes Tigrées & Tamarin",
        origin: "Thaïlande (Bangkok)",
        rarity: "EPIC",
        toques: 420,
        prepTime: "30m",
        image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=700&q=80",
        quote: "Nouilles de riz sautées au wok au goût fumé, pâte de tamarin et cacahuètes pilées.",
        ingredients: ["Nouilles plates de riz", "Crevettes tigrées sauvages", "Pâte de tamarin pure", "Tofu ferme frit", "Cacahuètes torréfiées et germes de soja"],
        steps: [
            { desc: "Saisir les crevettes et le tofu au wok à très haute température.", actionType: "sear" },
            { desc: "Ajouter les nouilles et la sauce tamarin-sucre de palme pour enrober.", actionType: "toss" },
            { desc: "Pousser sur le côté, casser un œuf et mélanger vigoureusement.", actionType: "stir" }
        ]
    },
    {
        id: "e3",
        title: "Bœuf Bourguignon à l'Ancienne & Pinot Noir",
        origin: "France (Bourgogne)",
        rarity: "EPIC",
        toques: 410,
        prepTime: "2h 15m",
        image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=700&q=80",
        quote: "Morceaux de bœuf fondants mijotés lentement au vin rouge avec lardons et champignons.",
        ingredients: ["Gîte et paleron de bœuf charolais", "Vin rouge Pinot Noir de Bourgogne", "Lardons fumés au bois de hêtre", "Champignons de Paris dorés", "Petits oignons grelots glacés"],
        steps: [
            { desc: "Dorer les morceaux de viande de chaque côté puis singer avec la farine.", actionType: "sear" },
            { desc: "Mouiller au vin rouge et mijoter 3 heures à très petits frémissements.", actionType: "simmer" },
            { desc: "Ajouter la garniture de champignons et petits oignons au moment d'envoyer.", actionType: "finish" }
        ]
    },
    {
        id: "e4",
        title: "Baklava Croustillant aux Pistaches d'Antioche",
        origin: "Turquie (Gaziantep)",
        rarity: "EPIC",
        toques: 390,
        prepTime: "1h 10m",
        image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=700&q=80",
        quote: "40 couches de pâte filo translucide imbibées de sirop et pistaches émeraude.",
        ingredients: ["Feuilles de pâte filo artisanale", "Pistaches vertes de Gaziantep", "Beurre clarifié (Sade Yağ)", "Sirop au sucre et eau de fleur d'oranger", "Pincée de cardamome"],
        steps: [
            { desc: "Superposer les feuilles de filo beurrées au pinceau une à une.", actionType: "layer" },
            { desc: "Déposer une épaisse couche de pistaches finement concassées.", actionType: "spread" },
            { desc: "Cuire au four jusqu'à dorure ambrée et verser le sirop froid sur le plat chaud.", actionType: "bake" }
        ]
    },

    // --- RARE (Plats Traditionnels) ---
    {
        id: "r1",
        title: "Shakshuka aux Poivrons Rôtis & Œufs Coulants",
        origin: "Moyen-Orient / Maghreb",
        rarity: "RARE",
        toques: 220,
        prepTime: "30m",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=700&q=80",
        quote: "Sauce tomate réduite aux poivrons, cumin torréfié et jaunes d'œufs coulants.",
        ingredients: ["Tomates mûres concassées", "Poivrons rouges grillés", "Œufs fermiers plein air", "Cumin et paprika fumé", "Feuilles de coriandre fraîche"],
        steps: [
            { desc: "Faire compoter les poivrons et tomates avec les épices dans la poêle.", actionType: "simmer" },
            { desc: "Créer des puits dans la sauce et y casser délicatement les œufs.", actionType: "crack" },
            { desc: "Couvrir 4 minutes pour cuire le blanc tout en gardant le jaune liquide.", actionType: "cover" }
        ]
    },
    {
        id: "r2",
        title: "Poulet Tikka Masala au Four Tandoori",
        origin: "Inde / Royaume-Uni",
        rarity: "RARE",
        toques: 210,
        prepTime: "45m",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80",
        quote: "Morceaux de poulet grillés marinés aux épices dans une sauce tomate crémeuse.",
        ingredients: ["Blancs de poulet fermier", "Yaourt grec et jus de citron", "Sauce tomate et crème fraîche", "Garam Masala et fenugrec", "Coriandre fraîche"],
        steps: [
            { desc: "Griller le poulet mariné sous une chaleur vive pour obtenir des bords noircis.", actionType: "grill" },
            { desc: "Réduire la sauce tomate épicée avec la crème et les feuilles de fenugrec.", actionType: "simmer" },
            { desc: "Plonger le poulet dans la sauce et servir avec des naans chauds.", actionType: "finish" }
        ]
    },

    // --- COMMUN (Classiques du Quotidien) ---
    {
        id: "c1",
        title: "Guacamole Artisanal au Molcajete",
        origin: "Mexique",
        rarity: "COMMUN",
        toques: 100,
        prepTime: "15m",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        quote: "Avocats Hass écrasés au pilon de pierre volcanique, coriandre et jus de lime.",
        ingredients: ["Avocats Hass mûrs à point", "Jus de lime fraîchement pressé", "Oignon blanc finement ciselé", "Coriandre fraîche", "Piment jalapeño haché"],
        steps: [
            { desc: "Écraser l'oignon, le piment et le sel dans le mortier en pierre.", actionType: "crush" },
            { desc: "Ajouter la chair des avocats et écraser grossièrement à la fourchette.", actionType: "mash" },
            { desc: "Incorporer la lime et la coriandre sans trop mélanger pour garder de la texture.", actionType: "toss" }
        ]
    },
    {
        id: "c2",
        title: "Spaghetti Cacio e Pepe au Pecorino",
        origin: "Italie (Rome)",
        rarity: "COMMUN",
        toques: 95,
        prepTime: "15m",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=700&q=80",
        quote: "La quintessence romaine : poivre noir torréfié et crème d'eau de cuisson et Pecorino.",
        ingredients: ["Spaghetti de blé dur tréfilés au bronze", "Pecorino Romano AOP fraîchement râpé", "Poivre noir en grains entiers torréfié", "Gros sel marin pour l'eau"],
        steps: [
            { desc: "Torréfier le poivre noir concassé dans la poêle à sec jusqu'à parfum.", actionType: "toast" },
            { desc: "Créer une crème de pecorino en mélangeant le fromage avec un peu d'eau de cuisson.", actionType: "whisk" },
            { desc: "Mélanger énergiquement les pâtes al dente avec la crème hors du feu.", actionType: "toss" }
        ]
    }
];

// ==========================================
// 2. CONSTANTES DE JEU
// ==========================================
const STORAGE_KEY = "gk_chef_v9";
const MAX_PACKS = 10;                     // Capacité maximale = 10 paquets (50 cartes)
const REFILL_INTERVAL = 10 * 60 * 1000;   // 1 paquet toutes les 10 minutes
const PITY_LEGENDARY_MAX = 40;            // Pity Légendaire = 40 paquets
const PITY_MYTHIC_MAX = 120;              // Pity Mythique = 120 paquets

const DEFAULT_STATE = {
    toques: 0,
    unlockedCards: ["c1", "c2"],
    packsAvailable: 10, // Plein à 10/10 au départ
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
// 3. AUDIO SYNTHÉTISÉ WEB AUDIO
// ==========================================
const AudioEngine = {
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
        osc.frequency.setValueAtTime(320, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(700, this.ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.1);
    },
    playReveal(rarity) {
        this.init();
        if (!this.ctx) return;
        const freqs = {
            COMMUN: [300, 400],
            RARE: [400, 500, 600],
            EPIC: [500, 650, 800, 1000],
            LEGENDAIRE: [600, 800, 1000, 1200, 1400],
            MYTHIC: [500, 700, 900, 1200, 1500, 1800]
        }[rarity] || [440];

        freqs.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = rarity === "MYTHIC" ? "sawtooth" : "sine";
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.07);
            gain.gain.setValueAtTime(0.12, this.ctx.currentTime + i * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.07 + 0.3);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(this.ctx.currentTime + i * 0.07);
            osc.stop(this.ctx.currentTime + i * 0.07 + 0.31);
        });
    }
};

// ==========================================
// 4. RATE-UP DU JOUR
// ==========================================
function getDailyRateUps() {
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    function rand(s) {
        const x = Math.sin(s) * 10000;
        return x - Math.floor(x);
    }

    const mythics = RECIPES_DB.filter(r => r.rarity === "MYTHIC");
    const legendaries = RECIPES_DB.filter(r => r.rarity === "LEGENDAIRE");

    const mythicChoice = mythics[Math.floor(rand(seed) * mythics.length)] || mythics[0];
    const mythicBoost = +(0.2 + rand(seed + 1) * 0.8).toFixed(1);

    const legChoices = [...legendaries].sort((a,b) => rand(seed + a.id.charCodeAt(0)) - 0.5).slice(0, 3).map((l, i) => {
        return { ...l, boostPercent: +(1.0 + rand(seed + i + 5) * 5.0).toFixed(1) };
    });

    return {
        mythic: { ...mythicChoice, boostPercent: mythicBoost },
        legendaries: legChoices
    };
}

// ==========================================
// 5. GESTION DE LA RECHARGE (10 MAX)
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
    const stockElem = document.getElementById("packStockDisplay");
    const barFill = document.getElementById("staminaFill");
    const timerElem = document.getElementById("packTimerDisplay");
    const openBtn = document.getElementById("openPackBtn");

    if (stockElem) stockElem.textContent = `${playerState.packsAvailable} / ${MAX_PACKS}`;
    if (barFill) barFill.style.width = `${(playerState.packsAvailable / MAX_PACKS) * 100}%`;

    if (openBtn) {
        openBtn.disabled = playerState.packsAvailable < 1;
        if (playerState.packsAvailable < 1) {
            openBtn.innerHTML = `<span>RECHARGE EN COURS (0 / ${MAX_PACKS})</span>`;
        } else {
            openBtn.innerHTML = `<span>OUVRIR 1 BOOSTER (5 CARTES)</span>`;
        }
    }

    if (timerElem) {
        if (playerState.packsAvailable >= MAX_PACKS) {
            timerElem.innerHTML = `<span style="color:#22c55e;">● STOCK MAXIMUM (${MAX_PACKS}/${MAX_PACKS}) - PRÊT !</span>`;
        } else {
            const now = Date.now();
            const elapsed = now - playerState.lastRefillTime;
            const remaining = Math.max(0, REFILL_INTERVAL - (elapsed % REFILL_INTERVAL));
            const mins = Math.floor(remaining / 60000);
            const secs = Math.floor((remaining % 60000) / 1000);
            timerElem.innerHTML = `Prochain booster (+5 cartes) dans : <strong>${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}</strong>`;
        }
    }
}

// ==========================================
// 6. SYSTÈME DE TIRAGE (GACHA)
// ==========================================
function rollSingleCard(guaranteeEpic = false) {
    const rateUps = getDailyRateUps();

    // 1. Quota Mythique (120 boosters)
    if (playerState.mythicPity >= PITY_MYTHIC_MAX) {
        playerState.mythicPity = 0;
        playerState.legendaryPity = 0;
        const mythics = RECIPES_DB.filter(r => r.rarity === "MYTHIC");
        return mythics[Math.floor(Math.random() * mythics.length)];
    }

    // 2. Quota Légendaire (40 boosters)
    if (playerState.legendaryPity >= PITY_LEGENDARY_MAX) {
        playerState.legendaryPity = 0;
        const legs = RECIPES_DB.filter(r => r.rarity === "LEGENDAIRE");
        return legs[Math.floor(Math.random() * legs.length)];
    }

    // 3. Tirage aléatoire standard
    const roll = Math.random() * 100;
    let targetRarity = "COMMUN";

    if (roll < 0.2) {
        targetRarity = "MYTHIC";
    } else if (roll < 3.7) {
        targetRarity = "LEGENDAIRE";
    } else if (roll < 18.7 || guaranteeEpic) {
        targetRarity = "EPIC";
    } else if (roll < 53.7 && !guaranteeEpic) {
        targetRarity = "RARE";
    } else if (!guaranteeEpic) {
        targetRarity = "COMMUN";
    }

    // Boost Rate-up
    if (targetRarity === "MYTHIC" && Math.random() < 0.5) {
        return RECIPES_DB.find(r => r.id === rateUps.mythic.id) || RECIPES_DB.find(r => r.rarity === "MYTHIC");
    }
    if (targetRarity === "LEGENDAIRE" && Math.random() < 0.6) {
        const picked = rateUps.legendaries[Math.floor(Math.random() * rateUps.legendaries.length)];
        return RECIPES_DB.find(r => r.id === picked.id) || RECIPES_DB.find(r => r.rarity === "LEGENDAIRE");
    }

    const pool = RECIPES_DB.filter(r => r.rarity === targetRarity);
    return pool[Math.floor(Math.random() * pool.length)] || RECIPES_DB[0];
}

function openBoosterPack() {
    if (playerState.packsAvailable < 1) return;

    playerState.packsAvailable -= 1;
    playerState.mythicPity += 1;
    playerState.legendaryPity += 1;

    // 5 cartes générées (1 carte garantie Épique ou mieux)
    const cards = [];
    cards.push(rollSingleCard(true));
    for (let i = 0; i < 4; i++) {
        cards.push(rollSingleCard(false));
    }

    cards.forEach(card => {
        if (card.rarity === "MYTHIC") playerState.mythicPity = 0;
        if (card.rarity === "LEGENDAIRE") playerState.legendaryPity = 0;
        if (!playerState.unlockedCards.includes(card.id)) {
            playerState.unlockedCards.push(card.id);
        }
    });

    saveState();
    showRevealModal(cards);
}

// ==========================================
// 7. AFFICHAGE MODAL DES 5 CARTES
// ==========================================
function showRevealModal(cards) {
    const modal = document.getElementById("packRevealModal");
    const grid = document.getElementById("cardsRevealGrid");
    if (!modal || !grid) return;

    grid.innerHTML = "";
    modal.classList.add("active");

    cards.forEach((card, idx) => {
        const cardElem = document.createElement("div");
        cardElem.className = `gacha-reveal-card rarity-${card.rarity.toLowerCase()}`;
        cardElem.style.animationDelay = `${idx * 0.1}s`;

        cardElem.innerHTML = `
            <div class="card-img-box">
                <img src="${card.image}" alt="${card.title}">
                <span class="card-rarity-pill">${card.rarity}</span>
            </div>
            <div class="card-details">
                <div>
                    <span class="card-origin-tag">${card.origin}</span>
                    <h3>${card.title}</h3>
                    <p class="card-quote">"${card.quote}"</p>
                </div>
                <div class="card-stats">
                    <span>+${card.toques} Toques</span>
                    <span>${card.prepTime}</span>
                </div>
            </div>
        `;

        grid.appendChild(cardElem);

        setTimeout(() => {
            AudioEngine.playReveal(card.rarity);
        }, idx * 120 + 80);
    });
}

function closeRevealModal() {
    const modal = document.getElementById("packRevealModal");
    if (modal) modal.classList.remove("active");
}

// ==========================================
// 8. CARTE 3D EN VEDETTE
// ==========================================
function setup3DCard() {
    const card = document.getElementById("floatingPreviewCard");
    const scene = document.getElementById("cardScene");
    if (!card || !scene) return;

    const rateUps = getDailyRateUps();
    const showcase = rateUps.mythic;

    const img = card.querySelector(".showcase-img-wrap img");
    const title = card.querySelector(".showcase-body h3");
    const quote = card.querySelector(".showcase-quote");
    const origin = card.querySelector(".showcase-origin-tag");
    const toques = card.querySelector(".showcase-footer strong");

    if (img) img.src = showcase.image;
    if (title) title.textContent = showcase.title;
    if (quote) quote.textContent = `"${showcase.quote}"`;
    if (origin) origin.textContent = showcase.origin;
    if (toques) toques.textContent = `+${showcase.toques} Toques`;

    scene.addEventListener("mousemove", (e) => {
        const rect = scene.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        card.style.transform = `perspective(1000px) rotateX(${-(y / (rect.height / 2)) * 12}deg) rotateY(${(x / (rect.width / 2)) * 12}deg)`;
    });

    scene.addEventListener("mouseleave", () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    });
}

function renderRateUpList() {
    const container = document.getElementById("rateUpCardsContainer");
    if (!container) return;

    const rateUps = getDailyRateUps();
    container.innerHTML = "";

    const m = rateUps.mythic;
    const mCard = document.createElement("div");
    mCard.className = "rateup-item mythic-highlight";
    mCard.innerHTML = `
        <img src="${m.image}" alt="${m.title}">
        <div class="rateup-info">
            <span class="card-origin-tag">${m.origin}</span>
            <h4>${m.title}</h4>
            <p>+${m.toques} Toques d'or</p>
        </div>
        <div class="rateup-boost-tag">+${m.boostPercent}% RATE</div>
    `;
    container.appendChild(mCard);

    rateUps.legendaries.forEach(leg => {
        const legCard = document.createElement("div");
        legCard.className = "rateup-item leg-item";
        legCard.innerHTML = `
            <img src="${leg.image}" alt="${leg.title}">
            <div class="rateup-info">
                <span class="card-origin-tag">${leg.origin}</span>
                <h4>${leg.title}</h4>
                <p>+${leg.toques} Toques</p>
            </div>
            <div class="rateup-boost-tag">+${leg.boostPercent}%</div>
        `;
        container.appendChild(legCard);
    });
}

// ==========================================
// 9. LIVRE DE RECETTES (recettes.html)
// ==========================================
function renderRecipeBook() {
    const grid = document.getElementById("recipeBookGrid");
    const countDisplay = document.getElementById("unlockedCount");
    if (!grid) return;

    grid.innerHTML = "";
    if (countDisplay) {
        countDisplay.textContent = `${playerState.unlockedCards.length} / ${RECIPES_DB.length}`;
    }

    RECIPES_DB.forEach(recipe => {
        const isUnlocked = playerState.unlockedCards.includes(recipe.id);
        const card = document.createElement("div");
        card.className = `recipe-collection-card ${isUnlocked ? 'unlocked' : 'locked'} rarity-${recipe.rarity.toLowerCase()}`;

        if (isUnlocked) {
            card.innerHTML = `
                <img src="${recipe.image}" alt="${recipe.title}">
                <div class="card-content">
                    <span class="card-origin-tag">${recipe.origin}</span>
                    <h3>${recipe.title}</h3>
                    <p class="recipe-quote">"${recipe.quote}"</p>
                    <a href="cuisine.html?id=${recipe.id}" class="cook-action-btn">CUISINER CE PLAT</a>
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="card-content">
                    <h3>RECETTE VERROUILLÉE</h3>
                    <p>À débloquer dans les tirages de booster.</p>
                </div>
            `;
        }
        grid.appendChild(card);
    });
}

// ==========================================
// 10. POSTE DE CUISINE (cuisine.html)
// ==========================================
let currentRecipe = null;
let currentStep = 0;

function initCookingStation() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || playerState.unlockedCards[0] || "c1";
    currentRecipe = RECIPES_DB.find(r => r.id === id) || RECIPES_DB[0];

    const title = document.getElementById("stationTitle");
    const origin = document.getElementById("stationOrigin");
    const img = document.getElementById("stationImg");
    const ingList = document.getElementById("stationIngList");

    if (title) title.textContent = currentRecipe.title;
    if (origin) origin.textContent = currentRecipe.origin;
    if (img) img.src = currentRecipe.image;

    if (ingList) {
        ingList.innerHTML = "";
        currentRecipe.ingredients.forEach(ing => {
            const li = document.createElement("li");
            li.textContent = ing;
            ingList.appendChild(li);
        });
    }

    currentStep = 0;
    renderStep();
}

function renderStep() {
    const container = document.getElementById("stepContainer");
    const prog = document.getElementById("stationProgress");
    if (!container || !currentRecipe) return;

    const total = currentRecipe.steps.length;
    if (prog) prog.style.width = `${(currentStep / total) * 100}%`;

    if (currentStep >= total) {
        playerState.toques += currentRecipe.toques;
        playerState.cookedCount += 1;
        saveState();

        container.innerHTML = `
            <div style="text-align: center; padding: 24px;">
                <h2 style="color: #22c55e; margin-bottom: 10px;">RECETTE TERMINÉE AVEC SUCCÈS !</h2>
                <p>Vous gagnez +${currentRecipe.toques} Toques d'Or.</p>
                <button class="confirm-pack-btn" style="margin-top: 18px;" onclick="initCookingStation()">REFAIRE CE PLAT</button>
            </div>
        `;
        return;
    }

    const step = currentRecipe.steps[currentStep];
    container.innerHTML = `
        <div style="background: #161c2b; padding: 24px; border-radius: 12px; border: 1px solid #232a3d;">
            <span style="color: #fbbf24; font-size: 12px; font-weight: 800;">ÉTAPE ${currentStep + 1} / ${total}</span>
            <p style="font-size: 15px; margin: 12px 0 20px 0; color: #f8fafc;">${step.desc}</p>
            <button class="gacha-pull-btn" style="max-width: 100%;" onclick="advanceStep()">EXÉCUTER LE GESTE</button>
        </div>
    `;
}

function advanceStep() {
    AudioEngine.playFlip();
    currentStep++;
    renderStep();
}

// ==========================================
// 11. UI GLOBALE & INITIALISATION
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
    updateStamina();
    setInterval(updateStamina, 1000);

    renderRateUpList();
    setup3DCard();
    renderRecipeBook();

    if (window.location.pathname.includes("cuisine.html")) {
        initCookingStation();
    }

    updateGlobalUI();

    const openBtn = document.getElementById("openPackBtn");
    if (openBtn) openBtn.addEventListener("click", openBoosterPack);

    const closeBtn = document.getElementById("closeModalBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeRevealModal);
});
