const recipes = [
  {
    name: "APPLE CRISP",
    description: "This apple crisp recipe is a simple yet delicious fall dessert that's great served warm with vanilla ice cream.",
    tags: ["dessert"],
    rating: 4.0,
    image: "images/apple-crisp.jpg",
    alt: "Apple crisp with a golden crumble topping"
  },
  {
    name: "Black Beans and Rice",
    description: "This black beans and rice recipe is a hearty, comforting dish that's great for a weeknight dinner.",
    tags: ["dinner"],
    rating: 4.0,
    image: "images/black-beans-and-rice.jpg",
    alt: "Black beans and rice served together"
  },
  {
    name: "Chicken Curry",
    description: "This chicken curry is a warm, flavorful dinner that's great when you're craving a comforting meal.",
    tags: ["dinner"],
    rating: 5.0,
    image: "images/chicken-curry.webp",
    alt: "Chicken curry in a rich sauce"
  },
  {
    name: "Chocolate Chip Cookies",
    description: "These chocolate chip cookies are a classic treat with golden edges. Enjoy them warm or share a batch with friends.",
    tags: ["dessert"],
    rating: 5.0,
    image: "images/chocolate-chip-cookies.jpg",
    alt: "Golden chocolate chip cookies"
  },
  {
    name: "Escalopes de Poulet à la Crème",
    description: "This French chicken dish has a smooth cream sauce and makes a comforting dinner.",
    tags: ["dinner"],
    rating: 4.0,
    image: "images/escalopes-de-poulet-a-la-creme.webp",
    alt: "Chicken escalopes served with cream sauce"
  },
  {
    name: "German Gooseberry Cake",
    description: "This German gooseberry cake balances tart fruit with a sweet cake that's great with afternoon coffee.",
    tags: ["dessert"],
    rating: 4.0,
    image: "images/german-gooseberry-cake.jpg",
    alt: "German gooseberry cake with fruit filling"
  },
  {
    name: "Roasted Potatoes",
    description: "These roasted potatoes are golden on the outside and tender in the middle. They make a simple side for dinner.",
    tags: ["side dish"],
    rating: 4.0,
    image: "images/roasted-potatoes.webp",
    alt: "Golden roasted potatoes"
  },
  {
    name: "Sweet Potato Waffles",
    description: "These sweet potato waffles are a cozy breakfast with crisp edges and a soft center.",
    tags: ["breakfast"],
    rating: 4.0,
    image: "images/sweet-potato-waffle-md.jpg",
    alt: "Golden sweet potato waffles"
  }
];

const searchForm = document.querySelector(".search-form");
const searchStatus = document.querySelector("#search-status");
const results = document.querySelector("#recipe-results");
const template = document.querySelector("#recipe-template");

function createRecipeCard(recipe, index) {
  const card = template.content.firstElementChild.cloneNode(true);
  const image = card.querySelector(".recipe-image");
  const title = card.querySelector("h2");
  const rating = card.querySelector(".rating");

  image.src = recipe.image;
  image.alt = recipe.alt;
  title.textContent = recipe.name;
  title.id = `recipe-title-${index + 1}`;
  card.setAttribute("aria-labelledby", title.id);
  card.querySelector(".tag").textContent = recipe.tags.join(", ");
  card.querySelector(".description").textContent = recipe.description;
  card.querySelector(".rating-number").textContent = recipe.rating.toFixed(1);
  rating.setAttribute("aria-label", `Rating: ${recipe.rating} out of 5 stars`);

  Array.from(rating.children).forEach((star, starIndex) => {
    const filled = starIndex < recipe.rating;
    star.className = filled ? "icon-star" : "icon-star-empty";
    star.textContent = filled ? "⭐" : "☆";
  });

  return card;
}

function renderRecipes(matches) {
  results.replaceChildren(...matches.map(createRecipeCard));
  searchStatus.textContent = matches.length ? "" : "No recipes found.";
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = searchForm.elements.namedItem("search").value.trim().toLowerCase();
  const keywords = query.split(/\s+/).filter(Boolean);
  const matches = recipes.filter((recipe) => {
    const fields = [recipe.name, recipe.description, ...recipe.tags];
    return keywords.every((keyword) =>
      fields.some((field) => field.toLowerCase().includes(keyword))
    );
  });

  matches.sort((first, second) => first.name.localeCompare(second.name));
  renderRecipes(matches);
});

renderRecipes([recipes[Math.floor(Math.random() * recipes.length)]]);
