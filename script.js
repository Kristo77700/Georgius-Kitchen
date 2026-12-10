// ==========================================
// 1. BASE DE DONNÉES DU MONDE
// ==========================================
const RECIPES_DB = [
    // MYTHIQUE
    { id: "m1", name: "Wagyu A5 & Truffes Blanches", country: "Japon 🇯🇵", rarity: "MYTHIC", icon: "👑", reward: 1500 },
    { id: "m2", name: "Caviar Beluga Impérial", country: "Monde 🌍", rarity: "MYTHIC", icon: "💎", reward: 1600 },

    // LÉGENDAIRE
    { id: "l1", name: "Canard Laqué de Pékin", country: "Chine 🇨🇳", rarity: "LEGENDARY", icon: "🦆", reward: 600 },
    { id: "l2", name: "Pâté en Croûte Richelieu", country: "France 🇫🇷", rarity: "LEGENDARY", icon: "🥧", reward: 650 },
    { id: "l3", name: "Fugu Sashimi d'Exception", country: "Japon 🇯🇵", rarity: "LEGENDARY", icon: "🐡", reward: 620 },
    { id: "l4", name: "Homard Bleu Thermidor", country: "France 🇫🇷", rarity: "LEGENDARY", icon: "🦞", reward: 630 },
    { id: "l5", name: "Tajine Impérial Safran", country: "Maroc 🇲🇦", rarity: "LEGENDARY", icon: "🍲", reward: 580 },

    // ÉPIQUE (100% GARANTI PAR PACK)
    { id: "e1", name: "Bœuf Bourguignon", country: "France 🇫🇷", rarity: "EPIC", icon: "🥘", reward: 250 },
    { id: "e2", name: "Paella Valencienne", country: "Espagne 🇪🇸", rarity: "EPIC", icon: "🥘", reward: 260 },
    { id: "e3", name: "Biryani Impérial d'Agneau", country: "Inde 🇮🇳", rarity: "EPIC", icon: "🍚", reward: 240 },
    { id: "e4", name: "Peking Duck Bao Rôti", country: "Chine 🇨🇳", rarity: "EPIC", icon: "🥟", reward: 230 },

    // RARE
    { id: "r1", name: "Ramen Shoyu Traditionnel", country: "Japon 🇯🇵", rarity: "RARE", icon: "🍜", reward: 100 },
    { id: "r2", name: "Tacos de Birria Mexicains", country: "Mexique 🇲🇽", rarity: "RARE", icon: "🌮", reward: 110 },
    { id: "r3", name: "Poulet Yassa au Citron", country: "Sénégal 🇸🇳", rarity: "RARE", icon: "🍗", reward: 120 },
    { id: "r4", name: "Pad Thaï Crevettes", country: "Thaïlande 🇹🇭", rarity: "RARE", icon: "🍤", reward: 115 },

    // COMMUN
    { id: "c1", name: "Pâtes Carbonara", country: "Italie 🇮🇹", rarity: "COMMON", icon: "🍝", reward: 40 },
    { id: "c2", name: "Guacamole Fait-Maison", country: "Mexique 🇲🇽", rarity: "COMMON", icon: "🥑", reward: 40 },
    { id: "c3", name: "Omelette Tamagoyaki", country: "Japon 🇯🇵", rarity: "COMMON", icon: "🍳", reward: 45 },
    { id: "c4", name: "Crêpe au Beurre Salé", country: "France 🇫🇷", rarity: "COMMON", icon: "🥞", reward: 35 }
];

// ==========================================
// 2. ÉCONOMIE DU JOUEUR (MAX 2 PACKS = 10 CARTES EN STOCK)
// ==========================================
const PITY_LEGENDARY_MAX = 40;  // ~3 par mois
const PITY_MYTHIC_MAX = 120;    // ~1 par mois
const MAX_PACKS = 2;            // 2 paquets de 5 cartes max en réserve
const REFILL_INTERVAL = 10 * 60 * 1000; // 1 Paquet TOUTES LES 10 MINUTES !

let player = JSON.parse(localStorage.getItem('gk_chef_v7')) || {
    toques: 0,
    unlockedCards: ["c1"],
    packsAvailable: 2, // Nouveau joueur : direct au max (2 packs = 10 cartes)
    lastRefillTime: Date.now(),
    legendaryPity: 0,
    mythicPity: 0,
    cookedCount: 0
};

function saveState() {
    localStorage.setItem('gk_chef_v7', JSON.stringify(player));
    updateSidebarHUD();
    updatePityUI();
}

function updateSidebarHUD() {
    const toquesEl = document.getElementById('hud-toques');
    const packsEl = document.getElementById('hud-packs');
    if (toquesEl) toquesEl.innerText = player.toques + " 👨‍🍳";
    if (packsEl) packsEl.innerText = `${player.packsAvailable} / ${MAX_PACKS}`;

    const pullBtn = document.getElementById('btn-pull-main');
    if (pullBtn) {
        pullBtn.disabled = player.packsAvailable < 1;
        pullBtn.innerText = player.packsAvailable < 1 
            ? "Aucun Paquet (En attente de recharge)" 
            : "📦 OUVRIR LE PAQUET (5 CARTES)";
    }
}

