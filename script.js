// ==========================================
// 1. BASE DE DONNÉES COMPLÈTE DU MONDE
// ==========================================
const RECIPES_DB = [
    // MYTHIQUE (2 Recettes disponibles pour rotation)
    { id: "m1", name: "Wagyu A5 & Truffes Blanches", country: "Japon 🇯🇵", rarity: "MYTHIC", icon: "👑", reward: 1500 },
    { id: "m2", name: "Caviar Beluga Royal Impérial", country: "Monde 🌍", rarity: "MYTHIC", icon: "💎", reward: 1600 },

    // LÉGENDAIRE (5 Recettes pour rotation de 3)
    { id: "l1", name: "Canard Laqué de Pékin", country: "Chine 🇨🇳", rarity: "LEGENDARY", icon: "🦆", reward: 600 },
    { id: "l2", name: "Pâté en Croûte Richelieu", country: "France 🇫🇷", rarity: "LEGENDARY", icon: "🥧", reward: 650 },
    { id: "l3", name: "Fugu Sashimi d'Exception", country: "Japon 🇯🇵", rarity: "LEGENDARY", icon: "🐡", reward: 620 },
    { id: "l4", name: "Homard Bleu Thermidor", country: "France 🇫🇷", rarity: "LEGENDARY", icon: "🦞", reward: 630 },
    { id: "l5", name: "Tajine Impérial Safran & Agneau", country: "Maroc 🇲🇦", rarity: "LEGENDARY", icon: "🍲", reward: 580 },

    // ÉPIQUE (100% GARANTI PAR PACK DE 5)
    { id: "e1", name: "Bœuf Bourguignon Traditionnel", country: "France 🇫🇷", rarity: "EPIC", icon: "🥘", reward: 250 },
    { id: "e2", name: "Paella Valencienne aux Fruits de Mer", country: "Espagne 🇪🇸", rarity: "EPIC", icon: "🥘", reward: 260 },
    { id: "e3", name: "Biryani Impérial d'Agneau", country: "Inde 🇮🇳", rarity: "EPIC", icon: "🍚", reward: 240 },
    { id: "e4", name: "Peking Duck Bao Rôti", country: "Chine 🇨🇳", rarity: "EPIC", icon: "🥟", reward: 230 },

    // RARE
    { id: "r1", name: "Ramen Shoyu Traditionnel", country: "Japon 🇯🇵", rarity: "RARE", icon: "🍜", reward: 100 },
    { id: "r2", name: "Tacos de Birria Mexicains", country: "Mexique 🇲🇽", rarity: "RARE", icon: "🌮", reward: 110 },
    { id: "r3", name: "Poulet Yassa au Citron Vert", country: "Sénégal 🇸🇳", rarity: "RARE", icon: "🍗", reward: 120 },
    { id: "r4", name: "Pad Thaï Crevettes Épicées", country: "Thaïlande 🇹🇭", rarity: "RARE", icon: "🍤", reward: 115 },

    // COMMUN
    { id: "c1", name: "Pâtes Carbonara Originales", country: "Italie 🇮🇹", rarity: "COMMON", icon: "🍝", reward: 40 },
    { id: "c2", name: "Guacamole Doux Fait-Maison", country: "Mexique 🇲🇽", rarity: "COMMON", icon: "🥑", reward: 40 },
    { id: "c3", name: "Omelette Tamagoyaki Roulée", country: "Japon 🇯🇵", rarity: "COMMON", icon: "🍳", reward: 45 },
    { id: "c4", name: "Crêpe au Beurre Salé", country: "France 🇫🇷", rarity: "COMMON", icon: "🥞", reward: 35 }
];

// ==========================================
// 2. ÉCONOMIE DU JOUEUR & QUOTA / PITY
// ==========================================
let player = JSON.parse(localStorage.getItem('gk_chef_v6')) || {
    toques: 0,
    unlockedCards: ["c1"],
    cardsAvailable: 10, // Démarre au MAX direct (10 cartes)
    lastRefillTime: Date.now(),
    legendaryPity: 0, // Garanti tous les 5 packs (25 cartes)
    mythicPity: 0,    // Garanti tous les 20 packs (100 cartes)
    cookedCount: 0
};

function saveState() {
    localStorage.setItem('gk_chef_v6', JSON.stringify(player));
    updateSidebarHUD();
    updatePityUI();
}

function updateSidebarHUD() {
    const toquesEl = document.getElementById('hud-toques');
    const cardsEl = document.getElementById('hud-cards');
    if (toquesEl) toquesEl.innerText = player.toques + " 👨‍🍳";
    if (cardsEl) cardsEl.innerText = `${player.cardsAvailable} / 10`;

    const pullBtn = document.getElementById('btn-pull-main');
    if (pullBtn) {
        pullBtn.disabled = player.cardsAvailable < 5;
        pullBtn.innerText = player.cardsAvailable < 5 
            ? "Cartes insuffisantes (Il en faut 5)" 
            : "📦 OUVRIR LE PAQUET (5 CARTES)";
    }
}

function updatePityUI() {
    const legFill = document.getElementById('pity-leg-fill');
    const legTxt = document.getElementById('pity-leg-text');
    if (legFill && legTxt) {
        legFill.style.width = `${(player.legendaryPity / 5) * 100}%`;
        legTxt.innerText = `${player.legendaryPity} / 5 Packs`;
    }

    const mytFill = document.getElementById('pity-myt-fill');
    const mytTxt = document.getElementById('pity-myt-text');
    if (mytFill && mytTxt) {
        mytFill.style.width = `${(player.mythicPity / 20) * 100}%`;
        mytTxt.innerText = `${player.mythicPity} / 20 Packs`;
    }
}

