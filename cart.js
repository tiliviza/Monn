function loadCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const container = document.getElementById('cartItems');
  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = '<p style="font-size:18px;color:#888;text-align:center;padding:40px;">Корзина пуста ✿</p>';
    updateSummary(0, 0);
    return;
  }

  let totalPrice = 0;
  let totalQuantity = 0;

  cart.forEach((item, index) => {
    totalPrice += item.price * item.quantity;
    totalQuantity += item.quantity;

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="item-info">
        <div class="item-title">${item.name}</div>
        <div class="item-details">
          ${item.color !== '—' ? item.color : ''}
          ${item.size !== '—' ? '/ ' + item.size : ''}
        </div>
        <div class="item-price" style="font-weight:600; margin:8px 0; color:rgb(151,24,45);">
          ${(item.price * item.quantity).toLocaleString()} ₽
        </div>
        <div class="quantity">
          <button data-index="${index}" data-delta="-1">−</button>
          <span>${item.quantity}</span>
          <button data-index="${index}" data-delta="1">+</button>
        </div>
      </div>
      <button class="item-delete" data-index="${index}" title="Удалить">✕</button>
    `;
    container.appendChild(div);
  });

  updateSummary(totalQuantity, totalPrice);

  container.querySelectorAll('.quantity button').forEach(btn => {
    btn.addEventListener('click', () => {
      changeQuantity(Number(btn.dataset.index), Number(btn.dataset.delta));
    });
  });

  container.querySelectorAll('.item-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      removeItem(Number(btn.dataset.index));
    });
  });
}

function changeQuantity(index, delta) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
  if (typeof sharedUpdateCartCount === 'function') sharedUpdateCartCount();
}

function removeItem(index) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
  if (typeof sharedUpdateCartCount === 'function') sharedUpdateCartCount();
}

function updateSummary(quantity, price) {
  document.getElementById('totalQuantity').textContent = quantity;
  document.getElementById('totalPrice').textContent = price.toLocaleString() + ' ₽';
  document.getElementById('finalPrice').textContent = price.toLocaleString() + ' ₽';
}

function clearCart() {
  localStorage.removeItem('cart');
  loadCart();
  if (typeof sharedUpdateCartCount === 'function') sharedUpdateCartCount();
}

function proceedToCheckout() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    alert('Корзина пуста. Добавьте товары перед оформлением заказа.');
    return;
  }
  window.location.href = 'order.html';
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();

  const clearBtn = document.getElementById('cartClearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Очистить корзину?')) clearCart();
    });
  }
});