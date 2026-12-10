// ==========================================
// 1. BASE DE DONNÉES DES RECETTES RÉELLES
// ==========================================
const RECIPES = [
    {
        id: "italie_carbo",
        name: "Les Vraies Carbonara",
        country: "🇮🇹 Italie",
        cost: 0,
        reward: 120,
        steps: [
            {
                type: "CHOP",
                title: "Tranchage du Guanciale",
                desc: "Tranchez le guanciale en 4 lardons bien réguliers !",
                foodEmoji: "🥓",
                totalCuts: 4
            },
            {
                type: "STIR",
                title: "Émulsion des Jaunes et Pecorino",
                desc: "Battez fermement la crème d'œufs et de fromage en rond !",
                foodEmoji: "🧀",
                targetRounds: 6
            },
            {
                type: "FRY",
                title: "Saisir le Guanciale à la poêle",
                desc: "Faites croustiller les lardons sans les faire carboniser !",
                foodEmoji: "🥓",
                speed: 1.2
            }
        ]
    },
    {
        id: "mexique_guaca",
        name: "Guacamole Mexicain Épicé",
        country: "🇲🇽 Mexique",
        cost: 0,
        reward: 95,
        steps: [
            {
                type: "CHOP",
                title: "Hachage du Piment & Oignon",
                desc: "Coupez finement les aromates au couteau !",
                foodEmoji: "🧅",
                totalCuts: 5
            },
            {
                type: "STIR",
                title: "Écraser la pulpe d'avocat",
                desc: "Touillez vigoureusement dans le bol pour une texture crémeuse !",
                foodEmoji: "🥑",
                targetRounds: 8
            }
        ]
    },
    {
        id: "japon_ramen",
        name: "Ramen Traditionnel Shoyu",
        country: "🇯🇵 Japon",
        cost: 160,
        reward: 280,
        steps: [
            {
                type: "CHOP",
                title: "Émincer le Poulet & Ciboule",
                desc: "Découpez le poulet en fines lamelles !",
                foodEmoji: "🍗",
                totalCuts: 5
            },
            {
                type: "FRY",
                title: "Dorer la volaille au wok",
                desc: "Saisissez les morceaux à feu vif jusqu'au doré parfait !",
                foodEmoji: "🍗",
                speed: 1.5
            },
            {
                type: "STIR",
                title: "Fouetter le bouillon aromatique",
                desc: "Mélangez le dashi, le soja et les huiles pour le bouillon !",
                foodEmoji: "🍜",
                targetRounds: 7
            }
        ]
    },
    {
        id: "senegal_yassa",
        name: "Poulet Yassa Citronné",
        country: "🇸🇳 Sénégal",
        cost: 320,
        reward: 520,
        steps: [
            {
                type: "CHOP",
                title: "Découpe des nombreux oignons",
                desc: "Tranchez tous les oignons pour la compotée !",
                foodEmoji: "🧅",
                totalCuts: 6
            },
            {
                type: "STIR",
                title: "Préparer la marinade moutarde-citron",
                desc: "Fouettez l'assaisonnement pour imbiber le poulet !",
                foodEmoji: "🍋",
                targetRounds: 7
            },
            {
                type: "FRY",
                title: "Mijoter la volaille et les oignons",
                desc: "Faites dorer à point sans brûler !",
                foodEmoji: "🍗",
                speed: 1.1
            }
        ]
    }
];

// ==========================================
// 2. ÉTAT DU JOUEUR & SAUVEGARDE
// ==========================================
let gameData = JSON.parse(localStorage.getItem('worldChefSave')) || {
    money: 0,
    cookedCount: 0,
    unlockedRecipes: ["italie_carbo", "mexique_guaca"],
    completedQuests: []
};

function saveGame() {
    localStorage.setItem('worldChefSave', JSON.stringify(gameData));
    updateHeader();
}

