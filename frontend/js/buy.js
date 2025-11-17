document.addEventListener('DOMContentLoaded', () => {
  const cropList = document.getElementById('cropList');
  const categoryFilter = document.getElementById('categoryFilter');
  const searchBar = document.getElementById('searchBar');
  const sortOptions = document.getElementById('sortOptions');

  let allCrops = []; // store all crops

  loadCrops(); // Load crops on page load

  // ============================================
  // 1️⃣ CATEGORY FILTER
  // ============================================
  categoryFilter.addEventListener('change', () => {
    const selectedCategory = categoryFilter.value;

    if (selectedCategory === "all") {
      displayCrops(allCrops);
    } else {
      loadCropsByCategory(selectedCategory);
    }
  });

  // ============================================
  // 2️⃣ SEARCH BAR FILTER
  // ============================================
  searchBar.addEventListener('input', () => {
    const keyword = searchBar.value.toLowerCase();

    const filtered = allCrops.filter(crop =>
      crop.title.toLowerCase().includes(keyword)
    );

    displayCrops(filtered);
  });

  // ============================================
  // 3️⃣ SORTING LOGIC
  // ============================================
  sortOptions.addEventListener('change', () => {
    const option = sortOptions.value;
    let sorted = [...allCrops];

    if (option === "low-high") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (option === "high-low") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (option === "quantity") {
      sorted.sort((a, b) => b.quantity - a.quantity);
    } else if (option === "latest") {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    displayCrops(sorted);
  });

  // ============================================
  // 4️⃣ LOAD ALL CROPS
  // ============================================
  async function loadCrops() {
    try {
      const res = await fetch('http://localhost:5000/api/products/get');
      if (!res.ok) throw new Error('Failed to load crops');

      allCrops = await res.json();
      displayCrops(allCrops);
    } catch (err) {
      cropList.textContent = "Error: " + err.message;
    }
  }

  // ============================================
  // 5️⃣ LOAD CROPS BY CATEGORY
  // ============================================
  async function loadCropsByCategory(category) {
    try {
      const res = await fetch(`http://localhost:5000/api/products/category/${category}`);
      if (!res.ok) throw new Error('No such category');

      const crops = await res.json();
      displayCrops(crops);
    } catch (err) {
      cropList.textContent = "Error: " + err.message;
    }
  }

  // ============================================
  // 6️⃣ DISPLAY CROPS
  // ============================================
  function displayCrops(crops) {
    cropList.innerHTML = '';

    if (!crops.length) {
      cropList.innerHTML = "<p>No crops found</p>";
      return;
    }

    crops.forEach(crop => {
      const card = document.createElement('div');
      card.className = 'crop-card';

      card.innerHTML = `
        <h3>${crop.title}</h3>
        <p>Quantity: ${crop.quantity}</p>
        <p>Price: ₹${crop.price}</p>
        <p>Category: ${crop.category}</p>

        <button class="add-btn" onclick="addToCart('${crop._id}')">Add to Cart</button>
        <button class="delete-btn" onclick="deleteCrop('${crop._id}')">Delete</button>
      `;

      cropList.appendChild(card);
    });
  }
});


// ====================================================================
// ⭐ 7️⃣ ADD TO CART (WORKING FRONTEND + BACKEND API CALL)
// ====================================================================
async function addToCart(productId) {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/cart/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ productId })
    });

    if (!res.ok) throw new Error("Failed to add to cart");

    const data = await res.json();
    alert("Added to cart!");
  } catch (err) {
    alert("Error adding to cart");
    console.log(err);
  }
}


// ====================================================================
// 8️⃣ DELETE CROP
// ====================================================================
async function deleteCrop(id) {
  if (!confirm("Are you sure you want to delete this crop?")) return;

  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:5000/api/products/delete/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text);
    }

    alert("Crop deleted successfully!");
    location.reload();
  } catch (err) {
    alert("Error deleting crop");
  }
}
