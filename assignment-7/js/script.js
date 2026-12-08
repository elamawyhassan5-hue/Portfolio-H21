/* =====================================================
   What's For Dinner
   - كل وجبة = Object
   - مجموعة الوجبات = Array of Objects
   - الاختيار العشوائي بـ Math.random()
   ===================================================== */

// ============ 1) الداتا ============
// فولدر الصور (جنب index.html). لو امتداد صورك مش .jpg غيّره في اسم الملف جوا كل وجبة
const IMAGES_DIR = "images/";

const meals = [
  {
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    category: "Asian",
    level: "Intermediate",
    rating: 4.8,
    reviews: 445,
    image: "pad-thai.jpg",
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
      "Vegetable oil for frying",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve hot topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    nutrition: {
      calories: 540,
      protein: 32,
      carbs: 62,
      fat: 16,
      fiber: 4,
      sodium: 1120,
    },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    category: "Seafood",
    level: "Easy",
    rating: 4.8,
    reviews: 356,
    image: "shrimp-scampi.jpg",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
      "Salt and black pepper",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley and lemon zest, then serve immediately.",
    ],
    nutrition: {
      calories: 520,
      protein: 36,
      carbs: 54,
      fat: 18,
      fiber: 3,
      sodium: 620,
    },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    category: "Italian",
    level: "Intermediate",
    rating: 4.9,
    reviews: 478,
    image: "lasagna-bolognese.jpg",
    prepTime: 30,
    cookTime: 90,
    servings: 4,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Sauté onion and carrots, add beef and tomatoes, then simmer for 30 minutes to make the bolognese sauce.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    nutrition: {
      calories: 680,
      protein: 42,
      carbs: 58,
      fat: 28,
      fiber: 6,
      sodium: 920,
    },
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  {
    name: "Beef Tacos",
    description: "Seasoned beef in crispy shells with fresh toppings",
    category: "Mexican",
    level: "Easy",
    rating: 4.7,
    reviews: 312,
    image: "beef-tacos.jpg",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 small taco shells",
      "1 onion, finely diced",
      "2 cloves garlic, minced",
      "2 tablespoons taco seasoning",
      "2 tomatoes, diced",
      "1 cup shredded lettuce",
      "100g cheddar cheese, grated",
      "1/2 cup sour cream",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Heat a large pan over medium-high heat and cook the onion for 2 minutes.",
      "Add garlic and ground beef, breaking it up until browned, about 6 minutes.",
      "Stir in taco seasoning with 1/4 cup water and simmer for 3-4 minutes.",
      "Warm the taco shells in the oven at 180°C for 3 minutes.",
      "Fill each shell with beef, then add lettuce, tomatoes, and cheese.",
      "Top with sour cream, cilantro, and a squeeze of lime.",
    ],
    nutrition: {
      calories: 480,
      protein: 28,
      carbs: 36,
      fat: 24,
      fiber: 5,
      sodium: 780,
    },
    tips: [
      "Drain excess fat from the beef for crispier tacos",
      "Warm the shells first so they don't crack",
      "Add toppings right before eating to keep them fresh",
      "Use a squeeze of lime to brighten the flavor",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    description: "Tender grilled chicken in a creamy spiced tomato sauce",
    category: "Indian",
    level: "Intermediate",
    rating: 4.9,
    reviews: 521,
    image: "chicken-tikka-masala.jpg",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala spice mix",
      "1 tablespoon ginger-garlic paste",
      "1 onion, finely chopped",
      "400g canned crushed tomatoes",
      "1/2 cup heavy cream",
      "2 tablespoons butter",
      "Fresh cilantro, chopped",
      "Basmati rice, to serve",
    ],
    instructions: [
      "Mix chicken with yogurt, half the spice mix, and ginger-garlic paste. Marinate for at least 30 minutes.",
      "Grill or pan-sear the chicken until charred, about 8 minutes. Set aside.",
      "Melt butter in a pot and cook the onion until golden, about 6 minutes.",
      "Add the remaining spices and tomatoes, then simmer for 10 minutes.",
      "Stir in cream and the chicken, and simmer for another 8 minutes.",
      "Garnish with cilantro and serve with basmati rice.",
    ],
    nutrition: {
      calories: 610,
      protein: 38,
      carbs: 48,
      fat: 26,
      fiber: 4,
      sodium: 890,
    },
    tips: [
      "Marinate overnight for the most tender chicken",
      "Char the chicken well for a smoky restaurant-style flavor",
      "Add the cream off the heat to prevent splitting",
      "Serve with warm naan to soak up the sauce",
    ],
  },
  {
    name: "Greek Chicken Bowl",
    description:
      "Grilled lemon-oregano chicken with fresh veggies and tzatziki",
    category: "Mediterranean",
    level: "Easy",
    rating: 4.6,
    reviews: 268,
    image: "greek-chicken-bowl.jpg",
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    ingredients: [
      "2 chicken breasts (about 400g)",
      "2 tablespoons olive oil",
      "Juice of 1 lemon",
      "1 teaspoon dried oregano",
      "1 cup cooked rice or quinoa",
      "1 cucumber, diced",
      "200g cherry tomatoes, halved",
      "1/2 red onion, sliced",
      "80g feta cheese, crumbled",
      "1/2 cup tzatziki",
      "Kalamata olives",
    ],
    instructions: [
      "Marinate chicken with olive oil, lemon juice, oregano, salt, and pepper for 15 minutes.",
      "Grill chicken over medium-high heat for 5 minutes per side until cooked through.",
      "Rest the chicken for 5 minutes, then slice.",
      "Divide rice between two bowls and arrange cucumber, tomatoes, onion, and olives.",
      "Top with chicken, feta, and a generous spoonful of tzatziki.",
    ],
    nutrition: {
      calories: 450,
      protein: 38,
      carbs: 32,
      fat: 18,
      fiber: 6,
      sodium: 540,
    },
    tips: [
      "Pound the chicken to an even thickness so it cooks evenly",
      "Always rest the chicken so it stays juicy",
      "Salt the cucumber lightly to keep the bowl from getting watery",
      "Prep the veggies while the chicken marinates",
    ],
  },
  {
    name: "Mushroom Risotto",
    description:
      "Creamy Italian rice slowly cooked with garlic mushrooms and parmesan",
    category: "Vegetarian",
    level: "Intermediate",
    rating: 4.7,
    reviews: 389,
    image: "mushroom-risotto.jpg",
    prepTime: 10,
    cookTime: 30,
    servings: 3,
    ingredients: [
      "300g arborio rice",
      "300g mushrooms, sliced",
      "1 liter warm vegetable stock",
      "1 small onion, finely diced",
      "3 cloves garlic, minced",
      "1/2 cup white wine",
      "3 tablespoons butter",
      "60g parmesan cheese, grated",
      "1 tablespoon olive oil",
      "Fresh thyme and parsley",
    ],
    instructions: [
      "Sauté mushrooms in olive oil until golden, about 5 minutes. Set aside.",
      "Melt 1 tablespoon butter, then cook onion and garlic until soft.",
      "Add rice and toast for 2 minutes, stirring constantly.",
      "Pour in the wine and stir until absorbed.",
      "Add the stock one ladle at a time, stirring until each is absorbed, about 20 minutes.",
      "Fold in mushrooms, remaining butter, and parmesan. Rest for 2 minutes and serve.",
    ],
    nutrition: {
      calories: 520,
      protein: 14,
      carbs: 74,
      fat: 18,
      fiber: 4,
      sodium: 680,
    },
    tips: [
      "Keep the stock warm so the rice cooks evenly",
      "Stir often to release the starch for a creamy texture",
      "Don't wash the rice before cooking",
      "Finish with butter and cheese off the heat",
    ],
  },
];

