/**
 * GEORGIUS KITCHEN - MOTEUR RPG, GACHA, PROFIL & GESTION DES COMPTES
 */

// ==========================================
// 1. SYSTÈME D'AUTHENTIFICATION & SESSIONS
// ==========================================
const GK_STORAGE_USERS_KEY = 'gk_accounts_v2';
const GK_STORAGE_ACTIVE_KEY = 'gk_session_active_v2';
const GK_LEGACY_KEY = 'gk_chef_v9';

const GK_AUTH = {
  getUsersDB() {
    try {
      return JSON.parse(localStorage.getItem(GK_STORAGE_USERS_KEY)) || {};
    } catch (e) {
      return {};
    }
  },

  saveUsersDB(db) {
    localStorage.setItem(GK_STORAGE_USERS_KEY, JSON.stringify(db));
  },

  getActiveUsername() {
    return localStorage.getItem(GK_STORAGE_ACTIVE_KEY);
  },

  getActiveUser() {
    const username = this.getActiveUsername();
    if (!username) return null;
    const db = this.getUsersDB();
    return db[username.toLowerCase()] || null;
  },

  login(username, password) {
    const db = this.getUsersDB();
    const key = username.trim().toLowerCase();
    const account = db[key];

    if (!account) {
      return { success: false, message: "Nom de Chef introuvable." };
    }

    if (account.password !== password) {
      return { success: false, message: "Mot de passe incorrect." };
    }

    localStorage.setItem(GK_STORAGE_ACTIVE_KEY, account.username);
    return { success: true, account };
  },

  register(username, password, avatar = '👨‍🍳') {
    const db = this.getUsersDB();
    const key = username.trim().toLowerCase();

    if (db[key]) {
      return { success: false, message: "Ce nom de Chef est déjà réservé !" };
    }

    // Récupération de l'ancien état si existant pour migration automatique
    let startingState = null;
    try {
      const oldRaw = localStorage.getItem(GK_LEGACY_KEY);
      if (oldRaw) {
        startingState = JSON.parse(oldRaw);
      }
    } catch (e) {}

    const newProfileState = startingState || {
      toques: 0,
      unlockedCards: ['c1', 'c2'],
      packsAvailable: 10,
      lastRefillTime: Date.now(),
      legendaryPity: 0,
      mythicPity: 0,
      cookedCount: 0,
      favorites: [],
      customTags: ['Coups de cœur', 'Plats mijotés', 'À cuisiner'],
      recipeTags: {},
      completedQuests: [],
      // Profil & Classements
      profileTitle: 'Chef Étoilé',
      profileBio: '« La gastronomie est l\'art d\'utiliser la nourriture pour créer le bonheur. »',
      profileBanner: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80',
      profileAvatar: avatar || '👨‍🍳',
      top5Cards: [null, null, null, null, null],
      customRankings: [],
      // Préférences & Paramètres
      soundEnabled: true,
      soundVolume: 0.8,
      rareFanfare: true,
      vfxEnabled: true,
      cardTilt: true,
      perfMode: false,
      recipesPerPage: 8,
      hideLockedByDefault: false,
      gachaSpeed: 'normal',
      autoReveal: false,
      pityWarning: true
    };

    db[key] = {
      username: username.trim(),
      password: password,
      avatar: avatar || '👨‍🍳',
      createdAt: Date.now(),
      state: newProfileState
    };

    this.saveUsersDB(db);
    localStorage.setItem(GK_STORAGE_ACTIVE_KEY, username.trim());
    return { success: true, account: db[key] };
  },

  logout() {
    localStorage.removeItem(GK_STORAGE_ACTIVE_KEY);
    window.location.replace('login.html');
  },

  enforcePageGuard() {
    const pathname = window.location.pathname;
    const isLoginPage = pathname.endsWith('login.html') || pathname.endsWith('/login');
    const active = this.getActiveUser();

    // Redirige vers login si non connecté et hors de la page login
    if (!active && !isLoginPage) {
      window.location.replace('login.html');
      return false;
    }
    // Redirige vers index si déjà connecté et sur la page login
    if (active && isLoginPage) {
      window.location.replace('index.html');
      return false;
    }
    return true;
  }
};

