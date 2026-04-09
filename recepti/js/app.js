const recipeForm = document.getElementById('recipe-form');
const recipeList = document.getElementById('recipe-list');
const searchBar = document.getElementById('search-bar');

let recipes = JSON.parse(localStorage.getItem('myRecipes')) || [];

// Prikaz receptov
function displayRecipes(filter = '') {
    recipeList.innerHTML = '';
    const filtered = recipes.filter(r => r.name.toLowerCase().includes(filter.toLowerCase()));

    filtered.forEach((recipe, index) => {
        const div = document.createElement('div');
        // Dodamo razred 'recipe-card' in 'highlight', če je označen kot priljubljen
        div.className = `recipe-card ${recipe.fav ? 'highlight' : ''}`;
        
        div.innerHTML = `
            <h3 title="Ustvarjeno: ${recipe.date}">${recipe.name}</h3>
            <p><strong>Sestavine:</strong> ${recipe.ingredients}</p>
            <div class="recipe-actions">
                <button class="btn-fav" onclick="toggleFav(${index})">⭐ Priljubljeno</button>
                <button class="btn-delete" onclick="deleteRecipe(${index})">🗑️ Izbriši</button>
            </div>
        `;
        recipeList.appendChild(div);
    });
}

// Dodajanje
recipeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newRecipe = {
        name: document.getElementById('recipe-name').value,
        ingredients: document.getElementById('recipe-ingredients').value,
        date: new Date().toLocaleDateString(),
        fav: false
    };
    recipes.push(newRecipe);
    localStorage.setItem('myRecipes', JSON.stringify(recipes));
    recipeForm.reset();
    displayRecipes();
});

// Brisanje
function deleteRecipe(index) {
    recipes.splice(index, 1);
    localStorage.setItem('myRecipes', JSON.stringify(recipes));
    displayRecipes();
}

// Poudari (CSS class)
function toggleFav(index) {
    recipes[index].fav = !recipes[index].fav;
    localStorage.setItem('myRecipes', JSON.stringify(recipes));
    displayRecipes();
}

// Iskalnik (Filtriranje)
searchBar.addEventListener('input', (e) => {
    displayRecipes(e.target.value);
});

displayRecipes();