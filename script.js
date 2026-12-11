/* ==========================================================================
   GEORGIUS KITCHEN - MOTEUR GLOBAL & GESTIONNAIRE DE COMPTES PERMANENT
   ========================================================================== */

// CLÉS DE STOCKAGE LOCAL
const STORAGE_KEYS = {
    ACCOUNTS: 'gk_accounts_v2',
    ACTIVE_SESSION: 'gk_session_active_v2',
    LEGACY_USERS: 'gk_users',
    LEGACY_SESSION: 'gk_current_user',
    GUILDS: 'gk_guilds_v1',
    TRADES: 'gk_trades_v1'
};

const CRYPTO_SALT = "GEORGIUS_KITCHEN_SALT_KEY_2025_SECURE";

// ==========================================================================
// 1. BASE DE DONNÉES CULINAIRE (30 RECETTES AUTHENTIQUES)
// ==========================================================================
const RECIPES_DATABASE = [
    // 🇫🇷 FRANCE (6)
    { id: "c1", name: "Crêpes Suzette", country: "France", rarity: "common", prepTime: "25 min", calories: "320 kcal", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80", description: "Fines crêpes au beurre d'orange et flambées au Grand Marnier." },
    { id: "c2", name: "Soupe à l'Oignon", country: "France", rarity: "common", prepTime: "45 min", calories: "290 kcal", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80", description: "Oignons caramélisés mijotés dans un bouillon gratiné au comté." },
    { id: "c3", name: "Ratatouille Provençale", country: "France", rarity: "rare", prepTime: "50 min", calories: "210 kcal", image: "https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?auto=format&fit=crop&w=600&q=80", description: "Mijoté savoureux de légumes du soleil, thym et huile d'olive." },
    { id: "c4", name: "Magret de Canard Rôti", country: "France", rarity: "epic", prepTime: "30 min", calories: "540 kcal", image: "https://images.unsplash.com/photo-1514944298352-7b6426ba8c89?auto=format&fit=crop&w=600&q=80", description: "Filet de canard poêlé à peau croustillante avec réduction au miel." },
    { id: "c5", name: "Bœuf Bourguignon", country: "France", rarity: "legendary", prepTime: "3h 30m", calories: "680 kcal", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80", description: "Plat mijoté traditionnel au vin de Bourgogne, lardons et carottes." },
    { id: "c6", name: "Tournedos Rossini Mythique", country: "France", rarity: "mythic", prepTime: "40 min", calories: "820 kcal", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", description: "Cœur de filet de bœuf surmonté d'un foie gras poêlé et de lamelles de truffe noire." },

    // 🇮🇹 ITALIE (6)
    { id: "c7", name: "Bruschetta al Pomodoro", country: "Italie", rarity: "common", prepTime: "15 min", calories: "180 kcal", image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=600&q=80", description: "Pain de campagne toasté, tomates fraîches, basilic et huile d'olive." },
    { id: "c8", name: "Tiramisu Traditionnel", country: "Italie", rarity: "rare", prepTime: "30 min", calories: "420 kcal", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80", description: "Biscuits savoiardi imbibés d'expresso corsé et crème mascarpone." },
    { id: "c9", name: "Pizza Margherita DOP", country: "Italie", rarity: "rare", prepTime: "25 min", calories: "650 kcal", image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=600&q=80", description: "Tomates San Marzano, mozzarella fior di latte et basilic frais." },
    { id: "c10", name: "Spaghetti alla Carbonara", country: "Italie", rarity: "epic", prepTime: "20 min", calories: "590 kcal", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=600&q=80", description: "Recette romaine pure au guanciale croustillant, pecorino et jaunes d'œufs." },
    { id: "c11", name: "Risotto ai Funghi Porcini", country: "Italie", rarity: "legendary", prepTime: "35 min", calories: "510 kcal", image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=600&q=80", description: "Riz Carnaroli crémeux nappé de cèpes poêlés et parmesan vieilli 24 mois." },
    { id: "c12", name: "Tagliolini au Tartuffo Bianco", country: "Italie", rarity: "mythic", prepTime: "25 min", calories: "620 kcal", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80", description: "Pâtes fraîches enrobées d'un beurre d'alpage et de truffe blanche d'Alba râpée." },

    // 🇯🇵 JAPON (6)
    { id: "c13", name: "Yakitori de Poulet", country: "Japon", rarity: "common", prepTime: "20 min", calories: "260 kcal", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80", description: "Brochettes grillées glacées avec une sauce tare sucrée-salée." },
    { id: "c14", name: "Gyoza Porc et Ciboulette", country: "Japon", rarity: "common", prepTime: "35 min", calories: "310 kcal", image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80", description: "Raviolis croustillants d'un côté et fondants à la vapeur de l'autre." },
    { id: "c15", name: "Plateau Sushi & Sashimi", country: "Japon", rarity: "rare", prepTime: "40 min", calories: "450 kcal", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80", description: "Saumon d'Islande et thon rouge coupés au couteau sur riz vinaigré." },
    { id: "c16", name: "Tempura Impériale", country: "Japon", rarity: "epic", prepTime: "30 min", calories: "480 kcal", image: "https://images.unsplash.com/photo-1581184953963-d15972933db1?auto=format&fit=crop&w=600&q=80", description: "Gambas et légumes enrobés d'une pâte à beignet ultra légère et croustillante." },
    { id: "c17", name: "Ramen Tonkotsu Spécial", country: "Japon", rarity: "legendary", prepTime: "12h", calories: "750 kcal", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80", description: "Bouillon d'os de porc mijoté 12h, tranches de chashu et œuf ajitsuke coulant." },
    { id: "c18", name: "Bœuf de Wagyu A5 Sublime", country: "Japon", rarity: "mythic", prepTime: "15 min", calories: "910 kcal", image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80", description: "Viande de Kobe marbrée saisie à la perfection, qui fond littéralement en bouche." },

    // 🇲🇽 MEXIQUE (6)
    { id: "c19", name: "Guacamole & Totopos", country: "Mexique", rarity: "common", prepTime: "10 min", calories: "230 kcal", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80", description: "Avocats écrasés, coriandre fraîche, piment jalapeño et jus de lime." },
    { id: "c20", name: "Churros con Chocolate", country: "Mexique", rarity: "rare", prepTime: "25 min", calories: "390 kcal", image: "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?auto=format&fit=crop&w=600&q=80", description: "Beignets dorés à la cannelle accompagnés d'un chocolat chaud onctueux." },
    { id: "c21", name: "Tacos al Pastor", country: "Mexique", rarity: "rare", prepTime: "30 min", calories: "460 kcal", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80", description: "Porc mariné aux épices et à l'achiote, ananas rôti et oignon blanc." },
    { id: "c22", name: "Enchiladas Verdes", country: "Mexique", rarity: "epic", prepTime: "40 min", calories: "580 kcal", image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=600&q=80", description: "Tortillas farcies de poulet effiloché, nappées de sauce tomatillo et fromage." },
    { id: "c23", name: "Mole Poblano Impérial", country: "Mexique", rarity: "legendary", prepTime: "4h", calories: "720 kcal", image: "https://images.unsplash.com/photo-1505253758473-96b3d58f7300?auto=format&fit=crop&w=600&q=80", description: "Sauce sacrée aztèque associant piments séchés et cacao sur dinde fondante." },
    { id: "c24", name: "Carnitas de Michoacán", country: "Mexique", rarity: "mythic", prepTime: "5h", calories: "860 kcal", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80", description: "Porc confit lentement dans le saindoux avec écorces d'oranges amères." },

    // 🇮🇳 INDE (6)
    { id: "c25", name: "Samosas aux Légumes", country: "Inde", rarity: "common", prepTime: "35 min", calories: "210 kcal", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80", description: "Chaussons croustillants garnis de pommes de terre, petits pois et cumin." },
    { id: "c26", name: "Cheese Naan Fait Maison", country: "Inde", rarity: "common", prepTime: "20 min", calories: "310 kcal", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", description: "Pain traditionnel levé cuit contre la paroi du four et fourré au fromage." },
    { id: "c27", name: "Poulet Tikka Masala", country: "Inde", rarity: "rare", prepTime: "40 min", calories: "620 kcal", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", description: "Morceaux de poulet marinés et grillés dans une sauce épicée crémeuse." },
    { id: "c28", name: "Biryani Royal d'Agneau", country: "Inde", rarity: "epic", prepTime: "1h 15m", calories: "690 kcal", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", description: "Riz basmati au safran et morceaux d'agneau cuits à l'étouffée (dum pukht)." },
    { id: "c29", name: "Butter Chicken des Maharajas", country: "Inde", rarity: "legendary", prepTime: "50 min", calories: "740 kcal", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80", description: "Volaille tendre dans un velouté de tomates, beurre clarifié et fenugrec." },
    { id: "c30", name: "Grand Thali Divin des Rois", country: "Inde", rarity: "mythic", prepTime: "2h 30m", calories: "950 kcal", image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80", description: "Assortiment rituel de currys aux épices rares, chutney de mangue et douceurs." }
];

// ==========================================================================
// 2. MOTEUR DE PERSISTANCE, DE RÉCUPÉRATION ET DE MIGRATION DE COMPTES
// ==========================================================================

// Récupère l'ensemble des comptes avec migration rétrocompatible
function getAccountsMap() {
    let accounts = {};
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
        if (stored) {
            accounts = JSON.parse(stored);
        }
    } catch (e) {
        console.error("Erreur lecture comptes :", e);
    }

    // Migration des comptes créés sous les anciennes versions
    try {
        const legacyStored = localStorage.getItem(STORAGE_KEYS.LEGACY_USERS);
        if (legacyStored) {
            const legacyUsers = JSON.parse(legacyStored);
            Object.keys(legacyUsers).forEach(username => {
                if (!accounts[username]) {
                    accounts[username] = normalizeAccountObject(legacyUsers[username]);
                }
            });
            // Sauvegarde de la migration
            localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
        }
    } catch (e) {
        console.warn("Migration legacy passée");
    }

    // Assurer qu'au moins un compte par défaut existe si vide
    if (Object.keys(accounts).length === 0) {
        const defaultChef = createDefaultUserObject("Trinja77", "trinja@kitchen.com", "chef123");
        accounts["Trinja77"] = defaultChef;
        localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
    }

    return accounts;
}

// Assure qu'aucun champ n'est manquant dans un compte
function normalizeAccountObject(user) {
    if (!user) return createDefaultUserObject("Chef", "chef@kitchen.com", "123456");

    return {
        username: user.username || "Chef",
        email: user.email || `${user.username || 'chef'}@kitchen.com`,
        password: user.password || "123456",
        createdAt: user.createdAt || Date.now(),
        toques: Number.isInteger(user.toques) ? user.toques : 0,
        packsAvailable: (user.packsAvailable !== undefined) ? user.packsAvailable : 10,
        lastRefillTime: user.lastRefillTime || Date.now(),
        legendaryPity: user.legendaryPity || 0,
        mythicPity: user.mythicPity || 0,
        cookedCount: user.cookedCount || 0,
        tradesDoneCount: user.tradesDoneCount || 0,
        chosenCountry: user.chosenCountry || "France",
        countryBannerLockedUntil: user.countryBannerLockedUntil || 0,
        guildId: user.guildId || null,
        inventory: user.inventory || { "c1": 1, "c2": 1, "c7": 1 },
        unlockedCards: user.unlockedCards || ["c1", "c2", "c7"],
        favorites: Array.isArray(user.favorites) ? user.favorites : [],
        customTags: Array.isArray(user.customTags) ? user.customTags : ["Coups de cœur", "Plats mijotés", "À cuisiner"],
        recipeTags: user.recipeTags || {},
        completedQuests: Array.isArray(user.completedQuests) ? user.completedQuests : [],
        profileTitle: user.profileTitle || "Chef Étoilé",
        profileBio: user.profileBio || "Cuisinier passionné prêt à débloquer toutes les recettes !",
        profileAvatar: user.profileAvatar || "👨‍🍳",
        top5Cards: Array.isArray(user.top5Cards) ? user.top5Cards : [null, null, null, null, null],
        soundEnabled: (user.soundEnabled !== undefined) ? user.soundEnabled : true,
        soundVolume: (user.soundVolume !== undefined) ? user.soundVolume : 0.8
    };
}

function createDefaultUserObject(username, email, password) {
    return {
        username: username,
        email: email,
        password: password,
        createdAt: Date.now(),
        toques: 50,
        packsAvailable: 10,
        lastRefillTime: Date.now(),
        legendaryPity: 0,
        mythicPity: 0,
        cookedCount: 0,
        tradesDoneCount: 0,
        chosenCountry: "France",
        countryBannerLockedUntil: 0,
        guildId: null,
        inventory: { "c1": 2, "c2": 1, "c7": 1 },
        unlockedCards: ["c1", "c2", "c7"],
        favorites: ["c1"],
        customTags: ["Coups de cœur", "Plats mijotés", "À cuisiner"],
        recipeTags: { "c1": ["Coups de cœur"] },
        completedQuests: [],
        profileTitle: "Chef Étoilé",
        profileBio: "Cuisinier passionné en quête du festin ultime !",
        profileAvatar: "👨‍🍳",
        top5Cards: ["c1", null, null, null, null],
        soundEnabled: true,
        soundVolume: 0.8
    };
}

// Récupère l'utilisateur actuellement connecté
function getCurrentUser() {
    const accounts = getAccountsMap();
    let sessionUser = localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION);

    // Fallback ancien système de session
    if (!sessionUser) {
        sessionUser = localStorage.getItem(STORAGE_KEYS.LEGACY_SESSION);
    }

    // Si aucune session n'est définie, connecter automatiquement le premier compte
    if (!sessionUser || !accounts[sessionUser]) {
        sessionUser = Object.keys(accounts)[0];
        localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, sessionUser);
    }

    let user = accounts[sessionUser];
    user = normalizeAccountObject(user);
    
    // Calcul de la régénération d'énergie hors-ligne (1 booster par 10 minutes)
    calculateOfflineStamina(user);
    return user;
}

// Sauvegarde garantie immédiate (Ne perd JAMAIS les données)
function saveUserData(user) {
    if (!user || !user.username) return;
    
    const accounts = getAccountsMap();
    accounts[user.username] = user;

    // Enregistrement sur la clé principale et session
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
    localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, user.username);

    // Mise à jour de l'affichage dans toute la page
    updateSidebarUserDisplay(user);
}

// ==========================================================================
// 3. RÉGÉNÉRATION D'ÉNERGIE (10 BOOSTERS MAX - 10 MIN / RECHARGE)
// ==========================================================================
function calculateOfflineStamina(user) {
    const MAX_PACKS = 10;
    const REFILL_INTERVAL = 10 * 60 * 1000; // 10 minutes en ms
    const now = Date.now();

    if (user.packsAvailable < MAX_PACKS) {
        const timePassed = now - (user.lastRefillTime || now);
        const gainedPacks = Math.floor(timePassed / REFILL_INTERVAL);

        if (gainedPacks > 0) {
            user.packsAvailable = Math.min(MAX_PACKS, user.packsAvailable + gainedPacks);
            user.lastRefillTime = now - (timePassed % REFILL_INTERVAL);
            saveUserData(user);
        }
    } else {
        user.lastRefillTime = now;
    }
}

function updateStaminaDisplay() {
    const user = getCurrentUser();
    const countEl = document.getElementById('booster-count');
    const barEl = document.getElementById('booster-bar-fill');
    const timerEl = document.getElementById('booster-timer');

    if (!countEl) return;

    countEl.textContent = `${user.packsAvailable}/10`;
    if (barEl) {
        barEl.style.width = `${(user.packsAvailable / 10) * 100}%`;
    }

    if (user.packsAvailable >= 10) {
        if (timerEl) timerEl.textContent = 'Prêt';
    } else {
        const now = Date.now();
        const timePassed = now - (user.lastRefillTime || now);
        const timeLeft = Math.max(0, (10 * 60 * 1000) - timePassed);
        const mins = Math.floor(timeLeft / 60000);
        const secs = Math.floor((timeLeft % 60000) / 1000);
        if (timerEl) {
            timerEl.textContent = `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
        }
    }
}

// ==========================================================================
// 4. MOTEUR DE TIRAGE GACHA (AVEC GESTION DES DOUBLONS XN)
// ==========================================================================
function triggerGachaPull(bannerType, count) {
    const user = getCurrentUser();

    // Vérification de l'énergie Booster
    if (user.packsAvailable < count) {
        alert(`⚡ Vous n'avez pas assez de boosters ! Disponible : ${user.packsAvailable}/10. Recharge en cours.`);
        return;
    }

    // Déduction des boosters
    user.packsAvailable -= count;
    user.lastRefillTime = Date.now();

    const pulledCards = [];

    for (let i = 0; i < count; i++) {
        user.legendaryPity = (user.legendaryPity || 0) + 1;
        user.mythicPity = (user.mythicPity || 0) + 1;

        let guaranteedEpicPlus = (count === 10 && i === 9); // Le 10e tirage garantit au moins Epic
        const drawnCard = rollSingleCard(bannerType, user, guaranteedEpicPlus);

        // Réinitialisation de la Pity
        if (drawnCard.rarity === 'mythic') {
            user.mythicPity = 0;
            user.legendaryPity = 0;
        } else if (drawnCard.rarity === 'legendary') {
            user.legendaryPity = 0;
        }

        // Ajout à l'inventaire avec compteur de doublons
        if (!user.inventory) user.inventory = {};
        user.inventory[drawnCard.id] = (user.inventory[drawnCard.id] || 0) + 1;

        if (!user.unlockedCards.includes(drawnCard.id)) {
            user.unlockedCards.push(drawnCard.id);
        }

        pulledCards.push({
            card: drawnCard,
            countOwned: user.inventory[drawnCard.id]
        });
    }

    // Sauvegarde immédiate
    saveUserData(user);

    // Affichage des cartes dans la boîte de révélation
    displayRevealModal(pulledCards);
}

// Algorithme de tirage selon la bannière active
function rollSingleCard(bannerType, user, isGuaranteedEpicPlus) {
    let pool = RECIPES_DATABASE;

    // Filtrage exclusif pour la Bannière Pays
    if (bannerType === 'pays') {
        const country = user.chosenCountry || 'France';
        const filtered = RECIPES_DATABASE.filter(r => r.country.toLowerCase() === country.toLowerCase());
        if (filtered.length > 0) pool = filtered;
    }

    // Pity Mythique absolue (120)
    if (user.mythicPity >= 120) {
        const mythics = pool.filter(r => r.rarity === 'mythic');
        if (mythics.length > 0) return getRandomFromArray(mythics);
    }

    // Pity Légendaire absolue (40)
    if (user.legendaryPity >= 40) {
        const legendaries = pool.filter(r => r.rarity === 'legendary' || r.rarity === 'mythic');
        if (legendaries.length > 0) return getRandomFromArray(legendaries);
    }

    const rand = Math.random() * 100;
    let selectedRarity = 'common';

    if (bannerType === 'guilde') {
        // Taux spéciaux Bannière de Guilde
        if (rand < 1.0) selectedRarity = 'mythic';
        else if (rand < 6.0) selectedRarity = 'legendary';
        else if (rand < 20.0) selectedRarity = 'epic';
        else if (rand < 55.0) selectedRarity = 'rare';
        else selectedRarity = 'common';
    } else {
        // Taux standards Bannière Mondiale & Pays
        if (rand < 0.3) selectedRarity = 'mythic';
        else if (rand < 2.0) selectedRarity = 'legendary';
        else if (rand < 10.0) selectedRarity = 'epic';
        else if (rand < 35.0) selectedRarity = 'rare';
        else selectedRarity = 'common';
    }

    // Garantie Épique minimum sur le 10e pack
    if (isGuaranteedEpicPlus && (selectedRarity === 'common' || selectedRarity === 'rare')) {
        selectedRarity = 'epic';
    }

    let candidates = pool.filter(r => r.rarity === selectedRarity);
    if (candidates.length === 0) candidates = pool; // Fallback sécurisé

    return getRandomFromArray(candidates);
}

function getRandomFromArray(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// ==========================================================================
// 5. AFFICHAGE DE LA RÉVÉLATION DU GACHA (AVEC BADGE XN SOUS LA RARETÉ)
// ==========================================================================
function displayRevealModal(pulledCards) {
    const modal = document.getElementById('reveal-modal');
    const container = document.getElementById('reveal-cards-container');
    if (!modal || !container) return;

    container.innerHTML = pulledCards.map(item => {
        const c = item.card;
        const count = item.countOwned;
        return `
            <div class="pulled-card ${c.rarity}">
                <span class="badge-rarity-tag" style="background: var(--${c.rarity}-color, #ffd54f); color: #000;">
                    ${c.rarity.toUpperCase()}
                </span>
                <span class="badge-duplicate-count">x${count}</span>
                <img src="${c.image}" alt="${c.name}" class="pulled-card-img">
                <div class="pulled-card-info">
                    <div class="pulled-card-name">${c.name}</div>
                    <div class="pulled-card-country">${c.country}</div>
                </div>
            </div>
        `;
    }).join('');

    modal.style.display = 'flex';
}

// ==========================================================================
// 6. SYNCHRONISATION DE L'INTERFACE UTILISATEUR
// ==========================================================================
function updateSidebarUserDisplay(user) {
    const nameEl = document.getElementById('sidebar-username');
    const toquesEl = document.getElementById('sidebar-toques');
    const topToquesEl = document.getElementById('top-toques');
    const avatarEl = document.getElementById('sidebar-avatar');

    if (nameEl) nameEl.textContent = user.username;
    if (toquesEl) toquesEl.textContent = user.toques;
    if (topToquesEl) topToquesEl.textContent = user.toques;
    if (avatarEl && user.profileAvatar) avatarEl.textContent = user.profileAvatar;

    // Mise à jour des jauges de Pity sur la page d'accueil
    const legVal = document.getElementById('pity-leg-val');
    const legFill = document.getElementById('pity-leg-fill');
    const mythVal = document.getElementById('pity-myth-val');
    const mythFill = document.getElementById('pity-myth-fill');

    if (legVal) legVal.textContent = user.legendaryPity || 0;
    if (legFill) legFill.style.width = Math.min(100, ((user.legendaryPity || 0) / 40) * 100) + '%';

    if (mythVal) mythVal.textContent = user.mythicPity || 0;
    if (mythFill) mythFill.style.width = Math.min(100, ((user.mythicPity || 0) / 120) * 100) + '%';
}

// Déconnexion propre
function logout() {
    if (confirm("Voulez-vous vraiment vous déconnecter de Georgius Kitchen ?")) {
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
        window.location.href = "login.html";
    }
}

// ==========================================================================
// 7. INITIALISATION GLOBALE AUTOMATIQUE AU CHARGEMENT DE LA PAGE
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const user = getCurrentUser();
    updateSidebarUserDisplay(user);
    updateStaminaDisplay();
    setInterval(updateStaminaDisplay, 1000);

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
});
