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

