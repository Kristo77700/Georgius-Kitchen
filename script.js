// RECETTES DÉTAILLÉES AVEC MINI-JEUX RÉELS
const RECIPES = [
    {
        id: "italie_carbo",
        name: "Pâtes Carbonara Originales",
        country: "🇮🇹 Italie",
        cost: 0,
        reward: 120,
        steps: [
            { desc: "Découper le Guanciale en lardons réguliers", tool: "knife", actionName: "🔪 Couper !", clicksRequired: 8 },
            { desc: "Mélanger et battre les jaunes d'œufs et le Pecorino", tool: "bowl", actionName: "🥣 Fouetter énergiquement !", clicksRequired: 10 },
            { desc: "Porter l'eau à ébullition et cuire les pâtes al dente", tool: "pot", actionName: "🍲 Surveiller l'ébullition...", clicksRequired: 6 },
            { desc: "Faire griller le guanciale jusqu'à ce qu'il soit croustillant", tool: "pan", actionName: "🍳 Faire revenir à feu vif !", clicksRequired: 7 },
            { desc: "Hors du feu, lier les pâtes avec la crème d'œufs au fromage", tool: "bowl", actionName: "🍝 Mélanger pour rendre crémeux !", clicksRequired: 8 }
        ]
    },
    {
        id: "mexique_guaca",
        name: "Guacamole Mexicain Fait-Maison",
        country: "🇲🇽 Mexique",
        cost: 0,
        reward: 90,
        steps: [
            { desc: "Émincer très finement l'oignon, la coriandre et le piment", tool: "knife", actionName: "🔪 Hacher les aromates !", clicksRequired: 10 },
            { desc: "Écraser la chair des avocats mûrs à la fourchette", tool: "bowl", actionName: "🥑 Écraser la purée d'avocat !", clicksRequired: 12 },
            { desc: "Assaisonner avec le citron vert et bien mélanger", tool: "bowl", actionName: "🥣 Mélanger le tout !", clicksRequired: 6 }
        ]
    },
    {
        id: "japon_ramen",
        name: "Ramen Traditionnel au Bouillon Shoyu",
        country: "🇯🇵 Japon",
        cost: 150,
        reward: 280,
        steps: [
            { desc: "Découper la viande de poulet en fines lamelles", tool: "knife", actionName: "🔪 Émincer le poulet !", clicksRequired: 9 },
            { desc: "Faire dorer le poulet avec un filet de sauce soja", tool: "pan", actionName: "🍳 Faire caraméliser le poulet !", clicksRequired: 8 },
            { desc: "Chauffer et faire mijoter le bouillon Shoyu aux arômes", tool: "pot", actionName: "🍲 Remuer le bouillon chaud !", clicksRequired: 10 },
            { desc: "Dresser les nouilles et napper de bouillon bien chaud", tool: "bowl", actionName: "🍜 Assembler le Ramen !", clicksRequired: 5 }
        ]
    },
    {
        id: "senegal_yassa",
        name: "Poulet Yassa Authentique",
        country: "🇸🇳 Sénégal",
        cost: 300,
        reward: 480,
        steps: [
            { desc: "Émincer une grande quantité d'oignons en lamelles", tool: "knife", actionName: "🔪 Trancher les oignons !", clicksRequired: 12 },
            { desc: "Mariner les oignons avec le citron, la moutarde et les épices", tool: "bowl", actionName: "🥣 Imprégner la marinade !", clicksRequired: 8 },
            { desc: "Saisir les morceaux de poulet marinés dans la poêle", tool: "pan", actionName: "🍗 Faire dorer la volaille !", clicksRequired: 10 },
            { desc: "Faire caraméliser les oignons et mijoter le tout", tool: "pot", actionName: "🍲 Laisser compoter à feu doux !", clicksRequired: 12 }
        ]
    }
];

// QUÊTES
const QUESTS = [
    { id: "q1", title: "Premier Service", desc: "Cuisiner votre tout premier plat.", target: 1, type: "cook_count", reward: 100 },
    { id: "q2", title: "Couteau d'argent", desc: "Débloquer au moins 3 recettes du monde.", target: 3, type: "unlock_count", reward: 200 },
    { id: "q3", title: "Chef Étoilé", desc: "Cuisiner 5 plats réels.", target: 5, type: "cook_count", reward: 600 }
];

// SAUVEGARDE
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
    const moneyEl = document.getElementById('money-display');
    const cookedEl = document.getElementById('cooked-display');
    if(moneyEl) moneyEl.innerText = gameData.money + " €";
    if(cookedEl) cookedEl.innerText = gameData.cookedCount;
}

