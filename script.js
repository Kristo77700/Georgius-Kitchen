// ==========================================
// 1. GÉNÉRATEUR AUDIO (Web Audio API)
// ==========================================
const AudioEngine = {
    ctx: null,
    muted: localStorage.getItem('gourmet_muted') === 'true',
    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },
    playTone(freq, type, duration, delay = 0) {
        if (this.muted) return;
        this.init();
        setTimeout(() => {
            try {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
                gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start();
                osc.stop(this.ctx.currentTime + duration);
            } catch(e) {}
        }, delay * 1000);
    },
    cardFlip() { this.playTone(320, 'sine', 0.15); },
    chop() { this.playTone(180, 'triangle', 0.08); },
    rareReveal() {
        [440, 554, 659].forEach((f, i) => this.playTone(f, 'sine', 0.3, i * 0.1));
    },
    legendaryFanfare() {
        [523, 659, 783, 1046].forEach((f, i) => this.playTone(f, 'square', 0.4, i * 0.12));
    },
    mythicEpicBlast() {
        [300, 450, 600, 900, 1200].forEach((f, i) => this.playTone(f, 'sawtooth', 0.6, i * 0.1));
    }
};

// ==========================================
// 2. RECETTES DU MONDE & RARETÉS
// ==========================================
const ALL_RECIPES = [
    // COMMUN (Drop: 55%)
    { id: "c1", name: "Pâtes Cacio e Pepe", country: "🇮🇹 Italie", rarity: "COMMON", icon: "🍝", reward: 40 },
    { id: "c2", name: "Guacamole Doux", country: "🇲🇽 Mexique", rarity: "COMMON", icon: "🥑", reward: 40 },
    { id: "c3", name: "Omelette Tamagoyaki", country: "🇯🇵 Japon", rarity: "COMMON", icon: "🍳", reward: 45 },
    { id: "c4", name: "Crêpe au Sucre", country: "🇫🇷 France", rarity: "COMMON", icon: "🥞", reward: 35 },
    { id: "c5", name: "Bruschetta Tomates", country: "🇮🇹 Italie", rarity: "COMMON", icon: "🥖", reward: 40 },
    // RARE (Drop: 27%)
    { id: "r1", name: "Ramen Shoyu", country: "🇯🇵 Japon", rarity: "RARE", icon: "🍜", reward: 90 },
    { id: "r2", name: "Tacos Birria", country: "🇲🇽 Mexique", rarity: "RARE", icon: "🌮", reward: 100 },
    { id: "r3", name: "Poulet Yassa", country: "🇸🇳 Sénégal", rarity: "RARE", icon: "🍗", reward: 110 },
    { id: "r4", name: "Curry Vert Thaï", country: "🇹🇭 Thaïlande", rarity: "RARE", icon: "🍛", reward: 95 },
    // EPIC (Drop: 12%)
    { id: "e1", name: "Bœuf Bourguignon", country: "🇫🇷 France", rarity: "EPIC", icon: "🥘", reward: 220 },
    { id: "e2", name: "Paella Valencienne Royale", country: "🇪🇸 Espagne", rarity: "EPIC", icon: "🥘", reward: 240 },
    { id: "e3", name: "Biryani Impérial", country: "🇮🇳 Inde", rarity: "EPIC", icon: "🍚", reward: 230 },
    // LEGENDAIRE (Drop: 5%)
    { id: "l1", name: "Canard Laqué de Pékin", country: "🇨🇳 Chine", rarity: "LEGENDARY", icon: "🦆", reward: 500 },
    { id: "l2", name: "Pâté en Croûte de Champion", country: "🇫🇷 France", rarity: "LEGENDARY", icon: "🥧", reward: 550 },
    // MYTHIC (Drop: 1%)
    { id: "m1", name: "Bœuf Wagyu A5 à la Truffe & Feuille d'Or", country: "🇯🇵 Japon", rarity: "MYTHIC", icon: "👑", reward: 1200 }
];

// ==========================================
// 3. SAUVEGARDE & ÉCONOMIE DU JOUEUR
// ==========================================
let state = JSON.parse(localStorage.getItem('gourmet_save_v3')) || {
    toques: 0,
    cards: ["c1"], // 1 recette offerte au départ
    packsAvailable: 2, // Max 2 boosters d'avance (10 cartes max par heure)
    lastPackTimestamp: Date.now(),
    cookedCount: 0,
    completedQuests: []
};

