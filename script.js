
const selectedIngredients = new Set();

const ingredientGrid = document.getElementById("ingredientGrid");
const recipeGrid = document.getElementById("recipeGrid");
const selectedCount = document.getElementById("selectedCount");
const timeFilter = document.getElementById("timeFilter");
const noStoveFilter = document.getElementById("noStoveFilter");

function updateSelectedCount() {
  selectedCount.textContent = `${selectedIngredients.size} ingredient${selectedIngredients.size === 1 ? "" : "s"} selected`;
}

function renderRecipes(recipes) {
  recipeGrid.innerHTML = "";

  if (recipes.length === 0) {
    recipeGrid.innerHTML = `<div class="empty-state"><span>🧚‍♀️</span>No recipes match those filters. Try changing your kitchen mood!</div>`;
    return;
  }

  recipes.forEach(recipe => {
    const missingText = recipe.can_make
      ? `<div class="missing"><strong>✨ You have everything!</strong> Ready to make.</div>`
      : `<div class="missing"><strong>Almost there!</strong> Missing: ${recipe.missing.join(", ")}</div>`;

    const card = document.createElement("article");
    card.className = "recipe-card";
    card.innerHTML = `
      <div class="recipe-top">
        <div class="recipe-emoji">${recipe.emoji}</div>
        <span class="match">${recipe.score}% match</span>
      </div>
      <h3>${escapeHtml(recipe.name)}</h3>
      <p>${escapeHtml(recipe.description)}</p>
      <div class="meta">♡ ${recipe.minutes} mins &nbsp;·&nbsp; ${recipe.stove_required ? "stove needed" : "no stove"}</div>
      ${missingText}
      <details>
        <summary>Open recipe spell ✧</summary>
        <p class="instructions">${escapeHtml(recipe.instructions)}</p>
        <p class="meta">Ingredients: ${recipe.ingredients.map(escapeHtml).join(", ")}</p>
      </details>`;
    recipeGrid.appendChild(card);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

async function fetchRecipes() {
  const params = new URLSearchParams({
    ingredients: [...selectedIngredients].join(","),
    max_minutes: timeFilter.value,
    no_stove: String(noStoveFilter.checked)
  });

  try {
    const response = await fetch(`/api/recipes?${params}`);
    const recipes = await response.json();
    renderRecipes(recipes);
  } catch (error) {
    recipeGrid.innerHTML = `<div class="empty-state">Oops! The recipe fairy couldn't reach the kitchen. Is the Python server running?</div>`;
  }
}

ingredientGrid.addEventListener("click", event => {
  const button = event.target.closest(".ingredient-chip");
  if (!button) return;

  const ingredient = button.dataset.ingredient;
  if (selectedIngredients.has(ingredient)) {
    selectedIngredients.delete(ingredient);
    button.classList.remove("selected");
    button.textContent = `＋ ${ingredient}`;
  } else {
    selectedIngredients.add(ingredient);
    button.classList.add("selected");
    button.textContent = `♡ ${ingredient}`;
  }
  updateSelectedCount();
  fetchRecipes();
});

document.getElementById("clearButton").addEventListener("click", () => {
  selectedIngredients.clear();
  document.querySelectorAll(".ingredient-chip").forEach(button => {
    button.classList.remove("selected");
    button.textContent = `＋ ${button.dataset.ingredient}`;
  });
  updateSelectedCount();
  fetchRecipes();
});

timeFilter.addEventListener("change", fetchRecipes);
noStoveFilter.addEventListener("change", fetchRecipes);

document.getElementById("recipeForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const payload = {
    name: form.get("name"),
    emoji: form.get("emoji") || "🍓",
    minutes: form.get("minutes"),
    ingredients: form.get("ingredients").split(",").map(item => item.trim()).filter(Boolean),
    instructions: form.get("instructions"),
    description: form.get("description") || "A little homemade creation.",
    stove_required: form.get("stove_required") === "on"
  };

  const message = document.getElementById("formMessage");
  try {
    const response = await fetch("/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not save this recipe.");
    message.textContent = "♡ Recipe added to your spellbook!";
    event.target.reset();
    fetchRecipes();
  } catch (error) {
    message.textContent = error.message;
  }
});

updateSelectedCount();
fetchRecipes();