function updateHeader() {
    const m = document.getElementById('money-display');
    const c = document.getElementById('cooked-display');
    if (m) m.innerText = gameData.money + " €";
    if (c) c.innerText = gameData.cookedCount;
}

// ==========================================
// 3. CODE DE DÉMARRAGE DES PAGES
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    updateHeader();
    if (document.getElementById('recipe-grid')) renderRecipeList();
    if (document.getElementById('game-stage')) startKitchenGame();
    if (document.getElementById('quest-grid')) renderQuests();
});

// ==========================================
// 4. MOTEUR ARCADE DE CUISINE INTERACTIVE
// ==========================================
let activeRecipe = null;
let currentStepIdx = 0;
let stepScores = [];

function startKitchenGame() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    activeRecipe = RECIPES.find(r => r.id === id);

    if (!activeRecipe) {
        alert("Recette introuvable !");
        window.location.href = "recettes.html";
        return;
    }

    currentStepIdx = 0;
    stepScores = [];
    document.getElementById('recipe-title').innerText = `${activeRecipe.country} : ${activeRecipe.name}`;
    loadMiniGameStep();
}

function loadMiniGameStep() {
    // Masquer tous les jeux
    document.getElementById('mini-chop').style.display = "none";
    document.getElementById('mini-stir').style.display = "none";
    document.getElementById('mini-fry').style.display = "none";
    document.getElementById('step-result').style.display = "none";

    const step = activeRecipe.steps[currentStepIdx];
    document.getElementById('step-badge').innerText = `Étape ${currentStepIdx + 1} / ${activeRecipe.steps.length}`;
    document.getElementById('step-desc').innerText = step.desc;

    if (step.type === "CHOP") initChopGame(step);
    else if (step.type === "STIR") initStirGame(step);
    else if (step.type === "FRY") initFryGame(step);
}

// --- MINI-JEU 1 : DÉCOUPE GLISSÉE SUR CANVAS ---
let canvas, ctx;
let cutLines = [];
let isCutting = false;
let cutsDone = 0;

function initChopGame(step) {
    document.getElementById('mini-chop').style.display = "flex";
    canvas = document.getElementById('chopCanvas');
    ctx = canvas.getContext('2d');
    cutsDone = 0;
    isCutting = false;

    // Créer les lignes de coupe pointillées
    cutLines = [];
    const spacing = 450 / (step.totalCuts + 1);
    for (let i = 1; i <= step.totalCuts; i++) {
        cutLines.push({
            x: 120 + i * spacing,
            y1: 80,
            y2: 300,
            cut: false
        });
    }

    drawChopBoard(step.foodEmoji);

    canvas.onmousedown = (e) => { isCutting = true; checkCut(e, step); };
    canvas.onmousemove = (e) => { if (isCutting) checkCut(e, step); };
    window.onmouseup = () => { isCutting = false; };
}

function drawChopBoard(emoji) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dessiner l'aliment
    ctx.font = "120px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(emoji, canvas.width / 2, canvas.height / 2);

    // Dessiner les traits de coupe
    cutLines.forEach((line) => {
        ctx.beginPath();
        ctx.setLineDash(line.cut ? [] : [10, 10]);
        ctx.strokeStyle = line.cut ? "#27ae60" : "#ffffff";
        ctx.lineWidth = line.cut ? 5 : 4;
        ctx.moveTo(line.x, line.y1);
        ctx.lineTo(line.x, line.y2);
        ctx.stroke();
    });
}

function checkCut(e, step) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    cutLines.forEach(line => {
        if (!line.cut && Math.abs(mouseX - line.x) < 20 && mouseY >= line.y1 && mouseY <= line.y2) {
            line.cut = true;
            cutsDone++;
            drawChopBoard(step.foodEmoji);

            if (cutsDone >= step.totalCuts) {
                setTimeout(() => finishStep(3, "Tranché avec la précision d'un maître !"), 300);
            }
        }
    });
}

