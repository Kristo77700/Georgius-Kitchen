// ============================================================
// 1. MOTEUR AUDIO SPATIAL SYNTHÉTISÉ (Bruitages arcade réels)
// ============================================================
const Sound = {
    ctx: null,
    muted: localStorage.getItem('gk_mute') === 'true',
    init() {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    },
    play(freq, type, dur, delay = 0) {
        if (this.muted) return;
        this.init();
        setTimeout(() => {
            try {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
                gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start();
                osc.stop(this.ctx.currentTime + dur);
            } catch(e) {}
        }, delay * 1000);
    },
    sfxTear() { this.play(150, 'sawtooth', 0.2); this.play(200, 'triangle', 0.25, 0.05); },
    sfxFlip() { this.play(400, 'sine', 0.12); },
    sfxRare() { [523, 659, 783].forEach((f, i) => this.play(f, 'sine', 0.3, i * 0.08)); },
    sfxLegendary() {
        [523, 659, 783, 1046, 1318].forEach((f, i) => this.play(f, 'square', 0.45, i * 0.1));
    },
    sfxMythic() {
        [200, 400, 600, 800, 1200, 1600].forEach((f, i) => this.play(f, 'sawtooth', 0.6, i * 0.08));
    }
};

// ============================================================
// 2. MOTEUR DE PARTICULES (Canvas 60fps Explosion)
// ============================================================
const canvas = document.getElementById('fx-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function launchConfetti(colorType) {
    if (!canvas) return;
    const colors = colorType === 'MYTHIC' 
        ? ['#ff4757', '#ffa502', '#2ed573', '#1e90ff', '#9b59b6']
        : ['#fbc531', '#f39c12', '#ffffff', '#e67e22'];

    for (let i = 0; i < 90; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 22,
            vy: (Math.random() - 0.5) * 22 - 4,
            size: Math.random() * 9 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            alpha: 1,
            decay: Math.random() * 0.02 + 0.015
        });
    }
}

function updateParticles() {
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, idx) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.35; // gravité
            p.alpha -= p.decay;

            ctx.save();
            ctx.globalAlpha = Math.max(p.alpha, 0);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (p.alpha <= 0) particles.splice(idx, 1);
        });
    }
    requestAnimationFrame(updateParticles);
}
updateParticles();

// ============================================================
// 3. BASE DE RECETTES & RARETÉS DU MONDE
// ============================================================
const RECIPES_DB = [
    // COMMUN (Gris)
    { id: "c1", name: "Pâtes Cacio e Pepe", country: "🇮🇹 Italie", rarity: "COMMON", icon: "🍝", reward: 50 },
    { id: "c2", name: "Guacamole Doux", country: "🇲🇽 Mexique", rarity: "COMMON", icon: "🥑", reward: 50 },
    { id: "c3", name: "Omelette Sucrée", country: "🇯🇵 Japon", rarity: "COMMON", icon: "🍳", reward: 55 },
    { id: "c4", name: "Crêpe Bretonne", country: "🇫🇷 France", rarity: "COMMON", icon: "🥞", reward: 45 },
    // RARE (Bleu)
    { id: "r1", name: "Ramen Shoyu", country: "🇯🇵 Japon", rarity: "RARE", icon: "🍜", reward: 120 },
    { id: "r2", name: "Tacos de Birria", country: "🇲🇽 Mexique", rarity: "RARE", icon: "🌮", reward: 130 },
    { id: "r3", name: "Poulet Yassa", country: "🇸🇳 Sénégal", rarity: "RARE", icon: "🍗", reward: 140 },
    // EPIC (Violet)
    { id: "e1", name: "Bœuf Bourguignon", country: "🇫🇷 France", rarity: "EPIC", icon: "🥘", reward: 280 },
    { id: "e2", name: "Paella Valencienne", country: "🇪🇸 Espagne", rarity: "EPIC", icon: "🥘", reward: 300 },
    // LÉGENDAIRE (Or)
    { id: "l1", name: "Canard Laqué Impérial", country: "🇨🇳 Chine", rarity: "LEGENDARY", icon: "🦆", reward: 600 },
    { id: "l2", name: "Pâté en Croûte Royal", country: "🇫🇷 France", rarity: "LEGENDARY", icon: "🥧", reward: 650 },
    // MYTHIQUE (Rouge Cosmique)
    { id: "m1", name: "Wagyu A5 aux Truffes Noires", country: "🇯🇵 Japon", rarity: "MYTHIC", icon: "👑", reward: 1500 }
];

// ============================================================
// 4. SAUVEGARDE & COOLDOWN (10 Cartes Max / Heure)
// ============================================================
let user = JSON.parse(localStorage.getItem('gk_chef_save')) || {
    toques: 0,
    unlockedCards: ["c1", "c2"],
    packs: 2, // 2 packs = 10 cartes
    lastRefill: Date.now()
};

function saveUserData() {
    localStorage.setItem('gk_chef_save', JSON.stringify(user));
    refreshHUD();
}

function refreshHUD() {
    const toquesEl = document.getElementById('toques-count');
    const packsEl = document.getElementById('packs-count');
    if (toquesEl) toquesEl.innerText = user.toques;
    if (packsEl) packsEl.innerText = user.packs;
}

