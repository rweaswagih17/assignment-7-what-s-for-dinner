var recipes = [

    {
        title: "Honey Garlic Salmon",
        description: "Pan-seared salmon with a sweet and savory glaze",
        category: "Seafood",
        difficulty: "Easy",
        rating: "4.9",
        reviews: "(187 reviews)",
        prep: "10 min",
        cook: "15 min",
        servings: "2 people",
        image: "./img/SALMON.jpg",
        ingredients: [
            "2 salmon fillets (6oz each)",
            "3 tablespoons honey",
            "2 tablespoons soy sauce",
            "4 cloves garlic, minced",
            "1 tablespoon olive oil",
            "1 teaspoon fresh ginger",
            "Sesame seeds",
            "Green onions"
        ],
        instructions: [
            "Mix honey, soy sauce, garlic and ginger.",
            "Season salmon with salt and pepper.",
            "Heat olive oil in a pan.",
            "Cook salmon for 4-5 minutes on each side.",
            "Add the sauce and cook until thick."
        ],
        nutrition: [
            ["Calories", "420 kcal"],
            ["Protein", "38 g"],
            ["Carbs", "22 g"],
            ["Fat", "19 g"]
        ],
        tips: [
            "Use fresh salmon for better taste.",
            "Do not move salmon too early.",
            "Add fresh lemon before serving."
        ]
    },

    {
        title: "Creamy Tuscan Chicken",
        description: "Juicy chicken with creamy garlic parmesan sauce",
        category: "Chicken",
        difficulty: "Medium",
        rating: "4.8",
        reviews: "(243 reviews)",
        prep: "15 min",
        cook: "25 min",
        servings: "3 people",
        image: "./img/FERA5.jpg",
        ingredients: [
            "3 chicken breasts",
            "3 cloves garlic",
            "1 cup heavy cream",
            "Half cup parmesan",
            "1 cup spinach",
            "Sun-dried tomatoes",
            "Olive oil",
            "Italian seasoning"
        ],
        instructions: [
            "Season chicken with salt and pepper.",
            "Cook chicken in olive oil.",
            "Add garlic and tomatoes.",
            "Add cream and parmesan.",
            "Add spinach and cook for 3 minutes."
        ],
        nutrition: [
            ["Calories", "510 kcal"],
            ["Protein", "46 g"],
            ["Carbs", "12 g"],
            ["Fat", "31 g"]
        ],
        tips: [
            "Use fresh parmesan.",
            "Do not overcook the chicken.",
            "Serve with rice or pasta."
        ]
    },

    {
        title: "Spicy Shrimp Tacos",
        description: "Fresh tacos with shrimp and creamy lime sauce",
        category: "Seafood",
        difficulty: "Easy",
        rating: "4.9",
        reviews: "(156 reviews)",
        prep: "15 min",
        cook: "8 min",
        servings: "4 people",
        image: "./img/FAHETA.jpg",
        ingredients: [
            "450g peeled shrimp",
            "8 corn tortillas",
            "1 teaspoon paprika",
            "Chili powder",
            "2 cups cabbage",
            "Greek yogurt",
            "1 lime",
            "Fresh cilantro"
        ],
        instructions: [
            "Season shrimp with paprika and chili.",
            "Mix cabbage with yogurt and lime.",
            "Cook shrimp in a hot pan.",
            "Warm the tortillas.",
            "Add shrimp and vegetables."
        ],
        nutrition: [
            ["Calories", "290 kcal"],
            ["Protein", "25 g"],
            ["Carbs", "31 g"],
            ["Fat", "8 g"]
        ],
        tips: [
            "Dry shrimp before cooking.",
            "Use fresh lime juice.",
            "Add avocado if you like."
        ]
    },

    {
        title: "Classic Beef Burger",
        description: "Juicy homemade burger with cheese and vegetables",
        category: "Beef",
        difficulty: "Easy",
        rating: "4.7",
        reviews: "(312 reviews)",
        prep: "15 min",
        cook: "12 min",
        servings: "4 people",
        image: "./img/BORGAER.jpg",
        ingredients: [
            "500g ground beef",
            "4 burger buns",
            "4 cheddar cheese slices",
            "1 tomato",
            "1 red onion",
            "Lettuce",
            "Burger sauce",
            "Salt and pepper"
        ],
        instructions: [
            "Make four beef patties.",
            "Season with salt and pepper.",
            "Cook each side for 3-4 minutes.",
            "Add cheese before removing.",
            "Toast buns and prepare the burger."
        ],
        nutrition: [
            ["Calories", "560 kcal"],
            ["Protein", "32 g"],
            ["Carbs", "38 g"],
            ["Fat", "29 g"]
        ],
        tips: [
            "Use cold beef before cooking.",
            "Do not press the burger while cooking.",
            "Let it rest before serving."
        ]
    },

    {
        title: "Lemon Butter Pasta",
        description: "Delicious pasta with lemon butter and parmesan",
        category: "Vegetarian",
        difficulty: "Easy",
        rating: "4.8",
        reviews: "(98 reviews)",
        prep: "5 min",
        cook: "15 min",
        servings: "2 people",
        image: "./img/PASTA.jpg",
        ingredients: [
            "200g spaghetti",
            "3 tablespoons butter",
            "2 cloves garlic",
            "1 lemon",
            "Half cup parmesan",
            "Fresh parsley",
            "Black pepper",
            "Olive oil"
        ],
        instructions: [
            "Cook pasta in boiling water.",
            "Melt butter in a pan.",
            "Add garlic and lemon juice.",
            "Add pasta and parmesan.",
            "Mix everything and serve."
        ],
        nutrition: [
            ["Calories", "470 kcal"],
            ["Protein", "17 g"],
            ["Carbs", "61 g"],
            ["Fat", "17 g"]
        ],
        tips: [
            "Save some pasta water.",
            "Use fresh lemon.",
            "Serve immediately."
        ]
    }

];



