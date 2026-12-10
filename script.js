// BASE DE DONNÉES DES RECETTES DU MONDE
const RECIPES = [
    {
        id: "italie_carbo",
        name: "Pâtes Carbonara (Les vraies)",
        country: "🇮🇹 Italie",
        cost: 0, // GRATUIT
        reward: 100,
        ingredients: ["200g de Spaghetti", "100g de Guanciale (ou Pancetta)", "3 Jaunes d'œufs", "50g de Pecorino râpé", "Poivre noir"],
        steps: [
            "Couper le guanciale en petits lardons.",
            "Faire dorer le guanciale à la poêle sans matière grasse.",
            "Mélanger les jaunes d'œufs, le pecorino et beaucoup de poivre dans un bol.",
            "Cuire les pâtes al dente. Garder une louche d'eau de cuisson.",
            "Hors du feu, mélanger les pâtes, le guanciale, un peu d'eau de cuisson et la crème d'œufs."
        ]
    },
    {
        id: "mexique_guaca",
        name: "Guacamole Authentique",
        country: "🇲🇽 Mexique",
        cost: 0, // GRATUIT
        reward: 80,
        ingredients: ["2 Avocats mûrs", "1/2 Oignon rouge", "1 Citron vert", "Coriandre fraîche", "1 Piment Jalapeño"],
        steps: [
            "Hacher finement l'oignon, la coriandre et le piment.",
            "Écraser la chair des avocats à la fourchette.",
            "Incorporer les ingrédients hachés à l'avocat.",
            "Presser le jus du citron vert, saler et mélanger."
        ]
    },
    {
        id: "japon_ramen",
        name: "Ramen au Poulet (Shoyu)",
        country: "🇯🇵 Japon",
        cost: 150,
        reward: 250,
        ingredients: ["Nouilles Ramen", "Bouillon de poulet", "Sauce Soja", "2 Œufs", "Blanc de poulet", "Oignons verts"],
        steps: [
            "Cuire les œufs 6 minutes exactement pour qu'ils soient mollets. Les écaler.",
            "Faire griller le poulet à la poêle avec un peu de sauce soja, puis le trancher.",
            "Chauffer le bouillon avec 2 cuillères à soupe de sauce soja.",
            "Cuire les nouilles à part, les égoutter et les mettre dans un bol.",
            "Verser le bouillon chaud, ajouter le poulet, l'œuf coupé en deux et les oignons verts."
        ]
    },
    {
        id: "senegal_yassa",
        name: "Poulet Yassa",
        country: "🇸🇳 Sénégal",
        cost: 300,
        reward: 450,
        ingredients: ["4 Cuisses de poulet", "4 Gros oignons", "3 Citrons jaunes", "Moutarde", "Riz blanc", "Huile"],
        steps: [
            "Émincer tous les oignons. Les mélanger avec le jus des citrons et 2 cuillères de moutarde.",
            "Mariner le poulet dans ce mélange pendant au moins 1h.",
            "Faire dorer le poulet (sans les oignons) à la poêle, puis réserver.",
            "Dans la même poêle, faire compoter les oignons de la marinade à feu doux.",
            "Remettre le poulet avec les oignons, ajouter un verre d'eau et mijoter 30 min. Servir avec du riz."
        ]
    },
    {
        id: "france_boeuf",
        name: "Bœuf Bourguignon",
        country: "🇫🇷 France",
        cost: 500,
        reward: 800,
        ingredients: ["800g de Bœuf à braiser", "1 Bouteille de vin rouge", "150g de Lardons", "Champignons", "Carottes", "Oignons"],
        steps: [
            "Couper le bœuf en cubes et les carottes en rondelles.",
            "Faire revenir les lardons et la viande dans une cocotte. Réserver.",
            "Faire revenir les carottes et oignons, saupoudrer d'un peu de farine.",
            "Remettre la viande, verser le vin rouge jusqu'à hauteur.",
            "Laisser mijoter à feu très doux pendant 3 heures avec les champignons."
        ]
    }
];

// BASE DE DONNÉES DES QUÊTES
const QUESTS = [
    { id: "q1", title: "Apprenti Chef", desc: "Cuisiner votre premier plat.", target: 1, type: "cook_count", reward: 100 },
    { id: "q2", title: "Voyageur Culinaire", desc: "Débloquer une nouvelle recette.", target: 3, type: "unlock_count", reward: 150 },
    { id: "q3", title: "Chef Étoilé", desc: "Cuisiner 5 plats au total.", target: 5, type: "cook_count", reward: 500 }
];