// Vérification stricte au chargement immédiat du script
GK_AUTH.enforcePageGuard();

// ==========================================
// 2. BASE DE DONNÉES DES RECETTES MONDIALES
// ==========================================
const RECIPES_DB = [
  // MYTHIQUE (Rouge Néon)
  {
    id: "m1",
    name: "Bœuf Wellington Royal",
    country: "Royaume-Uni / France",
    flag: "🇬🇧",
    rarity: "MYTHIC",
    stars: 5,
    cookTime: "50 min",
    toquesReward: 350,
    ingredients: ["Filet de Bœuf", "Pâte Feuilletée", "Duxelles de Champignons", "Foie Gras", "Prosciutto"],
    description: "Le summum de l'art culinaire : un filet de bœuf tendre enrobé de duxelles et d'une pâte feuilletée croustillante dorée à l'œuf.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m2",
    name: "Canard Laqué Impérial de Pékin",
    country: "Chine",
    flag: "🇨🇳",
    rarity: "MYTHIC",
    stars: 5,
    cookTime: "60 min",
    toquesReward: 380,
    ingredients: ["Canard Entier", "Miel de Fleurs", "Cinq-Épices", "Sauce Hoisin", "Galettes Fines"],
    description: "Peau caramélisée ultra-croustillante, chair fondante, servi avec ses crêpes fines vapeur et sa sauce douce.",
    image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m3",
    name: "Bœuf Wagyu A5 de Kobe Grillé",
    country: "Japon",
    flag: "🇯🇵",
    rarity: "MYTHIC",
    stars: 5,
    cookTime: "25 min",
    toquesReward: 420,
    ingredients: ["Wagyu A5 Kobe", "Sel de Mer Maldon", "Wasabi Frais Râpé", "Sauce Soja Vieillie"],
    description: "Le marbrage parfait offrant un goût beurré incomparable qui fond instantanément sous le palais.",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },

  // LEGENDAIRE (Ambre Doré)
  {
    id: "l1",
    name: "Tacos de Birria de Res",
    country: "Mexique",
    flag: "🇲🇽",
    rarity: "LEGENDAIRE",
    stars: 4,
    cookTime: "40 min",
    toquesReward: 180,
    ingredients: ["Bœuf Braisé", "Piments Guajillo & Ancho", "Tortillas de Maïs", "Fromage Oaxaca", "Consommé"],
    description: "Tacos dorés et croustillants trempés dans un consommé d'épices riche, garnis de fromage fondant et d'oignons frais.",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "l2",
    name: "Biryani d'Agneau d'Hyderabad",
    country: "Inde",
    flag: "🇮🇳",
    rarity: "LEGENDAIRE",
    stars: 4,
    cookTime: "45 min",
    toquesReward: 195,
    ingredients: ["Riz Basmati Safran", "Gigot d'Agneau", "Oignons Frits", "Cardamome & Cannelle", "Raita"],
    description: "Riz basmati cuit à l'étouffée (Dum) avec un agneau mariné aux épices envoûtantes et au safran royal.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "l3",
    name: "Tajine d'Agneau aux Pruneaux & Amandes",
    country: "Maroc",
    flag: "🇲🇦",
    rarity: "LEGENDAIRE",
    stars: 4,
    cookTime: "45 min",
    toquesReward: 175,
    ingredients: ["Épaule d'Agneau", "Pruneaux Caramélisés", "Amandes Grillées", "Ras el Hanout", "Sésame"],
    description: "Un mijoté sucré-salé emblématique dans son plat en terre cuite, aux arômes de cannelle et de miel.",
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "l4",
    name: "Ceviche Clasico de Bar Sauvage",
    country: "Pérou",
    flag: "🇵🇪",
    rarity: "LEGENDAIRE",
    stars: 4,
    cookTime: "20 min",
    toquesReward: 160,
    ingredients: ["Bar Sauvage Frais", "Leche de Tigre", "Aji Amarillo", "Patate Douce", "Maïs Choclo"],
    description: "Poisson cru ultra-frais mariné minute dans le jus de lime acidulé, piment péruvien et coriandre.",
    image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=800&q=80"
  },

  // EPIQUE (Violet)
  {
    id: "e1",
    name: "Ramen Tonkotsu Crémeux",
    country: "Japon",
    flag: "🇯🇵",
    rarity: "EPIC",
    stars: 3,
    cookTime: "30 min",
    toquesReward: 90,
    ingredients: ["Bouillon Porc 12h", "Nouilles Ramen", "Chashu Rôti", "Œuf Ajitsuke", "Huile Noire d'Ail"],
    description: "Bouillon blanc soyeux et dense, nouilles fraîches fermes et poitrine de porc caramélisée fondante.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "e2",
    name: "Pad Thaï aux Crevettes Royales",
    country: "Thaïlande",
    flag: "🇹🇭",
    rarity: "EPIC",
    stars: 3,
    cookTime: "20 min",
    toquesReward: 85,
    ingredients: ["Nouilles de Riz", "Crevettes Tigrées", "Sauce Tamarin", "Tofu Frit", "Cacahuètes Concassées"],
    description: "Un sauté au wok équilibré entre acidité du tamarin, douceur du sucre de palme et croquant des cacahuètes.",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "e3",
    name: "Bœuf Bourguignon Traditionnel",
    country: "France",
    flag: "🇫🇷",
    rarity: "EPIC",
    stars: 3,
    cookTime: "35 min",
    toquesReward: 95,
    ingredients: ["Paleron de Bœuf", "Pinot Noir de Bourgogne", "Lardons Fumés", "Petits Oignons", "Carottes"],
    description: "La grande tradition française : viande mijotée lentement dans une réduction de vin rouge et aromates.",
    image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "e4",
    name: "Baklava Pistache & Miel d'Anatolie",
    country: "Turquie",
    flag: "🇹🇷",
    rarity: "EPIC",
    stars: 3,
    cookTime: "30 min",
    toquesReward: 90,
    ingredients: ["Pâte Filo Pur Beurre", "Pistaches Vertes de Gaziantep", "Sirop de Sucre & Citron", "Eau de Rose"],
    description: "Feuilletage doré croustillant imbibé d'un sirop parfumé et généreusement garni de pistaches vertes.",
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80"
  },

  // RARE (Bleu)
  {
    id: "r1",
    name: "Shakshuka aux Poivrons & Feta",
    country: "Moyen-Orient",
    flag: "🇹🇳",
    rarity: "RARE",
    stars: 2,
    cookTime: "15 min",
    toquesReward: 45,
    ingredients: ["Œufs Pochés", "Tomates Mûres", "Poivrons Grillés", "Cumin & Paprika", "Feta Émiettée"],
    description: "Œufs coulants pochés dans une compotée de tomates et poivrons relevée au cumin.",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "r2",
    name: "Poulet Tikka Masala Onctueux",
    country: "Inde / Royaume-Uni",
    flag: "🇮🇳",
    rarity: "RARE",
    stars: 2,
    cookTime: "20 min",
    toquesReward: 50,
    ingredients: ["Blancs de Poulet Marinés", "Sauce Tomate Crémée", "Garam Masala", "Gingembre", "Coriandre"],
    description: "Morceaux de poulet grillés au tandoor nappés d'une sauce riche, tomatée et délicatement épicée.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
  },

  // COMMUN (Gris)
  {
    id: "c1",
    name: "Guacamole Artisanal au Molcajete",
    country: "Mexique",
    flag: "🇲🇽",
    rarity: "COMMUN",
    stars: 1,
    cookTime: "8 min",
    toquesReward: 20,
    ingredients: ["Avocats Hass Mûrs", "Jus de Lime", "Coriandre Fraîche", "Oignon Blanc", "Piment Jalapeño"],
    description: "Avocat écrasé minute au mortier en pierre volcanique avec lime, sel de mer et coriandre.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "c2",
    name: "Spaghetti Cacio e Pepe",
    country: "Italie",
    flag: "🇮🇹",
    rarity: "COMMUN",
    stars: 1,
    cookTime: "10 min",
    toquesReward: 25,
    ingredients: ["Spaghetti Bronze", "Pecorino Romano AOP", "Poivre Noir Torréfié", "Eau Emulsionnée"],
    description: "L'élégance de la simplicité romaine : une crème onctueuse obtenue uniquement avec le fromage et l'eau des pâtes.",
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281721?auto=format&fit=crop&w=800&q=80"
  }
];