// --- MINI-JEU 2 : REMUER EN CERVO DANS LE BOL ---
let currentAngle = 0;
let totalRotations = 0;
let isStirring = false;
let lastX = 0, lastY = 0;

function initStirGame(step) {
    document.getElementById('mini-stir').style.display = "flex";
    const bowl = document.getElementById('bowlArea');
    const food = document.getElementById('stir-food');
    const progress = document.getElementById('stir-progress');
    
    food.innerText = step.foodEmoji;
    progress.style.width = "0%";
    totalRotations = 0;
    currentAngle = 0;
    isStirring = false;

    bowl.onmousedown = (e) => {
        isStirring = true;
        const rect = bowl.getBoundingClientRect();
        lastX = e.clientX - (rect.left + rect.width / 2);
        lastY = e.clientY - (rect.top + rect.height / 2);
    };

    window.onmousemove = (e) => {
        if (!isStirring) return;
        const rect = bowl.getBoundingClientRect();
        const curX = e.clientX - (rect.left + rect.width / 2);
        const curY = e.clientY - (rect.top + rect.height / 2);

        const prevAngle = Math.atan2(lastY, lastX);
        const newAngle = Math.atan2(curY, curX);
        let delta = newAngle - prevAngle;

        if (delta > Math.PI) delta -= 2 * Math.PI;
        if (delta < -Math.PI) delta += 2 * Math.PI;

        currentAngle += delta;
        totalRotations = Math.abs(currentAngle) / (2 * Math.PI);

        food.style.transform = `rotate(${currentAngle * 50}deg) scale(1.1)`;
        
        let pct = (totalRotations / step.targetRounds) * 100;
        progress.style.width = `${Math.min(pct, 100)}%`;

        lastX = curX;
        lastY = curY;

        if (totalRotations >= step.targetRounds) {
            isStirring = false;
            setTimeout(() => finishStep(3, "Mélange onctueux et parfaitement homogène !"), 300);
        }
    };

    window.onmouseup = () => { isStirring = false; };
}

// --- MINI-JEU 3 : POÊLE & CUISSON PRÉCISE ---
let cookProgress = 0;
let heatMultiplier = 2;
let cookTimer = null;

function initFryGame(step) {
    document.getElementById('mini-fry').style.display = "flex";
    document.getElementById('pan-food').innerText = step.foodEmoji;
    cookProgress = 0;
    heatMultiplier = 2;
    document.getElementById('smoke-fx').style.opacity = 0;

    clearInterval(cookTimer);
    cookTimer = setInterval(() => {
        cookProgress += (0.4 * heatMultiplier * step.speed);
        document.getElementById('cook-needle').style.left = `${Math.min(cookProgress, 100)}%`;

        if (cookProgress > 60) {
            document.getElementById('smoke-fx').style.opacity = 0.8;
        }

        if (cookProgress >= 100) {
            clearInterval(cookTimer);
            finishStep(1, "Aïe ! Le plat est trop cuit et a brûlé !");
        }
    }, 100);
}

function setHeat(level) {
    heatMultiplier = level;
    document.querySelectorAll('.heat-btn').forEach((b, i) => {
        b.classList.toggle('active', i + 1 === level);
    });
}

function stopCooking() {
    clearInterval(cookTimer);
    // Zone parfaite entre 65% et 85%
    if (cookProgress >= 65 && cookProgress <= 85) {
        finishStep(3, "Cuisson PARFAITE ! Doré et juteux à souhait !");
    } else if (cookProgress < 65) {
        finishStep(1, "C'est encore trop cru ! Manque de cuisson.");
    } else {
        finishStep(1, "Un peu trop cuit... Dommage !");
    }
}

