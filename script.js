// ==========================================
// 1. BASE DE DONNÉES DES 15 RECETTES DU MONDE
// ==========================================
const RECIPES_DB = [
    // COMMUN (55%)
    { id: "c1", name: "Pâtes Carbonara", country: "Italie 🇮🇹", rarity: "COMMON", icon: "🍝", reward: 40 },
    { id: "c2", name: "Guacamole Doux", country: "Mexique 🇲🇽", rarity: "COMMON", icon: "🥑", reward: 40 },
    { id: "c3", name: "Omelette Tamagoyaki", country: "Japon 🇯🇵", rarity: "COMMON", icon: "🍳", reward: 45 },
    { id: "c4", name: "Crêpe au Beurre", country: "France 🇫🇷", rarity: "COMMON", icon: "🥞", reward: 35 },
    // RARE (28%)
    { id: "r1", name: "Ramen Shoyu", country: "Japon 🇯🇵", rarity: "RARE", icon: "🍜", reward: 100 },
    { id: "r2", name: "Tacos Birria", country: "Mexique 🇲🇽", rarity: "RARE", icon: "🌮", reward: 110 },
    { id: "r3", name: "Poulet Yassa", country: "Sénégal 🇸🇳", rarity: "RARE", icon: "🍗", reward: 120 },
    { id: "r4", name: "Curry Vert Thaï", country: "Thaïlande 🇹🇭", rarity: "RARE", icon: "🍛", reward: 115 },
    // EPIC (12%)
    { id: "e1", name: "Bœuf Bourguignon", country: "France 🇫🇷", rarity: "EPIC", icon: "🥘", reward: 250 },
    { id: "e2", name: "Paella Valencienne", country: "Espagne 🇪🇸", rarity: "EPIC", icon: "🥘", reward: 260 },
    { id: "e3", name: "Biryani d'Agneau", country: "Inde 🇮🇳", rarity: "EPIC", icon: "🍚", reward: 240 },
    // LÉGENDAIRE (4%)
    { id: "l1", name: "Canard Laqué de Pékin", country: "Chine 🇨🇳", rarity: "LEGENDARY", icon: "🦆", reward: 600 },
    { id: "l2", name: "Pâté en Croûte Royal", country: "France 🇫🇷", rarity: "LEGENDARY", icon: "🥧", reward: 650 },
    // MYTHIQUE (1%)
    { id: "m1", name: "Wagyu A5 aux Feuilles d'Or", country: "Japon 🇯🇵", rarity: "MYTHIC", icon: "👑", reward: 1500 },
    { id: "m2", name: "Caviar Impérial & Blinis", country: "Monde 🌍", rarity: "MYTHIC", icon: "💎", reward: 1600 }
];

// ==========================================
// 2. ÉCONOMIE DU JOUEUR (DÉMARRE DIRECT À 10/10)
// ==========================================
let player = JSON.parse(localStorage.getItem('gk_chef_v5')) || {
    toques: 0,
    unlockedCards: ["c1"], // 1ère recette offerte
    cardsAvailable: 10,   // DÉMARRAGE DIRECTEMENT AU MAXIMUM : 10 CARTES !
    maxCards: 10,
    lastRefillTime: Date.now(),
    cookedCount: 0
};

function saveState() {
    localStorage.setItem('gk_chef_v5', JSON.stringify(player));
    updateSidebarHUD();
}

function updateSidebarHUD() {
    const toquesEl = document.getElementById('hud-toques');
    const cardsEl = document.getElementById('hud-cards');
    if (toquesEl) toquesEl.innerText = player.toques + " 👨‍🍳";
    if (cardsEl) cardsEl.innerText = `${player.cardsAvailable} / 10`;

    const pullBtn = document.getElementById('btn-pull-main');
    if (pullBtn) {
        pullBtn.disabled = player.cardsAvailable < 5;
        if (player.cardsAvailable < 5) {
            pullBtn.innerText = "Cartes insuffisantes (Il en faut 5)";
        } else {
            pullBtn.innerText = "📦 OUVRIR LE PAQUET (5 CARTES)";
        }
    }
}