function updatePityUI() {
    const legFill = document.getElementById('pity-leg-fill');
    const legTxt = document.getElementById('pity-leg-text');
    if (legFill && legTxt) {
        legFill.style.width = `${Math.min((player.legendaryPity / PITY_LEGENDARY_MAX) * 100, 100)}%`;
        legTxt.innerText = `${player.legendaryPity} / ${PITY_LEGENDARY_MAX} Packs`;
    }

    const mytFill = document.getElementById('pity-myt-fill');
    const mytTxt = document.getElementById('pity-myt-text');
    if (mytFill && mytTxt) {
        mytFill.style.width = `${Math.min((player.mythicPity / PITY_MYTHIC_MAX) * 100, 100)}%`;
        mytTxt.innerText = `${player.mythicPity} / ${PITY_MYTHIC_MAX} Packs`;
    }
}

// ==========================================
// 3. RECHARGE : 1 PAQUET TOUTES LES 10 MINUTES
// ==========================================
function tickRechargeTimer() {
    const now = Date.now();
    const elapsed = now - player.lastRefillTime;

    if (player.packsAvailable < MAX_PACKS && elapsed >= REFILL_INTERVAL) {
        player.packsAvailable++;
        player.lastRefillTime = now;
        saveState();
    }

    const timerBadge = document.getElementById('cooldown-text');
    if (timerBadge) {
        if (player.packsAvailable >= MAX_PACKS) {
            timerBadge.innerText = "⚡ Stock de Paquets au MAXIMUM (2/2)";
            timerBadge.style.color = "#2ecc71";
        } else {
            const left = REFILL_INTERVAL - (elapsed % REFILL_INTERVAL);
            const m = Math.floor(left / 60000);
            const s = Math.floor((left % 60000) / 1000);
            timerBadge.innerText = `⏳ +1 Paquet dans : ${m}m ${s < 10 ? '0' : ''}${s}s`;
            timerBadge.style.color = "var(--accent)";
        }
    }
}
setInterval(tickRechargeTimer, 1000);

// ==========================================
// 4. TAUX DU JOUR (ROTATION AUTOMATIQUE)
// ==========================================
let dailyBoosted = { mythic: null, legendaries: [] };

function calculateDailyBoosts() {
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    
    // 1 MYTHIQUE DU JOUR (+0.1% à +1.0%)
    const mythics = RECIPES_DB.filter(r => r.rarity === "MYTHIC");
    const pickedMythic = mythics[seed % mythics.length];
    const mythicBoost = ((seed % 10) / 10 + 0.1).toFixed(1);

    // 3 LÉGENDAIRES DU JOUR (+1.0% à +10.0%)
    const legendaries = RECIPES_DB.filter(r => r.rarity === "LEGENDARY");
    const pickedLegendaries = [];
    for (let i = 0; i < 3; i++) {
        const item = legendaries[(seed + i * 2) % legendaries.length];
        const boostVal = (((seed * (i + 1)) % 91) / 10 + 1.0).toFixed(1);
        pickedLegendaries.push({ ...item, boost: boostVal });
    }

    dailyBoosted = {
        mythic: { ...pickedMythic, boost: mythicBoost },
        legendaries: pickedLegendaries
    };
}

function renderDailyRateUpUI() {
    const container = document.getElementById('daily-rateup-container');
    if (!container) return;
    container.innerHTML = "";

    const m = dailyBoosted.mythic;
    container.innerHTML += `
        <div class="rateup-item MYTHIC">
            <span class="rate-boost-tag">+${m.boost}% UP</span>
            <div style="font-size: 2.2rem;">${m.icon}</div>
            <div>
                <div style="font-size:0.75rem; color:var(--mythic); font-weight:800;">MYTHIQUE DU JOUR</div>
                <div style="font-weight:700; font-size:0.95rem;">${m.name}</div>
            </div>
        </div>
    `;

    dailyBoosted.legendaries.forEach(l => {
        container.innerHTML += `
            <div class="rateup-item LEGENDARY">
                <span class="rate-boost-tag">+${l.boost}% UP</span>
                <div style="font-size: 2.2rem;">${l.icon}</div>
                <div>
                    <div style="font-size:0.75rem; color:var(--legendary); font-weight:800;">LÉGENDAIRE DU JOUR</div>
                    <div style="font-weight:700; font-size:0.95rem;">${l.name}</div>
                </div>
            </div>
        `;
    });
}

function tickDailyReset() {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const diff = midnight - now;

    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const el = document.getElementById('daily-countdown');
    if (el) el.innerText = `${h}h ${m < 10 ? '0' : ''}${m}m ${s < 10 ? '0' : ''}${s}s`;
}
setInterval(tickDailyReset, 1000);

// ==========================================
// 5. OUVERTURE D'UN PACK (100% ÉPIQUE GARANTI)
// ==========================================
let currentDrawnCards = [];

