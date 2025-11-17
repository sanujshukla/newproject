document.addEventListener("DOMContentLoaded", loadCart);

async function loadCart() {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      window.location.href = "login.html";
      return;
    }

    const res = await fetch("http://localhost:5000/api/cart", {
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (!res.ok) throw new Error("Failed to load cart");

    const data = await res.json();
    displayCartItems(data.cart);

  } catch (error) {
    console.error(error);
    document.getElementById("cartItems").innerHTML =
      `<p class="error">Failed to load cart items.</p>`;
  }
}

function displayCartItems(cart) {
  const container = document.getElementById("cartItems");
  container.innerHTML = "";

  if (!cart.length) {
    container.innerHTML = `<p>Your cart is empty.</p>`;
    document.getElementById("totalPrice").innerText = 0;
    return;
  }

  let total = 0;

  cart.forEach(item => {
    total += item.cropPrice * item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <h3>${item.cropName}</h3>
      <p>₹${item.cropPrice} × ${item.quantity}</p>
      <button class="removeBtn" onclick="removeItem('${item._id}')">Remove</button>
    `;

    container.appendChild(div);
  });

  document.getElementById("totalPrice").innerText = total;
}

async function removeItem(id) {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:5000/api/cart/remove/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || "Failed to remove item");

    loadCart(); // reload cart

  } catch (error) {
    console.error("Remove item error:", error);
    alert(error.message);
  }
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  alert("Checkout feature coming soon!");
});
