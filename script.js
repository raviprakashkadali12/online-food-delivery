const loadBtn = document.getElementById("loadBtn");
const message = document.getElementById("message");
const container = document.getElementById("restaurants");

// Fetch API + async/await: retrieve restaurant details from the JSON file
async function getRestaurants() {
  const response = await fetch("restaurants.json");

  if (!response.ok) {
    throw new Error("Could not load restaurant data (HTTP " + response.status + ").");
  }
  return response.json();
}

// DOM manipulation: show each restaurant as a card
function displayRestaurants(restaurants) {
  const cards = restaurants.map((restaurant) => {
    const card = document.createElement("article");
    card.className = "card";

    const name = document.createElement("h2");
    name.textContent = restaurant.name;

    const category = document.createElement("p");
    const categoryLabel = document.createElement("strong");
    categoryLabel.textContent = "Food Category: ";
    category.append(categoryLabel, restaurant.category);

    const location = document.createElement("p");
    const locationLabel = document.createElement("strong");
    locationLabel.textContent = "Location: ";
    location.append(locationLabel, restaurant.location);

    card.append(name, category, location);
    return card;
  });

  container.replaceChildren(...cards);
}

// Button handler with try...catch error handling
async function loadRestaurants() {
  loadBtn.disabled = true;
  message.className = "";
  message.textContent = "Loading restaurants...";

  try {
    const restaurants = await getRestaurants();
    displayRestaurants(restaurants);
    message.textContent = restaurants.length + " restaurants available.";
  } catch (error) {
    container.replaceChildren();
    message.className = "error";
    message.textContent = "Error: " + error.message;
  } finally {
    loadBtn.disabled = false;
  }
}

loadBtn.addEventListener("click", loadRestaurants);
