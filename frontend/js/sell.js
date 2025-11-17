document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('sellForm');
  const msg = document.getElementById('sellMessage');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const title = form.cropName.value.trim();
    const quantity = form.cropQty.value.trim();
    const price = form.cropPrice.value.trim();
    const category= form.category.value.trim();
    console.log({ title,quantity,price,category})

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title,quantity, price,category })
      });
      if (!res.ok) throw new Error('Failed to add crop');
      msg.textContent = 'Crop added successfully!';
      msg.style.color = 'green';
      form.reset();
    } catch (err) {
      msg.textContent = err.message;
      msg.style.color = 'red';
    }
  });
});
