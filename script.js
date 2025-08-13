// List of food items
const foodItems = [
  { name: "Margherita Pizza", category: "pizza", image: "https://via.placeholder.com/200x120?text=Pizza", price: 8 },
  { name: "Cheeseburger", category: "burger", image: "https://via.placeholder.com/200x120?text=Burger", price: 6 },
  { name: "Coke", category: "drink", image: "https://via.placeholder.com/200x120?text=Drink", price: 2 },
  { name: "Veggie Pizza", category: "pizza", image: "https://via.placeholder.com/200x120?text=Veg+Pizza", price: 9 },
  { name: "Chicken Burger", category: "burger", image: "https://via.placeholder.com/200x120?text=Chicken+Burger", price: 7 },
  { name: "Orange Juice", category: "drink", image: "https://via.placeholder.com/200x120?text=Juice", price: 3 }
];

let cartCount = 0;

// Display food items based on category
function displayItems(category = "all") {
  const container = document.getElementById("food-container");
  container.innerHTML = ""; // Clear previous items

  // Filter items
  const filteredItems = category === "all"
    ? foodItems
    : foodItems.filter(item => item.category === category);

  // Create and display each item
  filteredItems.forEach(item => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "food-item";
    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>$${item.price.toFixed(2)}</p>
      <button onclick="addToCart()">Add to Cart</button>
    `;
    container.appendChild(itemDiv);
  });
}

// Increase cart count
function addToCart() {
  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;
}

// Filter items by category
function filterItems(category) {
  displayItems(category);
}

// Load all items on page load
window.onload = () => {
  displayItems("all");
};