// ROUTAGE & INITIALISATION
document.addEventListener("DOMContentLoaded", () => {
    updateHeader();

    if (document.getElementById('recipe-grid')) renderRecipes();
    if (document.getElementById('kitchen-container')) initKitchen();
    if (document.getElementById('quest-grid')) renderQuests();
});

// RECETTES
function renderRecipes() {
    const grid = document.getElementById('recipe-grid');
    grid.innerHTML = "";
    RECIPES.forEach(recipe => {
        const isUnlocked = gameData.unlockedRecipes.includes(recipe.id);
        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `
            <h3>${recipe.country} - ${recipe.name}</h3>
            <p><strong>Étapes :</strong> ${recipe.steps.length} actions en cuisine</p>
            <p><strong>Gain au service :</strong> 💰 ${recipe.reward} €</p>
            ${isUnlocked 
                ? `<button onclick="window.location.href='cuisine.html?id=${recipe.id}'" style="background:var(--success); width:100%;">Cuisiner maintenant !</button>`
                : `<button onclick="buyRecipe('${recipe.id}', ${recipe.cost})" ${gameData.money < recipe.cost ? 'disabled' : ''} style="background:var(--secondary); color:#333; width:100%;">Débloquer (${recipe.cost} €)</button>`
            }
        `;
        grid.appendChild(card);
    });
}

function buyRecipe(id, cost) {
    if (gameData.money >= cost) {
        gameData.money -= cost;
        gameData.unlockedRecipes.push(id);
        saveGame();
        renderRecipes();
    }
}

// LOGIQUE INTERACTIVE EN CUISINE
let currentRecipe = null;
let currentStepIndex = 0;
let equippedTool = null;
let currentClicks = 0;

function initKitchen() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    currentRecipe = RECIPES.find(r => r.id === id);

    if (!currentRecipe || !gameData.unlockedRecipes.includes(id)) {
        document.getElementById('kitchen-container').innerHTML = "<h2>Veuillez choisir une recette débloquée !</h2><a href='recettes.html'>Retour aux recettes</a>";
        return;
    }

    document.getElementById('recipe-title').innerText = `${currentRecipe.country} : ${currentRecipe.name}`;
    loadStep();
}

function selectTool(toolName) {
    equippedTool = toolName;
    document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    checkToolMatch();
}

function checkToolMatch() {
    const step = currentRecipe.steps[currentStepIndex];
    const warning = document.getElementById('tool-warning');
    const interactive = document.getElementById('interactive-area');

    if (equippedTool === step.tool) {
        warning.style.display = "none";
        interactive.style.display = "block";
        document.getElementById('interactive-btn').innerText = step.actionName;
    } else {
        warning.style.display = "block";
        interactive.style.display = "none";
    }
}

function loadStep() {
    const step = currentRecipe.steps[currentStepIndex];
    currentClicks = 0;
    document.getElementById('step-number').innerText = `Étape ${currentStepIndex + 1} / ${currentRecipe.steps.length}`;
    document.getElementById('step-instruction').innerText = step.desc;
    document.getElementById('action-progress').style.width = "0%";
    checkToolMatch();
}

function performAction() {
    const step = currentRecipe.steps[currentStepIndex];
    currentClicks++;
    
    // Mise à jour de la barre
    let pct = (currentClicks / step.clicksRequired) * 100;
    document.getElementById('action-progress').style.width = `${Math.min(pct, 100)}%`;

    if (currentClicks >= step.clicksRequired) {
        currentStepIndex++;
        if (currentStepIndex < currentRecipe.steps.length) {
            alert("Étape terminée ! Passons à la suite.");
            loadStep();
        } else {
            // Recette finie !
            gameData.money += currentRecipe.reward;
            gameData.cookedCount += 1;
            saveGame();
            alert(`🎉 Plat terminé avec succès ! Vous empochez ${currentRecipe.reward} €.`);
            window.location.href = "recettes.html";
        }
    }
}

// GESTION DES QUÊTES
function renderQuests() {
    const grid = document.getElementById('quest-grid');
    grid.innerHTML = "";
    QUESTS.forEach(q => {
        const done = gameData.completedQuests.includes(q.id);
        let progress = q.type === "cook_count" ? gameData.cookedCount : gameData.unlockedRecipes.length;
        let canClaim = progress >= q.target && !done;

        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `
            <h3>${q.title}</h3>
            <p>${q.desc}</p>
            <p>Avancement : ${progress}/${q.target}</p>
            <button ${!canClaim || done ? 'disabled' : ''} onclick="claimReward('${q.id}', ${q.reward})">
                ${done ? 'Terminée ✅' : `Réclamer ${q.reward} €`}
            </button>
        `;
        grid.appendChild(card);
    });
}

function claimReward(id, amount) {
    gameData.money += amount;
    gameData.completedQuests.push(id);
    saveGame();
    renderQuests();
}