// 1 Pack se recharge toutes les 30 minutes
function tickTimer() {
    const REFILL_INTERVAL = 30 * 60 * 1000;
    const now = Date.now();
    const elapsed = now - user.lastRefill;

    if (user.packs < 2 && elapsed >= REFILL_INTERVAL) {
        user.packs++;
        user.lastRefill = now;
        saveUserData();
    }

    const timerBadge = document.getElementById('timer-text');
    if (timerBadge) {
        if (user.packs >= 2) {
            timerBadge.innerText = "⚡ Stock de Packs Plein (10 cartes max/heure)";
        } else {
            const left = REFILL_INTERVAL - (elapsed % REFILL_INTERVAL);
            const m = Math.floor(left / 60000);
            const s = Math.floor((left % 60000) / 1000);
            timerBadge.innerText = `⏳ Nouveau Pack disponible dans : ${m}m ${s < 10 ? '0' : ''}${s}s`;
        }
    }
}
setInterval(tickTimer, 1000);

// ============================================================
// 5. TIRAGE ALÉATOIRE & OUVERTURE DU PACK EN 3D
// ============================================================
let current5Pull = [];
let cardCursor = 0;

function triggerPackOpening() {
    if (user.packs <= 0) {
        alert("Stock épuisé ! Attendez la recharge (10 cartes max par heure) pour ouvrir un autre pack !");
        return;
    }

    user.packs--;
    user.lastRefill = Date.now();
    saveUserData();
    Sound.sfxTear();

    // Générer obligatoirement 5 cartes avec drop rates réalistes
    current5Pull = [];
    for (let i = 0; i < 5; i++) {
        const roll = Math.random() * 100;
        let rarity = "COMMON";
        if (roll < 1.5) rarity = "MYTHIC";       // 1.5%
        else if (roll < 7.0) rarity = "LEGENDARY"; // 5.5%
        else if (roll < 20.0) rarity = "EPIC";    // 13%
        else if (roll < 50.0) rarity = "RARE";    // 30%

        const bucket = RECIPES_DB.filter(r => r.rarity === rarity);
        const card = bucket[Math.floor(Math.random() * bucket.length)];
        current5Pull.push(card);

        if (!user.unlockedCards.includes(card.id)) {
            user.unlockedCards.push(card.id);
        }
    }
    saveUserData();

    // Démarrer l'animation de tirage
    cardCursor = 0;
    const overlay = document.getElementById('reveal-stage');
    overlay.classList.remove('hidden-layer');
    loadCardInto3D(cardCursor);
}

function loadCardInto3D(index) {
    const card = current5Pull[index];
    const inner = document.getElementById('card-3d');
    const front = document.getElementById('card-front-content');

    inner.classList.remove('is-flipped');
    front.className = `card-side card-front ${card.rarity}`;

    front.innerHTML = `
        <span class="rarity-pill" style="background:${getRarityColor(card.rarity)}; color:#fff;">${card.rarity}</span>
        <div style="font-size: 5.5rem; filter: drop-shadow(0 6px 15px rgba(0,0,0,0.5));">${card.icon}</div>
        <div>
            <h2 style="font-family:'Lilita One', cursive; font-size:1.6rem; margin:5px 0; color:#fff;">${card.name}</h2>
            <p style="color:#dcdde1; font-weight:bold; margin:0;">${card.country}</p>
        </div>
        <div style="background:rgba(0,0,0,0.5); padding:8px; border-radius:12px; font-family:'Lilita One', cursive; color:var(--gold);">
            Gain Recette : +${card.reward} 👨‍🍳
        </div>
    `;

    document.getElementById('pack-index').innerText = `${index + 1} / 5`;
    document.getElementById('btn-prev').style.visibility = index > 0 ? 'visible' : 'hidden';
    document.getElementById('btn-next').innerText = index === 4 ? "Terminer 📦" : "Suivante ➡️";
}

function revealCard() {
    const inner = document.getElementById('card-3d');
    if (!inner.classList.contains('is-flipped')) {
        inner.classList.add('is-flipped');
        Sound.sfxFlip();

        const card = current5Pull[cardCursor];
        if (card.rarity === "MYTHIC") {
            Sound.sfxMythic();
            launchConfetti('MYTHIC');
        } else if (card.rarity === "LEGENDARY") {
            Sound.sfxLegendary();
            launchConfetti('LEGENDARY');
        } else if (card.rarity === "EPIC" || card.rarity === "RARE") {
            Sound.sfxRare();
        }
    }
}

function changeCard(direction) {
    if (direction === 1 && cardCursor < 4) {
        cardCursor++;
        loadCardInto3D(cardCursor);
    } else if (direction === -1 && cardCursor > 0) {
        cardCursor--;
        loadCardInto3D(cardCursor);
    } else if (direction === 1 && cardCursor === 4) {
        document.getElementById('reveal-stage').classList.add('hidden-layer');
    }
}

function getRarityColor(rarity) {
    switch(rarity) {
        case 'COMMON': return '#718093';
        case 'RARE': return '#0097e6';
        case 'EPIC': return '#9c88ff';
        case 'LEGENDARY': return '#fbc531';
        case 'MYTHIC': return '#e84118';
        default: return '#fff';
    }
}

// ============================================================
// 6. PARAMÈTRES
// ============================================================
function openSettings() {
    document.getElementById('settings-stage').classList.remove('hidden-layer');
}
function closeSettings() {
    document.getElementById('settings-stage').classList.add('hidden-layer');
}
function toggleAudio() {
    Sound.muted = !Sound.muted;
    localStorage.setItem('gk_mute', Sound.muted);
    document.getElementById('sound-btn').innerText = Sound.muted ? "🔇 Son : Désactivé" : "🔊 Son : Activé";
}
function wipeSave() {
    if (confirm("Réinitialiser entièrement votre partie et vos cartes ?")) {
        localStorage.removeItem('gk_chef_save');
        window.location.reload();
    }
}

// Initialisation globale
document.addEventListener("DOMContentLoaded", () => {
    refreshHUD();
    tickTimer();
});
