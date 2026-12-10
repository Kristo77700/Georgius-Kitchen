// ==========================================
// 1. BASE DE DONNÉES DES 15 RECETTES DU MONDE
// ==========================================
const RECIPES_DATA = [
    // COMMUN (55%)
    { id: "c1", name: "Pâtes Carbonara", country: "Italie 🇮🇹", rarity: "COMMON", icon: "🍝", reward: 40 },
    { id: "c2", name: "Guacamole Doux", country: "Mexique 🇲🇽", rarity: "COMMON", icon: "🥑", reward: 40 },
    { id: "c3", name: "Omelette Sucrée", country: "Japon 🇯🇵", rarity: "COMMON", icon: "🍳", reward: 45 },
    { id: "c4", name: "Crêpe au Beurre", country: "France 🇫🇷", rarity: "COMMON", icon: "🥞", reward: 35 },
    // RARE (28%)
    { id: "r1", name: "Ramen Shoyu", country: "Japon 🇯🇵", rarity: "RARE", icon: "🍜", reward: 100 },
    { id: "r2", name: "Tacos de Birria", country: "Mexique 🇲🇽", rarity: "RARE", icon: "🌮", reward: 110 },
    { id: "r3", name: "Poulet Yassa", country: "Sénégal 🇸🇳", rarity: "RARE", icon: "🍗", reward: 120 },
    { id: "r4", name: "Pad Thaï Crevettes", country: "Thaïlande 🇹🇭", rarity: "RARE", icon: "🍤", reward: 115 },
    // ÉPIQUE (12%)
    { id: "e1", name: "Bœuf Bourguignon", country: "France 🇫🇷", rarity: "EPIC", icon: "🥘", reward: 250 },
    { id: "e2", name: "Paella Royale", country: "Espagne 🇪🇸", rarity: "EPIC", icon: "🥘", reward: 260 },
    { id: "e3", name: "Biryani d'Agneau", country: "Inde 🇮🇳", rarity: "EPIC", icon: "🍚", reward: 240 },
    // LÉGENDAIRE (4%)
    { id: "l1", name: "Canard Laqué Impérial", country: "Chine 🇨🇳", rarity: "LEGENDARY", icon: "🦆", reward: 600 },
    { id: "l2", name: "Pâté en Croûte Truffé", country: "France 🇫🇷", rarity: "LEGENDARY", icon: "🥧", reward: 650 },
    // MYTHIQUE (1%)
    { id: "m1", name: "Wagyu A5 aux Feuilles d'Or", country: "Japon 🇯🇵", rarity: "MYTHIC", icon: "👑", reward: 1500 },
    { id: "m2", name: "Caviar Beluga & Blinis d'Antan", country: "Monde 🌍", rarity: "MYTHIC", icon: "💎", reward: 1600 }
];

// ==========================================
// 2. ÉTAT DU JOUEUR (LocalStorage)
// ==========================================
let player = JSON.parse(localStorage.getItem('gk_game_save')) || {
    toques: 0,
    unlockedCards: ["c1"], // Recette de départ gratuite
    boosters: 2, // 2 packs max d'avance (10 cartes / heure)
    lastRefillTime: Date.now(),
    soundEnabled: true,
    cookedCount: 0
};

function save() {
    localStorage.setItem('gk_game_save', JSON.stringify(player));
    updateHUD();
}

function updateHUD() {
    const toquesEl = document.getElementById('hud-toques');
    const boostersEl = document.getElementById('hud-boosters');
    if (toquesEl) toquesEl.innerText = player.toques + " 👨‍🍳";
    if (boostersEl) boostersEl.innerText = player.boosters + "/2";
}

// GESTION RECHARGE DES BOOSTERS (1 toutes les 30 min = 10 cartes/h max)
function updateCooldown() {
    const INTERVAL = 30 * 60 * 1000;
    const now = Date.now();
    const elapsed = now - player.lastRefillTime;

    if (player.boosters < 2 && elapsed >= INTERVAL) {
        player.boosters++;
        player.lastRefillTime = now;
        save();
    }

    const timerEl = document.getElementById('cooldown-timer');
    if (timerEl) {
        if (player.boosters >= 2) {
            timerEl.innerText = "Stock max atteint (2 boosters = 10 cartes)";
        } else {
            const left = INTERVAL - (elapsed % INTERVAL);
            const m = Math.floor(left / 60000);
            const s = Math.floor((left % 60000) / 1000);
            timerEl.innerText = `Recharge d'un booster dans : ${m}m ${s < 10 ? '0' : ''}${s}s`;
        }
    }
}
setInterval(updateCooldown, 1000);

// ==========================================
// 3. PAGE DES PULLS (index.html)
// ==========================================
let lastPullCards = [];

function doPull5() {
    if (player.boosters <= 0) {
        alert("Vous n'avez pas de booster disponible ! Attendez la recharge.");
        return;
    }

    player.boosters--;
    player.lastRefillTime = Date.now();

    lastPullCards = [];
    for (let i = 0; i < 5; i++) {
        const roll = Math.random() * 100;
        let rarity = "COMMON";
        if (roll < 1.0) rarity = "MYTHIC";
        else if (roll < 5.0) rarity = "LEGENDARY";
        else if (roll < 17.0) rarity = "EPIC";
        else if (roll < 45.0) rarity = "RARE";

        const pool = RECIPES_DATA.filter(r => r.rarity === rarity);
        const card = pool[Math.floor(Math.random() * pool.length)];

        lastPullCards.push({ ...card, revealed: false });
        if (!player.unlockedCards.includes(card.id)) {
            player.unlockedCards.push(card.id);
        }
    }

    save();
    renderPullResults();
}