var currentRecipe;
var currentTab = "ingredients";

var oldIndex = sessionStorage.getItem("recipeIndex");

if (oldIndex == null) {
    oldIndex = -1;
} else {
    oldIndex = Number(oldIndex);
}

var savedRecipes = JSON.parse(
    localStorage.getItem("savedRecipes") || "[]"
);

var recentRecipes = JSON.parse(
    sessionStorage.getItem("recentRecipes") || "[]"
);



function changeRecipe() {

    var random = Math.floor(Math.random() * recipes.length);

    while (random == oldIndex) {
        random = Math.floor(Math.random() * recipes.length);
    }

    oldIndex = random;

    currentRecipe = recipes[random];

    showRecipe();

    currentTab = "ingredients";

    changeTab();

    activeTab();

}



function showRecipe() {

    document.getElementById("recipeTitle").innerHTML =
        currentRecipe.title;

    document.getElementById("recipeDescription").innerHTML =
        currentRecipe.description;

    document.getElementById("category").innerHTML =
        currentRecipe.category;

    document.getElementById("difficulty").innerHTML =
        currentRecipe.difficulty;

    document.getElementById("rating").innerHTML =
        currentRecipe.rating;

    document.getElementById("reviews").innerHTML =
        currentRecipe.reviews;

    document.getElementById("prepTime").innerHTML =
        currentRecipe.prep;

    document.getElementById("cookTime").innerHTML =
        currentRecipe.cook;

    document.getElementById("servings").innerHTML =
        currentRecipe.servings;

    var image = document.getElementById("recipeImage");

    image.onerror = function() {
        image.onerror = null;
        image.src = "https://images.unsplash.com/photo-1547592180-85f173990554";
    };

    image.src = currentRecipe.image;

   

}



function changeTab() {

    var content = document.getElementById("tabContent");

    var html = "";

    if (currentTab == "ingredients") {

        currentRecipe.ingredients.forEach(function(item, index) {

            html += `
                <div class="ingredient-item">
                    <span class="ingredient-number">
                        ${index + 1}
                    </span>

                    ${item}
                </div>
            `;

        });

    }

    else if (currentTab == "instructions") {

        html += '<ol class="steps">';

        currentRecipe.instructions.forEach(function(item) {

            html += `<li>${item}</li>`;

        });

        html += "</ol>";

    }

    else if (currentTab == "nutrition") {

        html += '<div class="row g-3">';

        currentRecipe.nutrition.forEach(function(item) {

            html += `
                <div class="col-6">
                    <div class="nutrition-item">
                        <small>${item[0]}</small>
                        <h5>${item[1]}</h5>
                    </div>
                </div>
            `;

        });

        html += "</div>";

    }

    else if (currentTab == "tips") {

        html += '<ul class="tips-list">';

        currentRecipe.tips.forEach(function(item) {

            html += `<li>${item}</li>`;

        });

        html += "</ul>";

    }

    content.innerHTML = html;

}



function activeTab() {

    var tabs = document.querySelectorAll(".tab");

    tabs.forEach(function(item) {

        item.classList.remove("active");

        if (item.getAttribute("data-tab") == currentTab) {
            item.classList.add("active");
        }

    });

}



var tabs = document.querySelectorAll(".tab");

tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        currentTab = tab.getAttribute("data-tab");

        activeTab();

        changeTab();

    });

});


document.getElementById("anotherBtn").addEventListener("click", function() {

    changeRecipe();

});


document.getElementById("bookmarkBtn").addEventListener("click", function() {

    if (savedRecipes.includes(currentRecipe.title)) {

        savedRecipes = savedRecipes.filter(function(item) {
            return item != currentRecipe.title;
        });

        showMessage("Recipe removed!");

    } else {

        savedRecipes.push(currentRecipe.title);

        showMessage("Recipe saved!");

    }

    localStorage.setItem(
        "savedRecipes",
        JSON.stringify(savedRecipes)
    );

    showRecipe();

});


changeRecipe();