// GESTION DE LA SAUVEGARDE (LocalStorage)
let gameData = JSON.parse(localStorage.getItem('worldChefSave')) || {
    money: 0,
    cookedCount: 0,
    unlockedRecipes: ["italie_carbo", "mexique_guaca"], // Recettes gratuites au départ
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

// Exécuté au chargement de chaque page
document.addEventListener("DOMContentLoaded", () => {
    updateHeader();

    // Logique Page Recettes
    const recipeGrid = document.getElementById('recipe-grid');
    if (recipeGrid) {
        renderRecipes(recipeGrid);
    }

    // Logique Page Cuisine
    const kitchenArea = document.getElementById('kitchen-area');
    if (kitchenArea) {
        loadKitchen();
    }

    // Logique Page Quêtes
    const questGrid = document.getElementById('quest-grid');
    if (questGrid) {
        renderQuests(questGrid);
    }
});

// FONCTIONS PAGE RECETTES
function renderRecipes(container) {
    container.innerHTML = "";
    RECIPES.forEach(recipe => {
        const isUnlocked = gameData.unlockedRecipes.includes(recipe.id);
        const card = document.createElement('div');
        card.className = `card ${isUnlocked ? '' : 'locked'}`;
        
        let actionBtn = '';
        if (isUnlocked) {
            actionBtn = `<button class="cook-btn" onclick="startCooking('${recipe.id}')">Cuisiner (Gain: ${recipe.reward}€)</button>`;
        } else {
            actionBtn = `<button class="buy-btn" onclick="buyRecipe('${recipe.id}', ${recipe.cost})" ${gameData.money < recipe.cost ? 'disabled' : ''}>Débloquer (${recipe.cost}€)</button>`;
        }

        card.innerHTML = `
            <div>
                <h3>${recipe.country} - ${recipe.name}</h3>
                <p><strong>Ingrédients :</strong> ${recipe.ingredients.join(', ')}</p>
            </div>
            ${actionBtn}
        `;
        container.appendChild(card);
    });
}

function buyRecipe(id, cost) {
    if (gameData.money >= cost && !gameData.unlockedRecipes.includes(id)) {
        gameData.money -= cost;
        gameData.unlockedRecipes.push(id);
        saveGame();
        renderRecipes(document.getElementById('recipe-grid'));
        alert("Nouvelle recette débloquée !");
    }
}

function startCooking(id) {
    window.location.href = `cuisine.html?id=${id}`;
}

// FONCTIONS PAGE CUISINE
function loadKitchen() {
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get('id');
    const recipe = RECIPES.find(r => r.id === recipeId);

    if (!recipe || !gameData.unlockedRecipes.includes(recipeId)) {
        document.getElementById('kitchen-area').innerHTML = "<h2>Veuillez d'abord choisir une recette débloquée dans l'onglet Recettes !</h2>";
        return;
    }

    document.getElementById('recipe-title').innerText = `${recipe.country} : ${recipe.name}`;
    
    const ingList = document.getElementById('ingredients-list');
    recipe.ingredients.forEach(ing => {
        ingList.innerHTML += `<li>${ing}</li>`;
    });

    const stepsContainer = document.getElementById('steps-container');
    recipe.steps.forEach((step, index) => {
        stepsContainer.innerHTML += `
            <label class="step-item">
                <input type="checkbox" class="step-check" onchange="checkCookingProgress(${recipe.steps.length})">
                <span><strong>Étape ${index + 1} :</strong> ${step}</span>
            </label>
        `;
    });

    const finishBtn = document.getElementById('finish-cooking-btn');
    finishBtn.onclick = () => {
        gameData.money += recipe.reward;
        gameData.cookedCount += 1;
        saveGame();
        alert(`Bravo Chef ! Votre plat est délicieux. Vous gagnez ${recipe.reward}€ !`);
        window.location.href = "recettes.html";
    };
}

function checkCookingProgress(totalSteps) {
    const checked = document.querySelectorAll('.step-check:checked').length;
    const btn = document.getElementById('finish-cooking-btn');
    if (checked === totalSteps) {
        btn.disabled = false;
        btn.innerText = "🍽️ Servir le plat et encaisser l'argent !";
    } else {
        btn.disabled = true;
        btn.innerText = `Cochez toutes les étapes (${checked}/${totalSteps})`;
    }
}

// FONCTIONS PAGE QUÊTES
function renderQuests(container) {
    container.innerHTML = "";
    QUESTS.forEach(quest => {
        const isCompleted = gameData.completedQuests.includes(quest.id);
        let canClaim = false;
        let progress = 0;

        if (quest.type === "cook_count") {
            progress = gameData.cookedCount;
            if (progress >= quest.target) canClaim = true;
        } else if (quest.type === "unlock_count") {
            progress = gameData.unlockedRecipes.length;
            if (progress >= quest.target) canClaim = true;
        }

        const card = document.createElement('div');
        card.className = `card ${isCompleted ? 'locked' : ''}`;
        
        let btnHtml = '';
        if (isCompleted) {
            btnHtml = `<button disabled>Terminée ✅</button>`;
        } else if (canClaim) {
            btnHtml = `<button class="buy-btn" onclick="claimQuest('${quest.id}', ${quest.reward})">Réclamer ${quest.reward}€</button>`;
        } else {
            btnHtml = `<button disabled>En cours (${progress}/${quest.target})</button>`;
        }

        card.innerHTML = `
            <div>
                <h3>🏆 ${quest.title}</h3>
                <p>${quest.desc}</p>
            </div>
            ${btnHtml}
        `;
        container.appendChild(card);
    });
}

function claimQuest(id, reward) {
    gameData.money += reward;
    gameData.completedQuests.push(id);
    saveGame();
    renderQuests(document.getElementById('quest-grid'));
    alert(`Quête accomplie ! Vous recevez ${reward}€.`);
}

// Pour réinitialiser le jeu (Debug)
function resetGame() {
    if(confirm("Voulez-vous vraiment recommencer à zéro ?")) {
        localStorage.removeItem('worldChefSave');
        window.location.reload();
    }
}
