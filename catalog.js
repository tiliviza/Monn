function searchProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.product-card').forEach(card => {
    const title = card.querySelector('.product-card__title').textContent.toLowerCase();
    card.style.display = title.includes(query) ? '' : 'none';
  });
}

function filterProducts(category) {
  document.querySelectorAll('.product-card').forEach(card => {
    card.style.display =
      (category === 'all' || card.dataset.category === category) ? '' : 'none';
  });
}

function addToCart(button, name, color, size, price, image) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(
    i => i.name === name && i.color === color && i.size === size
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, color, size, price, image, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  if (typeof sharedUpdateCartCount === 'function') sharedUpdateCartCount();

  button.textContent = 'Перейти в корзину';
  button.classList.add('product-card__button--in-cart');
  button.onclick = () => { window.location.href = 'cart.html'; };
}

document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('searchInput')
    .addEventListener('input', searchProducts);

  document.getElementById('filterSelect')
    .addEventListener('change', function () { filterProducts(this.value); });

  document.querySelectorAll('.product-card__button').forEach(btn => {
    btn.addEventListener('click', function () {
      addToCart(
        this,
        this.dataset.name,
        this.dataset.color,
        this.dataset.size,
        Number(this.dataset.price),
        this.dataset.image
      );
    });
  });
});
