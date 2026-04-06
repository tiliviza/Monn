document.addEventListener('DOMContentLoaded', () => {

  const phone = localStorage.getItem('userPhone');
  const phoneEl = document.getElementById('userPhone');

  if (phone) {
    phoneEl.textContent = phone;
  } else {
    window.location.href = 'index.html';
  }

  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('userPhone');
    window.location.href = 'index.html';
  });

});