// --- FIN D'ÉTAPE & CALCUL DES GAINS ---
function finishStep(stars, message) {
    stepScores.push(stars);
    document.getElementById('mini-chop').style.display = "none";
    document.getElementById('mini-stir').style.display = "none";
    document.getElementById('mini-fry').style.display = "none";

    const resultBox = document.getElementById('step-result');
    resultBox.style.display = "block";

    document.getElementById('result-stars').innerText = "⭐".repeat(stars);
    document.getElementById('result-text').innerText = message;

    const btn = document.getElementById('next-step-btn');
    if (currentStepIdx + 1 < activeRecipe.steps.length) {
        btn.innerText = "Étape Suivante ➡️";
    } else {
        btn.innerText = "🎉 Servir au Client et Encaisser l'Argent !";
    }
}

function nextStep() {
    currentStepIdx++;
    if (currentStepIdx < activeRecipe.steps.length) {
        loadMiniGameStep();
    } else {
        // Calcul final de la recette
        const avgStars = stepScores.reduce((a, b) => a + b, 0) / stepScores.length;
        let bonus = avgStars === 3 ? 1.5 : (avgStars >= 2 ? 1.0 : 0.7);
        let finalGain = Math.round(activeRecipe.reward * bonus);

        gameData.money += finalGain;
        gameData.cookedCount += 1;
        saveGame();

        alert(`🍽️ Plat envoyé en salle !\nQualité : ${avgStars.toFixed(1)}/3 ⭐\nGain total (avec pourboire) : ${finalGain} € !`);
        window.location.href = "recettes.html";
    }
}

// ==========================================
// 5. GESTION DES RECETTES ET QUÊTES
// ==========================================
function renderRecipeList() {
    const grid = document.getElementById('recipe-grid');
    grid.innerHTML = "";
    RECIPES.forEach(r => {
        const unlocked = gameData.unlockedRecipes.includes(r.id);
        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `
            <div>
                <h3>${r.country} - ${r.name}</h3>
                <p>Gain moyen : <strong>${r.reward} €</strong></p>
                <p>Étapes : <strong>${r.steps.length} actions en direct</strong></p>
            </div>
            ${unlocked 
                ? `<button onclick="window.location.href='cuisine.html?id=${r.id}'" style="background:#27ae60;">Cuisiner (Jeu réel) 👨‍🍳</button>`
                : `<button onclick="buy('${r.id}', ${r.cost})" ${gameData.money < r.cost ? 'disabled' : ''}>Débloquer (${r.cost} €)</button>`
            }
        `;
        grid.appendChild(card);
    });
}

function buy(id, cost) {
    if (gameData.money >= cost) {
        gameData.money -= cost;
        gameData.unlockedRecipes.push(id);
        saveGame();
        renderRecipeList();
    }
}

const QUESTS = [
    { id: "q1", title: "Premier Coup de Couteau", desc: "Cuisiner votre 1er plat.", target: 1, type: "c", reward: 100 },
    { id: "q2", title: "Tour du Monde", desc: "Débloquer 3 spécialités.", target: 3, type: "u", reward: 250 },
    { id: "q3", title: "Grand Chef Virtuose", desc: "Cuisiner 5 plats réels.", target: 5, type: "c", reward: 600 }
];

function renderQuests() {
    const grid = document.getElementById('quest-grid');
    grid.innerHTML = "";
    QUESTS.forEach(q => {
        const done = gameData.completedQuests.includes(q.id);
        const prog = q.type === "c" ? gameData.cookedCount : gameData.unlockedRecipes.length;
        const ok = prog >= q.target && !done;

        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `
            <h3>${q.title}</h3>
            <p>${q.desc}</p>
            <p>Avancement : <strong>${prog}/${q.target}</strong></p>
            <button ${!ok || done ? 'disabled' : ''} onclick="claim('${q.id}', ${q.reward})">
                ${done ? 'Terminé ✅' : `Réclamer ${q.reward} €`}
            </button>
        `;
        grid.appendChild(card);
    });
}

function claim(id, rew) {
    gameData.money += rew;
    gameData.completedQuests.push(id);
    saveGame();
    renderQuests();
}