// RECHARGE DES CARTES (10 MAX / HEURE)
function tickRechargeTimer() {
    const REFILL_COOLDOWN = 6 * 60 * 1000;
    const now = Date.now();
    const elapsed = now - player.lastRefillTime;

    if (player.cardsAvailable < 10 && elapsed >= REFILL_COOLDOWN) {
        player.cardsAvailable++;
        player.lastRefillTime = now;
        saveState();
    }

    const timerBadge = document.getElementById('cooldown-text');
    if (timerBadge) {
        if (player.cardsAvailable >= 10) {
            timerBadge.innerText = "⚡ Stock de Cartes au MAXIMUM (10/10)";
            timerBadge.style.color = "#2ecc71";
        } else {
            const left = REFILL_COOLDOWN - (elapsed % REFILL_COOLDOWN);
            const m = Math.floor(left / 60000);
            const s = Math.floor((left % 60000) / 1000);
            timerBadge.innerText = `⏳ +1 Carte disponible dans : ${m}m ${s < 10 ? '0' : ''}${s}s`;
            timerBadge.style.color = "var(--accent)";
        }
    }
}
setInterval(tickRechargeTimer, 1000);

// ==========================================
// 3. SYSTÈME DE TAUX DU JOUR (ROTATION QUOTIDIENNE)
// 1 MYTHIQUE + 3 LÉGENDAIRES MAX
// ==========================================
let dailyBoosted = { mythic: null, legendaries: [] };

function getDailySeed() {
    const d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

function calculateDailyBoosts() {
    const seed = getDailySeed();
    
    // 1 MYTHIQUE DU JOUR (Boost entre +0.1% et +1.0%)
    const mythics = RECIPES_DB.filter(r => r.rarity === "MYTHIC");
    const pickedMythic = mythics[seed % mythics.length];
    const mythicBoost = ((seed % 10) / 10 + 0.1).toFixed(1); // entre 0.1% et 1.0%

    // 3 LÉGENDAIRES DU JOUR (Boost entre +1.0% et +10.0%)
    const legendaries = RECIPES_DB.filter(r => r.rarity === "LEGENDARY");
    const pickedLegendaries = [];
    for (let i = 0; i < 3; i++) {
        const item = legendaries[(seed + i * 2) % legendaries.length];
        const boostVal = (((seed * (i + 1)) % 91) / 10 + 1.0).toFixed(1); // entre 1.0% et 10.0%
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

    // Afficher la Mythique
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

    // Afficher les 3 Légendaires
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

// Compte à rebours avant minuit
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
// 4. TIRAGE RÉEL AVEC QUOTA GARANTI (100% ÉPIQUE)
// ==========================================
let currentDrawnCards = [];

function triggerPull5() {
    if (player.cardsAvailable < 5) {
        alert("Pas assez de cartes !");
        return;
    }

    player.cardsAvailable -= 5;
    player.lastRefillTime = Date.now();
    player.legendaryPity++;
    player.mythicPity++;

    currentDrawnCards = [];
    let hasEpicOrBetter = false;

    // Tirage des 5 cartes
    for (let i = 0; i < 5; i++) {
        let forcedRarity = null;

        // PITY MYTHIQUE (tous les 20 paquets)
        if (player.mythicPity >= 20) {
            forcedRarity = "MYTHIC";
            player.mythicPity = 0;
        }
        // PITY LÉGENDAIRE (tous les 5 paquets)
        else if (player.legendaryPity >= 5 && i === 4) {
            forcedRarity = "LEGENDARY";
            player.legendaryPity = 0;
        }
        // QUOTA ÉPIQUE OBLIGATOIRE (Si au 5ème slot on a eu que Commun/Rare)
        else if (i === 4 && !hasEpicOrBetter) {
            forcedRarity = "EPIC"; // 100% GARANTI !
        }

        let rarity = forcedRarity;
        if (!rarity) {
            const roll = Math.random() * 100;
            const mythicProb = 1.0 + parseFloat(dailyBoosted.mythic.boost);
            const legProb = 4.0 + 3.0; // Taux boosté

            if (roll < mythicProb) rarity = "MYTHIC";
            else if (roll < mythicProb + legProb) rarity = "LEGENDARY";
            else if (roll < mythicProb + legProb + 15.0) rarity = "EPIC";
            else if (roll < 55.0) rarity = "RARE";
            else rarity = "COMMON";
        }

        if (rarity === "EPIC" || rarity === "LEGENDARY" || rarity === "MYTHIC") {
            hasEpicOrBetter = true;
        }

        // Choix de la carte dans la catégorie (favorise les cartes du jour !)
        let pickedCard = null;
        if (rarity === "MYTHIC") {
            pickedCard = (Math.random() < 0.7) 
                ? dailyBoosted.mythic 
                : RECIPES_DB.filter(r => r.rarity === "MYTHIC")[0];
            player.mythicPity = 0; // Reset pity si obtenu
        } else if (rarity === "LEGENDARY") {
            pickedCard = (Math.random() < 0.75) 
                ? dailyBoosted.legendaries[Math.floor(Math.random() * dailyBoosted.legendaries.length)]
                : RECIPES_DB.filter(r => r.rarity === "LEGENDARY")[0];
            player.legendaryPity = 0; // Reset pity si obtenu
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

// Initialisation globale
document.addEventListener("DOMContentLoaded", () => {
    calculateDailyBoosts();
    updateSidebarHUD();
    updatePityUI();
    tickRechargeTimer();
    renderDailyRateUpUI();
});
