const allFoodItems = [
  // Keeping only the base photo ID and necessary rendering parameters for stability
  { name: "Margherita Pizza", type: "Italian", rating: 4.5, img: "https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?w=400&auto=format&fit=crop&q=80", description: "Classic tomato, mozzarella, and basil." },
  { name: "Caesar Salad", type: "Classic", rating: 3.9, img: "https://images.unsplash.com/photo-1550304943-4f952c422c54?w=400&auto=format&fit=crop&q=80", description: "Crisp romaine, croutons, and creamy dressing." },
  { name: "Tuna Sushi Rolls", type: "Japanese", rating: 4.8, img: "https://images.unsplash.com/photo-1579871758652-94b2a8d13264?w=400&auto=format&fit=crop&q=80", description: "Fresh tuna and rice, served with soy sauce." },
  { name: "Beef Burger", type: "American", rating: 4.2, img: "https://images.unsplash.com/photo-1568901346549-c1a5b82b9a78?w=400&auto=format&fit=crop&q=80", description: "Juicy patty, cheese, lettuce, and tomato." },
  { name: "Vegetable Curry", type: "Indian", rating: 4.6, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80", description: "Mixed veggies in a rich, spicy coconut sauce." },
  { name: "Pepperoni Pizza", type: "Italian", rating: 4.1, img: "https://images.unsplash.com/photo-1628840042761-bd80a842777f?w=400&auto=format&fit=crop&q=80", description: "Spicy pepperoni on a classic crust." },
  { name: "Spicy Chicken Tacos", type: "American", rating: 4.7, img: "https://images.unsplash.com/photo-1565299624942-4386e82a7f5a?w=400&auto=format&fit=crop&q=80", description: "Grilled chicken with a spicy salsa." }
];

/**
 * Creates the HTML string for a single food card.
 */
function createFoodCard(food) {
  const starRating = '⭐'.repeat(Math.round(food.rating));
  return `
    <div class="food-card">
      <img src="${food.img}" alt="${food.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/200/ff6347/ffffff?text=No+Image';">
      <div class="food-info">
        <h3>${food.name}</h3>
        <p><strong>Cuisine:</strong> ${food.type}</p>
        <p><strong>Rating:</strong> ${food.rating} ${starRating}</p>
        <p>${food.description}</p>
      </div>
    </div>
  `;
}

/**
 * Main function executed when the search, filter, or sort changes.
 */
function searchFood() {
  // 1. Get Control Values
  const query = document.getElementById('searchInput').value.toLowerCase();
  const cuisineFilter = document.getElementById('cuisineFilter').value;
  const sortOrder = document.getElementById('sortOrder').value;
  const resultsContainer = document.getElementById('results');

  // 2. Filter Logic (Search Box and Cuisine Select)
  let results = allFoodItems.filter(item => {
    const matchesQuery = item.name.toLowerCase().includes(query) ||
                         item.type.toLowerCase().includes(query);
    
    // FIX: Ensure cuisineFilter is exact match (it already was, but confirming logic)
    // The filter value is the exact string (e.g., 'Italian'), or an empty string ('').
    const matchesCuisine = cuisineFilter === '' || item.type === cuisineFilter;
    
    return matchesQuery && matchesCuisine;
  });

  // 3. Sort Logic
  results.sort((a, b) => {
    switch (sortOrder) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'rating-asc': 
        return a.rating - b.rating;
      case 'rating-desc': 
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  // 4. Render Results 
  resultsContainer.innerHTML = ''; 

  if (results.length === 0) {
    resultsContainer.innerHTML = `<p class="placeholder">
        No dishes found matching your criteria. Try adjusting the search or filters!
    </p>`;
  } else {
    // Use map and join('') for efficient DOM manipulation
    const foodCardsHTML = results.map(createFoodCard).join('');
    resultsContainer.innerHTML = foodCardsHTML;
  }
}

// Initial display of all items when the page loads (or script runs)
document.addEventListener('DOMContentLoaded', searchFood);