function triggerPull5() {
    if (player.packsAvailable < 1) {
        alert("Aucun paquet disponible !");
        return;
    }

    player.packsAvailable--;
    player.lastRefillTime = Date.now();
    player.legendaryPity++;
    player.mythicPity++;

    currentDrawnCards = [];
    let hasEpicOrBetter = false;

    for (let i = 0; i < 5; i++) {
        let forcedRarity = null;

        // PITY MYTHIQUE (120 Packs = ~1 par mois)
        if (player.mythicPity >= PITY_MYTHIC_MAX) {
            forcedRarity = "MYTHIC";
            player.mythicPity = 0;
        }
        // PITY LÉGENDAIRE (40 Packs = ~3 par mois)
        else if (player.legendaryPity >= PITY_LEGENDARY_MAX && i === 4) {
            forcedRarity = "LEGENDARY";
            player.legendaryPity = 0;
        }
        // QUOTA ÉPIQUE OBLIGATOIRE (100% garanti par pack !)
        else if (i === 4 && !hasEpicOrBetter) {
            forcedRarity = "EPIC";
        }

        let rarity = forcedRarity;
        if (!rarity) {
            const roll = Math.random() * 100;
            const mythicProb = 0.15 + (parseFloat(dailyBoosted.mythic.boost) * 0.1);
            const legProb = 1.8;

            if (roll < mythicProb) rarity = "MYTHIC";
            else if (roll < mythicProb + legProb) rarity = "LEGENDARY";
            else if (roll < mythicProb + legProb + 12.0) rarity = "EPIC";
            else if (roll < 50.0) rarity = "RARE";
            else rarity = "COMMON";
        }

        if (rarity === "EPIC" || rarity === "LEGENDARY" || rarity === "MYTHIC") {
            hasEpicOrBetter = true;
        }

        let pickedCard = null;
        if (rarity === "MYTHIC") {
            pickedCard = (Math.random() < 0.75) ? dailyBoosted.mythic : RECIPES_DB.filter(r => r.rarity === "MYTHIC")[0];
            player.mythicPity = 0;
        } else if (rarity === "LEGENDARY") {
            pickedCard = (Math.random() < 0.75) ? dailyBoosted.legendaries[Math.floor(Math.random() * dailyBoosted.legendaries.length)] : RECIPES_DB.filter(r => r.rarity === "LEGENDARY")[0];
            player.legendaryPity = 0;
        } else {
            const pool = RECIPES_DB.filter(r => r.rarity === rarity);
            pickedCard = pool[Math.floor(Math.random() * pool.length)];
        }

        currentDrawnCards.push({ ...pickedCard, revealed: false });

        if (!player.unlockedCards.includes(pickedCard.id)) {
            player.unlockedCards.push(pickedCard.id);
        }
    }

    saveState();
    displayPullResults();
}

function displayPullResults() {
    const stage = document.getElementById('pull-stage');
    if (!stage) return;

    stage.style.display = "block";
    const container = document.getElementById('pull-container');
    container.innerHTML = "";

    currentDrawnCards.forEach((card, index) => {
        const el = document.createElement('div');
        el.className = `card-item ${card.revealed ? card.rarity : 'hidden-face'}`;
        el.onclick = () => revealCard(index);

        if (card.revealed) {
            el.innerHTML = `
                <span class="rarity-badge" style="background:${getRarityColor(card.rarity)}; color:#fff;">${card.rarity}</span>
                <div style="font-size:3.5rem; margin:10px 0;">${card.icon}</div>
                <div>
                    <h3 style="font-size:1.05rem; margin-bottom:4px;">${card.name}</h3>
                    <p style="font-size:0.85rem; color:#8b9bb0;">${card.country}</p>
                </div>
                <div style="font-size:0.8rem; color:var(--accent); margin-top:8px; font-weight:bold;">+${card.reward} 👨‍🍳</div>
            `;
        } else {
            el.innerHTML = `
                <span style="font-size:0.8rem; color:#8b9bb0;">CLIQUEZ POUR RÉVÉLER</span>
                <div style="font-size:3.5rem; margin:15px 0;">❓</div>
                <div style="font-weight:bold;">Carte #${index + 1}</div>
            `;
        }
        container.appendChild(el);
    });

    stage.scrollIntoView({ behavior: 'smooth' });
}

function revealCard(index) {
    if (!currentDrawnCards[index].revealed) {
        currentDrawnCards[index].revealed = true;
        displayPullResults();
    }
}

function revealAllPulls() {
    currentDrawnCards.forEach(c => c.revealed = true);
    displayPullResults();
}

function getRarityColor(rarity) {
    switch (rarity) {
        case 'COMMON': return '#718093';
        case 'RARE': return '#0984e3';
        case 'EPIC': return '#a55eea';
        case 'LEGENDARY': return '#f1c40f';
        case 'MYTHIC': return '#eb2f06';
        default: return '#718093';
    }
}

document.addEventListener("DOMContentLoaded", () => {
    calculateDailyBoosts();
    updateSidebarHUD();
    updatePityUI();
    tickRechargeTimer();
    renderDailyRateUpUI();
});
