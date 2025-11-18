// Check if user is logged in
function checkLogin() {
  return localStorage.getItem('token');
}

function logout() {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
}

function showMessage(id, text, isError=false) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = text;
    el.style.color = isError ? 'red' : 'green';
  }
}

async function apiRequest(url, method='GET', body=null, token=null) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : null });
  return res.json();
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('logoutBtn');
  if (btn) btn.addEventListener('click', logout);
});


//ml part

document.getElementById('cropForm').addEventListener('submit', async function(e){
    e.preventDefault();

    try {
        const response = await fetch('http://127.0.0.1:5000/predict', {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({
                N: document.getElementById('N').value,
                P: document.getElementById('P').value,
                K: document.getElementById('K').value,
                temperature: document.getElementById('temperature').value,
                humidity: document.getElementById('humidity').value,
                ph: document.getElementById('ph').value,
                rainfall: document.getElementById('rainfall').value
            })
        });

        const data = await response.json();
        if(data.recommended_crop){
            document.getElementById('result').innerText = `Recommended Crop: ${data.recommended_crop}`;
        } else {
            document.getElementById('result').innerText = `Error: ${data.error}`;
        }
    } catch (err) {
        document.getElementById('result').innerText = `Error: ${err}`;
    }
});