function saveState() {
    localStorage.setItem('gourmet_save_v3', JSON.stringify(state));
    updateHeader();
}

function updateHeader() {
    const t = document.getElementById('toques-display');
    const b = document.getElementById('packs-display');
    if (t) t.innerText = state.toques + " 👨‍🍳";
    if (b) b.innerText = state.packsAvailable;
}

// TIMERS : 1 Booster toutes les 30 min (Max 2 boosters / heure = 10 cartes max)
function processBoosterTimer() {
    const THIRTY_MIN = 30 * 60 * 1000;
    const now = Date.now();
    const elapsed = now - state.lastPackTimestamp;

    if (state.packsAvailable < 2 && elapsed >= THIRTY_MIN) {
        const added = Math.min(2 - state.packsAvailable, Math.floor(elapsed / THIRTY_MIN));
        state.packsAvailable += added;
        state.lastPackTimestamp = now;
        saveState();
    }

    const timerEl = document.getElementById('recharge-timer');
    if (timerEl) {
        if (state.packsAvailable >= 2) {
            timerEl.innerText = "Stock de Boosters Max atteint (10 cartes/heure)";
        } else {
            const remaining = THIRTY_MIN - (elapsed % THIRTY_MIN);
            const m = Math.floor(remaining / 60000);
            const s = Math.floor((remaining % 60000) / 1000);
            timerEl.innerText = `Prochain Booster dans : ${m}m ${s < 10 ? '0' : ''}${s}s`;
        }
    }
}
setInterval(processBoosterTimer, 1000);

// ==========================================
// 4. OUVERTURE INTERACTIVE DE BOOSTER (5 CARTES)
// ==========================================
let currentPackPull = [];
let currentCardIndex = 0;

function openBoosterPack() {
    if (state.packsAvailable <= 0) {
        alert("Patientez pour recharger vos boosters (limite de 10 cartes max/heure) !");
        return;
    }

    state.packsAvailable--;
    state.lastPackTimestamp = Date.now();
    saveState();

    // Tirer 5 cartes selon les probabilités
    currentPackPull = [];
    for (let i = 0; i < 5; i++) {
        const rand = Math.random() * 100;
        let rarity = "COMMON";
        if (rand < 1) rarity = "MYTHIC";
        else if (rand < 6) rarity = "LEGENDARY";
        else if (rand < 18) rarity = "EPIC";
        else if (rand < 45) rarity = "RARE";

        const pool = ALL_RECIPES.filter(r => r.rarity === rarity);
        const picked = pool[Math.floor(Math.random() * pool.length)];
        currentPackPull.push(picked);

        // Débloquer la recette
        if (!state.cards.includes(picked.id)) {
            state.cards.push(picked.id);
        }
    }
    saveState();

    currentCardIndex = 0;
    showPackModal();
}

function showPackModal() {
    const modal = document.getElementById('pack-modal');
    modal.style.display = 'flex';
    displayCardInModal(currentCardIndex);
}

function displayCardInModal(index) {
    const card = currentPackPull[index];
    const wrapper = document.getElementById('pack-card-wrapper');
    const front = document.getElementById('pack-card-front');

    wrapper.classList.remove('flipped');
    wrapper.className = "card-3d-wrapper";

    front.className = `card-face card-front ${card.rarity}`;
    front.innerHTML = `
        <div style="font-size:0.8rem; font-weight:bold; color:var(--gold);">${card.rarity}</div>
        <div style="font-size:4rem; margin:15px 0;">${card.icon}</div>
        <h3 style="margin:5px 0;">${card.name}</h3>
        <p style="color:#dcdde1; font-size:0.9rem;">${card.country}</p>
        <div style="background:rgba(0,0,0,0.4); padding:6px; border-radius:8px;">Gain : ${card.reward} 👨‍🍳</div>
    `;

    document.getElementById('card-counter').innerText = `Carte ${index + 1} / 5`;
    document.getElementById('prev-card-btn').style.visibility = index > 0 ? 'visible' : 'hidden';
    document.getElementById('next-card-btn').innerText = index === 4 ? "Terminer 📦" : "Suivante ➡️";
}