function renderPullResults() {
    const stage = document.getElementById('pull-stage');
    if (!stage) return;

    stage.style.display = "block";
    const container = document.getElementById('pull-cards-container');
    container.innerHTML = "";

    lastPullCards.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = `recipe-card ${card.revealed ? card.rarity : 'card-hidden'}`;
        cardEl.onclick = () => revealSingleCard(index);

        if (card.revealed) {
            cardEl.innerHTML = `
                <span class="rate-badge" style="background:${getRarityColor(card.rarity)}; color:#fff;">${card.rarity}</span>
                <div class="card-icon">${card.icon}</div>
                <div>
                    <div class="card-name">${card.name}</div>
                    <div class="card-country">${card.country}</div>
                </div>
                <div style="font-size:0.8rem; color:#8b949e; margin-top:8px;">+${card.reward} 👨‍🍳</div>
            `;
        } else {
            cardEl.innerHTML = `
                <span style="font-size: 0.8rem; color:#8b949e;">CLIQUEZ</span>
                <div class="card-icon">❓</div>
                <div style="font-size:0.9rem; font-weight:bold;">Carte #${index + 1}</div>
            `;
        }
        container.appendChild(cardEl);
    });

    const pullBtn = document.getElementById('btn-pull-main');
    if (pullBtn) pullBtn.disabled = player.boosters <= 0;
}

function revealSingleCard(index) {
    if (!lastPullCards[index].revealed) {
        lastPullCards[index].revealed = true;
        renderPullResults();
    }
}

function revealAllCards() {
    lastPullCards.forEach(c => c.revealed = true);
    renderPullResults();
}

function getRarityColor(rarity) {
    switch (rarity) {
        case 'COMMON': return '#8b949e';
        case 'RARE': return '#3b82f6';
        case 'EPIC': return '#a855f7';
        case 'LEGENDARY': return '#eab308';
        case 'MYTHIC': return '#ef4444';
        default: return '#8b949e';
    }
}

// ==========================================
// 4. PAGE COLLECTION (recettes.html)
// ==========================================
let currentFilter = 'ALL';

function renderCollection() {
    const grid = document.getElementById('collection-grid');
    if (!grid) return;
    grid.innerHTML = "";

    const list = currentFilter === 'ALL' 
        ? RECIPES_DATA 
        : RECIPES_DATA.filter(r => r.rarity === currentFilter);

    list.forEach(r => {
        const owned = player.unlockedCards.includes(r.id);
        const card = document.createElement('div');
        card.className = `recipe-card ${owned ? r.rarity : ''}`;
        card.style.opacity = owned ? "1" : "0.35";

        card.innerHTML = `
            <span class="rate-badge" style="background:${getRarityColor(r.rarity)}; color:#fff;">${r.rarity}</span>
            <div class="card-icon">${owned ? r.icon : "🔒"}</div>
            <div>
                <div class="card-name">${owned ? r.name : "Verrouillée"}</div>
                <div class="card-country">${r.country}</div>
            </div>
            ${owned 
                ? `<button class="btn" style="padding:6px 14px; font-size:0.85rem; width:100%; margin-top:8px;" onclick="location.href='cuisine.html?id=${r.id}'">Cuisiner 👨‍🍳</button>`
                : `<div style="font-size:0.8rem; color:#8b949e; margin-top:8px;">À débloquer en Pull</div>`
            }
        `;
        grid.appendChild(card);
    });

    const countEl = document.getElementById('collection-count');
    if (countEl) countEl.innerText = `${player.unlockedCards.length} / ${RECIPES_DATA.length}`;
}

function filterRarity(rarity) {
    currentFilter = rarity;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderCollection();
}

// ==========================================
// 5. PAGE CUISINE (cuisine.html)
// ==========================================
let activeCookingRecipe = null;
let currentProgress = 0;

function initKitchen() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    activeCookingRecipe = RECIPES_DATA.find(r => r.id === id);

    if (!activeCookingRecipe || !player.unlockedCards.includes(id)) {
        alert("Veuillez sélectionner une recette débloquée dans votre collection !");
        window.location.href = "recettes.html";
        return;
    }

    document.getElementById('cook-name').innerText = `${activeCookingRecipe.country} : ${activeCookingRecipe.name}`;
    document.getElementById('cook-icon').innerText = activeCookingRecipe.icon;
    document.getElementById('cook-gain').innerText = `+${activeCookingRecipe.reward} Toques 👨‍🍳`;
    currentProgress = 0;
}

function tapCookAction() {
    currentProgress += 25;
    const bar = document.getElementById('cook-bar');
    if (bar) bar.style.width = Math.min(currentProgress, 100) + "%";

    if (currentProgress >= 100) {
        player.toques += activeCookingRecipe.reward;
        player.cookedCount++;
        save();
        setTimeout(() => {
            alert(`🎉 Plat réussi avec brio ! Vous empochez ${activeCookingRecipe.reward} Toques d'Or 👨‍🍳 !`);
            window.location.href = "recettes.html";
        }, 150);
    }
}

// ==========================================
// INITIALISATION AUTOMATIQUE
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    updateHUD();
    updateCooldown();
    if (document.getElementById('pull-cards-container')) {
        const pullBtn = document.getElementById('btn-pull-main');
        if (pullBtn) pullBtn.disabled = player.boosters <= 0;
    }
    if (document.getElementById('collection-grid')) renderCollection();
    if (document.getElementById('cook-name')) initKitchen();
});
