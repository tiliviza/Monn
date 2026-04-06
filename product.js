const PRODUCTS = {
  "блузка": {
    name: "Блузка",
    price: 4000,
    oldPrice: null,
    inStock: true,
    images: ["images/blouse.jpg"],
    specs: { "Материал": "100% вискоза", "Тип": "Лёгкая блузка" },
    colors: [{ name: "Белый", hex: "#f5f5f5" }],
    sizes: ["XS", "S", "M", "L"],
    accordion: [
      {
        title: "Состав и уход",
        content: "<ul><li>Стирка при 30°C</li><li>Деликатный отжим</li><li>Не отбеливать</li></ul>"
      },
      {
        title: "Доставка и оплата",
        content: "<ul><li>Пункт выдачи</li><li>Курьером</li></ul><p><strong>Оплата:</strong> картой, QR-код</p>"
      }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(window.location.search).get('id');
  const p = PRODUCTS[id];

  if (!p) {
    document.querySelector('main').innerHTML =
      '<p style="text-align:center;padding:80px;font-size:18px">✿ В данный момент товар не доступен. Приносим свои извинения ✿ <br> <br><a href="catalog.html">Вернуться в каталог</a></p>';
    return;
  }

  document.title = p.name + ' — Monn';
  document.getElementById('bcName').textContent = p.name;
  document.getElementById('productName').textContent = p.name;
  document.getElementById('productPrice').textContent = p.price.toLocaleString() + ' руб.';

  const stockEl = document.getElementById('productStock');
  stockEl.textContent = p.inStock ? '✓ В наличии' : '✗ Нет в наличии';
  stockEl.className = 'product-info__stock product-info__stock--' + (p.inStock ? 'yes' : 'no');

  document.getElementById('productSpecs').innerHTML =
    Object.entries(p.specs).map(([k, v]) => `<strong>${k}:</strong> ${v}<br>`).join('');

  const mainImg = document.getElementById('mainImage');
  mainImg.src = p.images[0];
  mainImg.alt = p.name;

  let selectedSize = null;
  const cartBtn = document.getElementById('cartBtn');
  if (p.sizes.length) {
    document.getElementById('sizeBlock').style.display = 'block';
    const sizeGrid = document.getElementById('sizeGrid');
    p.sizes.forEach(sz => {
      const btn = document.createElement('button');
      btn.className = 'size-btn';
      btn.textContent = sz;
      btn.addEventListener('click', () => {
        selectedSize = sz;
        sizeGrid.querySelectorAll('.size-btn').forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
        cartBtn.disabled = false;
        cartBtn.textContent = 'Добавить в корзину';
        cartBtn.classList.remove('cart-btn--in-cart');
        cartBtn.onclick = handleAddToCart;
      });
      sizeGrid.appendChild(btn);
    });
  }

  let qty = 1;
  const qtyDisplay = document.getElementById('qtyDisplay');
  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (qty > 1) { qty--; qtyDisplay.textContent = qty; }
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    qty++; qtyDisplay.textContent = qty;
  });

  function handleAddToCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(i => i.name === p.name && i.size === selectedSize);
    if (existing) { existing.quantity += qty; }
    else {
      cart.push({
        name: p.name,
        color: 'Белый',
        size: selectedSize,
        price: p.price,
        image: p.images[0],
        quantity: qty
      });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof sharedUpdateCartCount === 'function') sharedUpdateCartCount();
    cartBtn.textContent = 'Перейти в корзину →';
    cartBtn.classList.add('cart-btn--in-cart');
    cartBtn.onclick = () => { window.location.href = 'cart.html'; };
  }

  const accordionEl = document.getElementById('accordion');
  p.accordion.forEach(item => {
    const div = document.createElement('div');
    div.className = 'accordion-item';
    div.innerHTML = `<div class="accordion-title">${item.title}</div><div class="accordion-content">${item.content}</div>`;
    div.querySelector('.accordion-title').addEventListener('click', () => div.classList.toggle('open'));
    accordionEl.appendChild(div);
  });
});