function flipCurrentCard() {
    const wrapper = document.getElementById('pack-card-wrapper');
    if (!wrapper.classList.contains('flipped')) {
        wrapper.classList.add('flipped');
        AudioEngine.cardFlip();

        const card = currentPackPull[currentCardIndex];
        if (card.rarity === "MYTHIC") {
            AudioEngine.mythicEpicBlast();
            document.body.style.animation = "mythicAura 0.5s 3";
        } else if (card.rarity === "LEGENDARY") {
            AudioEngine.legendaryFanfare();
        } else if (card.rarity === "EPIC" || card.rarity === "RARE") {
            AudioEngine.rareReveal();
        }
    }
}

function nextCard() {
    if (currentCardIndex < 4) {
        currentCardIndex++;
        displayCardInModal(currentCardIndex);
    } else {
        document.getElementById('pack-modal').style.display = 'none';
        if (document.getElementById('binder-grid')) renderBinder();
    }
}

function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        displayCardInModal(currentCardIndex);
    }
}

// ==========================================
// 5. CLASSEUR DE RECETTES (recettes.html)
// ==========================================
function renderBinder() {
    const grid = document.getElementById('binder-grid');
    if (!grid) return;
    grid.innerHTML = "";

    ALL_RECIPES.forEach(r => {
        const owned = state.cards.includes(r.id);
        const cardEl = document.createElement('div');
        cardEl.className = `mini-card ${owned ? r.rarity : ''}`;
        cardEl.style.opacity = owned ? '1' : '0.35';

        cardEl.innerHTML = `
            <div style="font-size:0.75rem; font-weight:bold;">${r.rarity}</div>
            <div style="font-size:3.5rem;">${owned ? r.icon : "❓"}</div>
            <div>
                <h4 style="margin:5px 0;">${owned ? r.name : "Recette Verrouillée"}</h4>
                <p style="font-size:0.8rem; color:#aaa;">${r.country}</p>
            </div>
            ${owned 
                ? `<button onclick="window.location.href='cuisine.html?id=${r.id}'" style="background:#ff5722; color:white; padding:8px;">Cuisiner 👨‍🍳</button>`
                : `<div style="font-size:0.8rem; color:#888;">Trouvable en Booster</div>`
            }
        `;
        grid.appendChild(cardEl);
    });
}

// ==========================================
// 6. MINI-JEU CUISINE INTERACTIVE (cuisine.html)
// ==========================================
let activeCookingRecipe = null;
let cutsDone = 0;

function initKitchen() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    activeCookingRecipe = ALL_RECIPES.find(r => r.id === id);

    if (!activeCookingRecipe) {
        window.location.href = "recettes.html";
        return;
    }

    document.getElementById('cook-title').innerText = `${activeCookingRecipe.country} : ${activeCookingRecipe.name}`;
    document.getElementById('food-visual').innerText = activeCookingRecipe.icon;
    cutsDone = 0;
}

function performSlice() {
    cutsDone++;
    AudioEngine.chop();
    const bar = document.getElementById('cut-bar');
    bar.style.width = (cutsDone * 25) + "%";

    if (cutsDone >= 4) {
        setTimeout(() => {
            state.toques += activeCookingRecipe.reward;
            state.cookedCount++;
            saveState();
            alert(`🎉 Plat réussi avec perfection ! Vous gagnez ${activeCookingRecipe.reward} Toques d'Or 👨‍🍳 !`);
            window.location.href = "recettes.html";
        }, 200);
    }
}

// ==========================================
// 7. GESTION DES PARAMÈTRES
// ==========================================
function toggleSettings() {
    const m = document.getElementById('settings-modal');
    m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
}

function toggleAudio() {
    AudioEngine.muted = !AudioEngine.muted;
    localStorage.setItem('gourmet_muted', AudioEngine.muted);
    document.getElementById('sound-btn').innerText = AudioEngine.muted ? "🔇 Son : Désactivé" : "🔊 Son : Activé";
}

function resetAll() {
    if (confirm("Réinitialiser entièrement votre progression (cartes et Toques) ?")) {
        localStorage.removeItem('gourmet_save_v3');
        window.location.reload();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateHeader();
    if (document.getElementById('binder-grid')) renderBinder();
    if (document.getElementById('cook-title')) initKitchen();
});