// ==========================================
// 3. RECHARGE : 10 CARTES MAX / HEURE
// ==========================================
function tickRechargeTimer() {
    const REFILL_COOLDOWN = 6 * 60 * 1000; // 6 minutes = 1 carte (10 par heure)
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
// 4. TIRAGE RÉEL DE 5 CARTES (PULLS)
// ==========================================
let currentDrawnCards = [];

function triggerPull5() {
    if (player.cardsAvailable < 5) {
        alert("Vous n'avez pas assez de cartes disponibles ! Attendez la recharge.");
        return;
    }

    player.cardsAvailable -= 5;
    player.lastRefillTime = Date.now();

    currentDrawnCards = [];
    for (let i = 0; i < 5; i++) {
        const roll = Math.random() * 100;
        let rarity = "COMMON";
        if (roll < 1.0) rarity = "MYTHIC";
        else if (roll < 5.0) rarity = "LEGENDARY";
        else if (roll < 17.0) rarity = "EPIC";
        else if (roll < 45.0) rarity = "RARE";

        const pool = RECIPES_DB.filter(r => r.rarity === rarity);
        const card = pool[Math.floor(Math.random() * pool.length)];

        currentDrawnCards.push({ ...card, revealed: false });

        if (!player.unlockedCards.includes(card.id)) {
            player.unlockedCards.push(card.id);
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

// ==========================================
// 5. PAGE COLLECTION (recettes.html)
// ==========================================
let currentFilter = 'ALL';

function renderCollectionGrid() {
    const grid = document.getElementById('collection-grid');
    if (!grid) return;
    grid.innerHTML = "";

    const list = currentFilter === 'ALL' 
        ? RECIPES_DB 
        : RECIPES_DB.filter(r => r.rarity === currentFilter);

    list.forEach(r => {
        const owned = player.unlockedCards.includes(r.id);
        const card = document.createElement('div');
        card.className = `card-item ${owned ? r.rarity : ''}`;
        card.style.opacity = owned ? "1" : "0.35";

        card.innerHTML = `
            <span class="rarity-badge" style="background:${getRarityColor(r.rarity)}; color:#fff;">${r.rarity}</span>
            <div style="font-size:3.5rem; margin:10px 0;">${owned ? r.icon : "🔒"}</div>
            <div>
                <h3 style="font-size:1.05rem;">${owned ? r.name : "Verrouillée"}</h3>
                <p style="font-size:0.85rem; color:#8b9bb0;">${r.country}</p>
            </div>
            ${owned 
                ? `<button class="btn-pull" style="padding:8px; font-size:0.9rem; width:100%; margin-top:8px;" onclick="location.href='cuisine.html?id=${r.id}'">Cuisiner 👨‍🍳</button>`
                : `<div style="font-size:0.8rem; color:#8b9bb0; margin-top:8px;">Trouvable en Tirage</div>`
            }
        `;
        grid.appendChild(card);
    });

    const countEl = document.getElementById('collection-total');
    if (countEl) countEl.innerText = `${player.unlockedCards.length} / ${RECIPES_DB.length}`;
}

function filterRarity(rarity, btn) {
    currentFilter = rarity;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCollectionGrid();
}

// ==========================================
// 6. PLAN DE TRAVAIL INTERACTIF (cuisine.html)
// ==========================================
let currentCookRecipe = null;
let currentProgress = 0;

function setupKitchen() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    currentCookRecipe = RECIPES_DB.find(r => r.id === id);

    if (!currentCookRecipe || !player.unlockedCards.includes(id)) {
        alert("Veuillez choisir une recette débloquée dans votre livre !");
        window.location.href = "recettes.html";
        return;
    }

    document.getElementById('cook-name').innerText = `${currentCookRecipe.country} : ${currentCookRecipe.name}`;
    document.getElementById('cook-icon').innerText = currentCookRecipe.icon;
    document.getElementById('cook-reward').innerText = `+${currentCookRecipe.reward} Toques 👨‍🍳`;
    currentProgress = 0;
}

function cookClickAction() {
    currentProgress += 25;
    const bar = document.getElementById('cook-fill');
    if (bar) bar.style.width = Math.min(currentProgress, 100) + "%";

    if (currentProgress >= 100) {
        player.toques += currentCookRecipe.reward;
        player.cookedCount++;
        saveState();
        setTimeout(() => {
            alert(`🎉 Plat préparé à la perfection ! Vous recevez ${currentCookRecipe.reward} Toques d'Or 👨‍🍳 !`);
            window.location.href = "recettes.html";
        }, 150);
    }
}

// Initialisation globale
document.addEventListener("DOMContentLoaded", () => {
    updateSidebarHUD();
    tickRechargeTimer();
    if (document.getElementById('collection-grid')) renderCollectionGrid();
    if (document.getElementById('cook-name')) setupKitchen();
});