// ==========================================
// 3. ÉTAT DU JOUEUR & SYNCHRONISATION
// ==========================================
const MAX_PACKS = 10;
const REFILL_INTERVAL = 10 * 60 * 1000; // 1 pack toutes les 10 minutes
const PITY_LEGENDARY_MAX = 40;
const PITY_MYTHIC_MAX = 120;

let gkState = {
  toques: 0,
  unlockedCards: ['c1', 'c2'],
  packsAvailable: 10,
  lastRefillTime: Date.now(),
  legendaryPity: 0,
  mythicPity: 0,
  cookedCount: 0,
  favorites: [],
  customTags: ['Coups de cœur', 'Plats mijotés', 'À cuisiner'],
  recipeTags: {},
  completedQuests: [],
  // Profil & Classements
  profileTitle: 'Chef Étoilé',
  profileBio: '« La gastronomie est l\'art d\'utiliser la nourriture pour créer le bonheur. »',
  profileBanner: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80',
  profileAvatar: '👨‍🍳',
  top5Cards: [null, null, null, null, null],
  customRankings: [],
  // Préférences & Paramètres
  soundEnabled: true,
  soundVolume: 0.8,
  rareFanfare: true,
  vfxEnabled: true,
  cardTilt: true,
  perfMode: false,
  recipesPerPage: 8,
  hideLockedByDefault: false,
  gachaSpeed: 'normal',
  autoReveal: false,
  pityWarning: true
};