// ============ 2) إعدادات ثابتة ============
const LONG_TIME_LIMIT = 45; // لو الوقت الكلي أكتر من كده بنظهر رسالة التنبيه

// شكل بديل لو الصورة ماحملتش
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#fb923c"/><stop offset="1" stop-color="#f43f5e"/>' +
      "</linearGradient></defs>" +
      '<rect width="100%" height="100%" fill="url(#g)"/></svg>',
  );

// بيانات تبويب الـ Nutrition (الترتيب زي الديزاين)
const nutritionItems = [
  {
    key: "calories",
    label: "Calories",
    icon: "fa-fire",
    color: "orange",
    unit: " kcal",
  },
  {
    key: "protein",
    label: "Protein",
    icon: "fa-dumbbell",
    color: "blue",
    unit: "g",
  },
  {
    key: "carbs",
    label: "Carbohydrates",
    icon: "fa-wheat-awn",
    color: "yellow",
    unit: "g",
  },
  { key: "fat", label: "Fat", icon: "fa-droplet", color: "red", unit: "g" },
  {
    key: "fiber",
    label: "Fiber",
    icon: "fa-seedling",
    color: "green",
    unit: "g",
  },
  {
    key: "sodium",
    label: "Sodium",
    icon: "fa-cube",
    color: "pink",
    unit: "mg",
  },
];

// ============ 3) عناصر الصفحة ============
const card = document.getElementById("recipeCard");
const mealImage = document.getElementById("mealImage");
const mealRating = document.getElementById("mealRating");
const mealReviews = document.getElementById("mealReviews");
const prepTimeEl = document.getElementById("prepTime");
const cookTimeEl = document.getElementById("cookTime");
const servingsEl = document.getElementById("servings");
const mealLevel = document.getElementById("mealLevel");
const mealCategory = document.getElementById("mealCategory");
const mealName = document.getElementById("mealName");
const mealDescription = document.getElementById("mealDescription");
const timeAlert = document.getElementById("timeAlert");
const tabPanel = document.getElementById("tabPanel");
const tabButtons = document.querySelectorAll(".tab-btn");
const bookmarkBtn = document.getElementById("bookmarkBtn");
const shareBtn = document.getElementById("shareBtn");
const nextBtn = document.getElementById("nextBtn");

// ============ 4) الحالة (State) ============
let currentIndex = -1; // index الوجبة الحالية
let currentMeal = null; // الوجبة الحالية
let activeTab = "ingredients";
const savedMeals = []; // أسماء الوجبات المحفوظة

