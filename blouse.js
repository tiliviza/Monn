let selectedSize = null;
let selectedColor = 'Белый';
let qty = 1;

function selectSize(btn) {
  selectedSize = btn.dataset.size;
  document.querySelectorAll('.size-btn')
    .forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const cartBtn = document.getElementById('cartBtn');
  cartBtn.disabled = false;
  cartBtn.textContent = 'Добавить в корзину';
  cartBtn.classList.remove('cart-btn--in-cart');
  cartBtn.onclick = handleAddToCart;
}

function selectColor(swatch, color) {
  selectedColor = color;
  document.querySelectorAll('.color-swatch')
    .forEach(s => s.classList.remove('active'));
  swatch.classList.add('active');
  document.getElementById('colorLabel').textContent = color;
}

function setMainImage(img) {
  const mainImg = document.getElementById('mainImage');
  mainImg.src = img.src;
  document.querySelectorAll('.product-gallery__thumb').forEach(thumb => {
    thumb.classList.remove('active');
  });
  img.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (qty > 1) {
      qty--;
      document.getElementById('qtyDisplay').textContent = qty;
    }
  });

  document.getElementById('qtyPlus').addEventListener('click', () => {
    qty++;
    document.getElementById('qtyDisplay').textContent = qty;
  });

  document.querySelectorAll('.accordion-item').forEach(item => {
    item.querySelector('.accordion-title').addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });

  document.querySelectorAll('.product-card__button').forEach(btn => {
    btn.addEventListener('click', function () {
      quickAdd(this);
    });
  });

});

function handleAddToCart() {
  if (!selectedSize) {
    alert('Выберите размер');
    return;
  }

  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(
    i => i.name === 'Блузка' && i.size === selectedSize && i.color === selectedColor
  );

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({
      name: 'Блузка',
      color: selectedColor,
      size: selectedSize,
      price: 4000,
      image: 'images/blouse.jpg',
      quantity: qty
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  if (typeof sharedUpdateCartCount === 'function') sharedUpdateCartCount();

  const cartBtn = document.getElementById('cartBtn');
  cartBtn.textContent = 'Перейти в корзину →';
  cartBtn.classList.add('cart-btn--in-cart');
  cartBtn.onclick = () => { window.location.href = 'cart.html'; };
}

function quickAdd(btn) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const name = btn.dataset.name;
  const existing = cart.find(i => i.name === name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      name: name,
      color: btn.dataset.color,
      size: btn.dataset.size,
      price: Number(btn.dataset.price),
      image: btn.dataset.image,
      quantity: 1
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  if (typeof sharedUpdateCartCount === 'function') sharedUpdateCartCount();

  btn.textContent = 'В корзине ✓';
  btn.classList.add('product-card__button--in-cart');
  btn.disabled = true;
}