function loadActiveUserState() {
  const account = GK_AUTH.getActiveUser();
  if (!account) return;
  if (account.state) {
    gkState = Object.assign({}, gkState, account.state);
  }
  recalcPackRefill();
}

function saveActiveUserState() {
  const username = GK_AUTH.getActiveUsername();
  if (!username) return;

  const db = GK_AUTH.getUsersDB();
  const key = username.toLowerCase();
  if (db[key]) {
    db[key].state = gkState;
    GK_AUTH.saveUsersDB(db);
  }
}

function recalcPackRefill() {
  if (gkState.packsAvailable >= MAX_PACKS) {
    gkState.lastRefillTime = Date.now();
    return;
  }
  const now = Date.now();
  const elapsed = now - (gkState.lastRefillTime || now);
  const packsToAdd = Math.floor(elapsed / REFILL_INTERVAL);

  if (packsToAdd > 0) {
    gkState.packsAvailable = Math.min(MAX_PACKS, gkState.packsAvailable + packsToAdd);
    gkState.lastRefillTime = now - (elapsed % REFILL_INTERVAL);
    saveActiveUserState();
  }
}

// ==========================================
// 4. MOTEUR AUDIO (Web Audio API)
// ==========================================
const GK_AUDIO = {
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  },
  playBoosterOpen() {
    if (!gkState.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const vol = (gkState.soundVolume !== undefined ? gkState.soundVolume : 0.8) * 0.3;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.linearRampToValueAtTime(0.01, now + 0.35);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  },
  playCardFlip(rarity = 'COMMUN') {
    if (!gkState.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const baseVol = (gkState.soundVolume !== undefined ? gkState.soundVolume : 0.8) * 0.25;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    let freq = 350;
    if (rarity === 'RARE') freq = 520;
    if (rarity === 'EPIC') freq = 680;
    if (rarity === 'LEGENDAIRE') freq = 880;
    if (rarity === 'MYTHIC') freq = 1200;

    osc.type = rarity === 'MYTHIC' || rarity === 'LEGENDAIRE' ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.25);
    gain.gain.setValueAtTime(baseVol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }
};

// ==========================================
// 5. GACHA & QUOTAS INDÉPENDANTS
// ==========================================
function rollSingleCard(forceEpicOrBetter = false) {
  gkState.legendaryPity++;
  gkState.mythicPity++;

  // Pity Mythique
  if (gkState.mythicPity >= PITY_MYTHIC_MAX) {
    gkState.mythicPity = 0;
    const mythics = RECIPES_DB.filter(r => r.rarity === 'MYTHIC');
    return mythics[Math.floor(Math.random() * mythics.length)];
  }

  // Pity Légendaire
  if (gkState.legendaryPity >= PITY_LEGENDARY_MAX) {
    gkState.legendaryPity = 0;
    const legendaries = RECIPES_DB.filter(r => r.rarity === 'LEGENDAIRE');
    return legendaries[Math.floor(Math.random() * legendaries.length)];
  }

  const roll = Math.random() * 100;

  if (roll < 1.0) {
    // Mythique tiré naturellement -> reset SEULEMENT la pity Mythique
    gkState.mythicPity = 0;
    const list = RECIPES_DB.filter(r => r.rarity === 'MYTHIC');
    return list[Math.floor(Math.random() * list.length)];
  } else if (roll < 6.0) {
    // Légendaire tiré naturellement -> reset SEULEMENT la pity Légendaire
    gkState.legendaryPity = 0;
    const list = RECIPES_DB.filter(r => r.rarity === 'LEGENDAIRE');
    return list[Math.floor(Math.random() * list.length)];
  } else if (roll < 26.0 || forceEpicOrBetter) {
    const list = RECIPES_DB.filter(r => r.rarity === 'EPIC');
    return list[Math.floor(Math.random() * list.length)];
  } else if (roll < 60.0) {
    const list = RECIPES_DB.filter(r => r.rarity === 'RARE');
    return list[Math.floor(Math.random() * list.length)];
  } else {
    const list = RECIPES_DB.filter(r => r.rarity === 'COMMUN');
    return list[Math.floor(Math.random() * list.length)];
  }
}

function executeBoosterPull() {
  recalcPackRefill();
  if (gkState.packsAvailable < 1) {
    alert("⏳ Vous n'avez pas de Booster prêt. Recharge : 1 pack toutes les 10 minutes !");
    return;
  }

  gkState.packsAvailable--;
  if (gkState.packsAvailable === MAX_PACKS - 1) {
    gkState.lastRefillTime = Date.now();
  }

  GK_AUDIO.playBoosterOpen();

  // 1 pack = exactement 5 cartes, dont au moins 1 Épique ou mieux garantie
  const pulledCards = [];
  for (let i = 0; i < 4; i++) {
    pulledCards.push(rollSingleCard(false));
  }
  pulledCards.push(rollSingleCard(true));

  // Ajout à la collection si nouvelle
  pulledCards.forEach(c => {
    if (!gkState.unlockedCards.includes(c.id)) {
      gkState.unlockedCards.push(c.id);
    }
  });

  saveActiveUserState();
  updateTopbarsAndSidebars();
  openBoosterRevealModal(pulledCards);

  // Révélation automatique selon les réglages
  if (gkState.autoReveal) {
    let speedDelay = 120;
    if (gkState.gachaSpeed === 'fast') speedDelay = 60;
    if (gkState.gachaSpeed === 'instant') speedDelay = 0;
    setTimeout(() => {
      revealAllBoosterCards(speedDelay);
    }, 200);
  }
}

function openBoosterRevealModal(cards) {
  const modal = document.getElementById('boosterModal');
  const grid = document.getElementById('revealedCardsGrid');
  if (!modal || !grid) return;

  grid.innerHTML = '';
  modal.style.display = 'flex';

  cards.forEach((card, idx) => {
    const cardEl = document.createElement('div');
    cardEl.className = `pull-card-reveal rarity-${card.rarity.toLowerCase()}`;
    cardEl.innerHTML = `
      <div class="card-inner">
        <div class="card-front-cover">
          <span style="font-size:2rem;">❓</span>
          <p style="font-size:0.75rem; color:#94a3b8; margin-top:4px;">Carte ${idx + 1}/5</p>
        </div>
        <div class="card-revealed-content">
          <div class="card-rarity-pill ${card.rarity.toLowerCase()}">${card.rarity}</div>
          <img src="${card.image}" alt="${card.name}" class="card-thumb">
          <div class="card-body-text">
            <h4 class="card-name-title">${card.flag} ${card.name}</h4>
            <p class="card-country-label">${card.country}</p>
            <div class="card-reward-chip">👨‍🍳 +${card.toquesReward} Toques</div>
          </div>
        </div>
      </div>
    `;

    cardEl.addEventListener('click', () => {
      if (!cardEl.classList.contains('flipped')) {
        cardEl.classList.add('flipped');
        GK_AUDIO.playCardFlip(card.rarity);
      }
    });

    grid.appendChild(cardEl);
  });
}

function closeBoosterRevealModal() {
  const modal = document.getElementById('boosterModal');
  if (modal) modal.style.display = 'none';
}

function revealAllBoosterCards(delayOverride = null) {
  const cards = document.querySelectorAll('.pull-card-reveal');
  let delay = delayOverride !== null ? delayOverride : 120;
  if (gkState.gachaSpeed === 'fast' && delayOverride === null) delay = 60;
  if (gkState.gachaSpeed === 'instant' && delayOverride === null) delay = 0;

  cards.forEach((c, index) => {
    setTimeout(() => {
      if (!c.classList.contains('flipped')) {
        c.classList.add('flipped');
        GK_AUDIO.playCardFlip();
      }
    }, index * delay);
  });
}

// ==========================================
// 6. SYNCHRONISATION DES AFFICHAGES
// ==========================================
function updateTopbarsAndSidebars() {
  // Toques
  const toquesEls = document.querySelectorAll('.user-toques-count, #sidebarToques, #topbarToques');
  toquesEls.forEach(el => el.textContent = `${gkState.toques} 👨‍🍳`);

  // Packs
  const packEls = document.querySelectorAll('#sidebarPacks, #bannerPacksCount');
  packEls.forEach(el => el.textContent = `${gkState.packsAvailable}/${MAX_PACKS}`);

  // Pity
  const pityLegEls = document.querySelectorAll('#pityLegendaryVal');
  pityLegEls.forEach(el => el.textContent = `${gkState.legendaryPity}/${PITY_LEGENDARY_MAX}`);

  const pityMythEls = document.querySelectorAll('#pityMythicVal');
  pityMythEls.forEach(el => el.textContent = `${gkState.mythicPity}/${PITY_MYTHIC_MAX}`);

  // Données utilisateur & Avatar dans la barre latérale
  const account = GK_AUTH.getActiveUser();
  if (account) {
    const avatarEl = document.getElementById('sidebarUserAvatar');
    const nameEl = document.getElementById('sidebarUserName');
    if (avatarEl) {
      const currentAvatar = gkState.profileAvatar || account.avatar || '👨‍🍳';
      if (currentAvatar.startsWith('data:') || currentAvatar.startsWith('http')) {
        avatarEl.innerHTML = `<img src="${currentAvatar}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">`;
      } else {
        avatarEl.textContent = currentAvatar;
      }
    }
    if (nameEl) nameEl.textContent = account.username || 'Chef';
  }
}

// Timers dynamiques (Rotation minuit + recharge packs)
function initLiveTimers() {
  function tick() {
    // 1. Rotation Minuit
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const diffMs = midnight - now;

    const hrs = String(Math.floor(diffMs / (1000 * 60 * 60))).padStart(2, '0');
    const mins = String(Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
    const secs = String(Math.floor((diffMs % (1000 * 60)) / 1000)).padStart(2, '0');

    const rotEl = document.getElementById('rotationCountdown');
    if (rotEl) {
      rotEl.textContent = `⏱️ DANS ${hrs}h ${mins}m ${secs}s`;
    }

    // 2. Recharge Packs
    if (gkState.packsAvailable < MAX_PACKS) {
      const elapsed = Date.now() - (gkState.lastRefillTime || Date.now());
      const remaining = Math.max(0, REFILL_INTERVAL - (elapsed % REFILL_INTERVAL));
      const rMins = String(Math.floor(remaining / 60000)).padStart(2, '0');
      const rSecs = String(Math.floor((remaining % 60000) / 1000)).padStart(2, '0');

      const packTimerEl = document.getElementById('packRefillTimer');
      if (packTimerEl) packTimerEl.textContent = `+1 dans ${rMins}:${rSecs}`;

      if (remaining === 0) {
        recalcPackRefill();
        updateTopbarsAndSidebars();
      }
    } else {
      const packTimerEl = document.getElementById('packRefillTimer');
      if (packTimerEl) packTimerEl.textContent = 'MAX (10/10)';
    }
  }

  tick();
  setInterval(tick, 1000);
}

// ==========================================
// 7. LIVRE DE RECETTES (recettes.html)
// ==========================================
let currentRecipePage = 1;
let currentRarityFilter = 'TOUS';
let currentSearchQuery = '';
let currentSelectedTag = 'TOUS';

function initRecipesView() {
  renderCustomTagsBar();
  renderRecipesGrid();
}

function renderCustomTagsBar() {
  const container = document.getElementById('customTagsContainer');
  if (!container) return;

  container.innerHTML = `
    <button class="tag-chip ${currentSelectedTag === 'TOUS' ? 'active' : ''}" onclick="filterByTag('TOUS')">🏷️ Tous les tags</button>
  `;

  (gkState.customTags || []).forEach(tag => {
    const btn = document.createElement('button');
    btn.className = `tag-chip ${currentSelectedTag === tag ? 'active' : ''}`;
    btn.textContent = `# ${tag}`;
    btn.onclick = () => filterByTag(tag);
    container.appendChild(btn);
  });
}

function filterByTag(tag) {
  currentSelectedTag = tag;
  currentRecipePage = 1;
  renderCustomTagsBar();
  renderRecipesGrid();
}

function createNewCustomTag() {
  const input = document.getElementById('newTagInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;

  if (!gkState.customTags) gkState.customTags = [];
  if (gkState.customTags.includes(val)) {
    alert("Ce tag existe déjà !");
    return;
  }

  gkState.customTags.push(val);
  input.value = '';
  saveActiveUserState();
  renderCustomTagsBar();
}

function setRarityFilter(rarity) {
  currentRarityFilter = rarity;
  currentRecipePage = 1;
  document.querySelectorAll('.filter-rarity-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.rarity === rarity);
  });
  renderRecipesGrid();
}

function handleRecipeSearch(e) {
  currentSearchQuery = e.target.value.toLowerCase().trim();
  currentRecipePage = 1;
  renderRecipesGrid();
}

function toggleFavoriteRecipe(cardId, e) {
  if (e) e.stopPropagation();
  if (!gkState.favorites) gkState.favorites = [];

  const idx = gkState.favorites.indexOf(cardId);
  if (idx > -1) {
    gkState.favorites.splice(idx, 1);
  } else {
    gkState.favorites.push(cardId);
  }
  saveActiveUserState();
  renderRecipesGrid();
}

function renderRecipesGrid() {
  const grid = document.getElementById('recipesBookGrid');
  if (!grid) return;

  const cardsPerPage = gkState.recipesPerPage || 8;

  let filtered = RECIPES_DB.filter(r => {
    // Option masquer verrouillées si activé
    if (gkState.hideLockedByDefault && !(gkState.unlockedCards || []).includes(r.id)) {
      return false;
    }
    // Filtre Rareté
    if (currentRarityFilter !== 'TOUS' && r.rarity !== currentRarityFilter) return false;
    // Filtre Recherche
    if (currentSearchQuery) {
      const matchName = r.name.toLowerCase().includes(currentSearchQuery);
      const matchCountry = r.country.toLowerCase().includes(currentSearchQuery);
      const matchIngr = r.ingredients.some(i => i.toLowerCase().includes(currentSearchQuery));
      if (!matchName && !matchCountry && !matchIngr) return false;
    }
    // Filtre Tag Personnalisé
    if (currentSelectedTag !== 'TOUS') {
      const assigned = (gkState.recipeTags && gkState.recipeTags[r.id]) || [];
      if (!assigned.includes(currentSelectedTag)) return false;
    }
    return true;
  });

  const totalPages = Math.ceil(filtered.length / cardsPerPage) || 1;
  if (currentRecipePage > totalPages) currentRecipePage = totalPages;

  const start = (currentRecipePage - 1) * cardsPerPage;
  const pagedItems = filtered.slice(start, start + cardsPerPage);

  grid.innerHTML = '';

  if (pagedItems.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color:#64748b; font-weight:600;">Aucune recette trouvée avec ces filtres.</div>`;
  } else {
    pagedItems.forEach(card => {
      const isUnlocked = (gkState.unlockedCards || []).includes(card.id);
      const isFav = (gkState.favorites || []).includes(card.id);
      const cardTags = (gkState.recipeTags && gkState.recipeTags[card.id]) || [];

      const cardEl = document.createElement('div');
      cardEl.className = `recipe-book-card ${isUnlocked ? 'unlocked' : 'locked'} rarity-${card.rarity.toLowerCase()}`;
      cardEl.innerHTML = `
        <button class="favorite-star-btn ${isFav ? 'is-fav' : ''}" title="${isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}" onclick="toggleFavoriteRecipe('${card.id}', event)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="${isFav ? '#f59e0b' : 'none'}" stroke="#f59e0b" stroke-width="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        </button>

        <div class="card-rarity-pill ${card.rarity.toLowerCase()}">${card.rarity}</div>
        <img src="${card.image}" alt="${card.name}" class="card-thumb" style="${isUnlocked ? '' : 'filter: grayscale(100%) opacity(30%);'}">
        
        <div class="card-body-text">
          <h4 class="card-name-title">${card.flag} ${card.name}</h4>
          <p class="card-country-label">${card.country} • ⏱️ ${card.cookTime}</p>
          <div class="card-tags-row">
            ${cardTags.map(t => `<span class="badge-tag">#${t}</span>`).join('')}
          </div>
          <div class="card-footer-action">
            <span class="card-reward-chip">👨‍🍳 +${card.toquesReward}</span>
            ${isUnlocked ? `<a href="cuisine.html" class="btn-cook-direct">Cuisiner 🔥</a>` : `<span class="locked-badge">🔒 Verrouillée</span>`}
          </div>
        </div>
      `;
      grid.appendChild(cardEl);
    });
  }

  // Pagination UI
  const paginContainer = document.getElementById('recipePagination');
  if (paginContainer) {
    paginContainer.innerHTML = `
      <button class="pagin-btn" ${currentRecipePage <= 1 ? 'disabled' : ''} onclick="changeRecipePage(-1)">◀ Précédent</button>
      <span class="pagin-info">Page ${currentRecipePage} / ${totalPages}</span>
      <button class="pagin-btn" ${currentRecipePage >= totalPages ? 'disabled' : ''} onclick="changeRecipePage(1)">Suivant ▶</button>
    `;
  }
}

function changeRecipePage(delta) {
  currentRecipePage += delta;
  renderRecipesGrid();
}

// ==========================================
// 8. INITIALISATION GLOBALE
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  loadActiveUserState();
  updateTopbarsAndSidebars();
  initLiveTimers();

  if (document.getElementById('recipesBookGrid')) {
    initRecipesView();
  }
});