// ============ 5) Functions ============

// بتختار index عشوائي ومش بتكرر نفس الوجبة مرتين ورا بعض
function getRandomIndex() {
  let index;
  do {
    index = Math.floor(Math.random() * meals.length);
  } while (index === currentIndex && meals.length > 1);
  return index;
}

// الوقت الكلي = التحضير + الطبخ
function getTotalTime(meal) {
  return meal.prepTime + meal.cookTime;
}

// بترجع HTML الخاص بكل تبويب
function getTabContent(tab, meal) {
  if (tab === "ingredients") {
    return `
      <ul class="ingredients-list">
        ${meal.ingredients
          .map(
            (item, i) =>
              `<li><span class="num-dot">${i + 1}</span>${item}</li>`,
          )
          .join("")}
      </ul>`;
  }

  if (tab === "instructions") {
    return `
      <ol class="steps-list">
        ${meal.instructions
          .map(
            (step, i) =>
              `<li><span class="num-box">${i + 1}</span><span>${step}</span></li>`,
          )
          .join("")}
      </ol>`;
  }

  if (tab === "nutrition") {
    return `
      <div class="nutrition-grid">
        ${nutritionItems
          .map(
            (item) => `
          <div class="nutri-card">
            <span class="nutri-icon ${item.color}"><i class="fa-solid ${item.icon}"></i></span>
            <span class="nutri-label">${item.label}</span>
            <strong class="nutri-value">${meal.nutrition[item.key]}${item.unit}</strong>
          </div>`,
          )
          .join("")}
      </div>`;
  }

  // tips
  return `
    <ul class="tips-list">
      ${meal.tips
        .map(
          (tip) =>
            `<li><i class="fa-solid fa-circle-check"></i><span>${tip}</span></li>`,
        )
        .join("")}
    </ul>`;
}

// بتغيّر التبويب النشط وتعرض محتواه
function setActiveTab(tab) {
  activeTab = tab;

  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });

  tabPanel.innerHTML = getTabContent(tab, currentMeal);
  tabPanel.scrollTop = 0; // نرجّع الـ scroll الداخلي لفوق
}

// بتعرض وجبة كاملة
function showMeal(index) {
  currentIndex = index;
  currentMeal = meals[index];
  const meal = currentMeal;

  // الصورة
  mealImage.onerror = () => {
    mealImage.onerror = null;
    mealImage.src = FALLBACK_IMAGE;
  };
  mealImage.src = IMAGES_DIR + meal.image;
  mealImage.alt = meal.name;

  // البيانات الأساسية
  mealRating.textContent = meal.rating;
  mealReviews.textContent = `(${meal.reviews} reviews)`;
  prepTimeEl.textContent = `${meal.prepTime} min`;
  cookTimeEl.textContent = `${meal.cookTime} min`;
  servingsEl.textContent = `${meal.servings} people`;
  mealName.textContent = meal.name;
  mealDescription.textContent = meal.description;
  mealCategory.textContent = meal.category;

  // مستوى الصعوبة
  mealLevel.textContent = meal.level;
  mealLevel.className = `badge-pill level-${meal.level.toLowerCase()}`;

  // رسالة الوقت الطويل: بتظهر بس لو الوقت الكلي أكبر من 45 دقيقة
  timeAlert.classList.toggle("d-none", getTotalTime(meal) <= LONG_TIME_LIMIT);

  // زرار الحفظ
  bookmarkBtn.classList.toggle("active", savedMeals.includes(meal.name));

  // نبدأ دايمًا بتبويب Ingredients
  setActiveTab("ingredients");

  // أنيميشن بسيط
  card.classList.remove("is-changing");
  void card.offsetWidth; // عشان الأنيميشن يتعاد
  card.classList.add("is-changing");
}

// ============ 6) Events ============
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
});

nextBtn.addEventListener("click", () => {
  showMeal(getRandomIndex());

  // على الموبايل الكارت طويل، فبنرجع لأول الكارت
  if (window.innerWidth < 992) {
    card.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

bookmarkBtn.addEventListener("click", () => {
  const name = currentMeal.name;
  const position = savedMeals.indexOf(name);

  if (position === -1) {
    savedMeals.push(name);
  } else {
    savedMeals.splice(position, 1);
  }
  bookmarkBtn.classList.toggle("active", savedMeals.includes(name));
});

shareBtn.addEventListener("click", async () => {
  const text = `${currentMeal.name} - ${currentMeal.description}`;
  const icon = shareBtn.querySelector("i");

  try {
    if (navigator.share) {
      await navigator.share({ title: currentMeal.name, text });
    } else {
      await navigator.clipboard.writeText(text);
      icon.className = "fa-solid fa-check";
      setTimeout(() => (icon.className = "fa-solid fa-share-nodes"), 1500);
    }
  } catch (error) {
    // المستخدم قفل نافذة المشاركة، مفيش مشكلة
  }
});

// ============ 7) أول تشغيل: وجبة عشوائية ============
showMeal(getRandomIndex());
