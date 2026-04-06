document.addEventListener('DOMContentLoaded', () => {

  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) { window.location.href = 'Корзина.html'; return; }

  const itemsEl = document.getElementById('checkoutItems');
  const totalEl = document.getElementById('chkTotal');
  const finalEl = document.getElementById('chkFinal');
  const delivEl = document.getElementById('chkDelivery');
  const discEl = document.getElementById('chkDiscount');

  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.quantity;
    const div = document.createElement('div');
    div.className = 'checkout-summary__item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <div class="checkout-summary__item-name">${item.name}</div>
        <div class="checkout-summary__item-meta">${item.color || ''} ${item.size ? '/ ' + item.size : ''} · ${item.quantity} шт.</div>
      </div>
      <div class="checkout-summary__item-price">${(item.price * item.quantity).toLocaleString()} ₽</div>`;
    itemsEl.appendChild(div);
  });

  let deliveryCost = 0;
  let discount = false;

  function recalc() {
    const delivMethod = document.querySelector('input[name="delivery"]:checked')?.value;
    const payMethod = document.querySelector('input[name="payment"]:checked')?.value;

    if (delivMethod === 'courier') deliveryCost = 300;
    else if (delivMethod === 'cdek') deliveryCost = 250;
    else deliveryCost = 0;

    discount = (payMethod === 'card' || payMethod === 'qr');

    const base = subtotal + deliveryCost;
    const final = discount ? Math.round(base * 0.95) : base;

    totalEl.textContent = subtotal.toLocaleString() + ' ₽';
    delivEl.textContent = deliveryCost > 0 ? deliveryCost.toLocaleString() + ' ₽' : 'Бесплатно';
    finalEl.textContent = final.toLocaleString() + ' ₽';
    discEl.style.display = discount ? 'block' : 'none';

    document.getElementById('addressBlock').style.display =
      (delivMethod === 'courier' || delivMethod === 'cdek') ? 'block' : 'none';
  }

  recalc();
  document.querySelectorAll('input[name="delivery"], input[name="payment"]')
    .forEach(r => r.addEventListener('change', recalc));

  const phoneInp = document.getElementById('chkPhone');
  phoneInp.addEventListener('focus', function () { if (!this.value) this.value = '+7 '; });
  phoneInp.addEventListener('input', function () {
    let n = this.value.replace(/\D/g, '').substring(0, 11);
    if (n.startsWith('7')) n = n.substring(1);
    let f = '+7 ';
    if (n.length > 0) f += '(' + n.substring(0, 3);
    if (n.length >= 3) f += ') ' + n.substring(3, 6);
    if (n.length >= 6) f += '-' + n.substring(6, 8);
    if (n.length >= 8) f += '-' + n.substring(8, 10);
    this.value = f;
  });

  document.getElementById('chkSubmit').addEventListener('click', () => {
    let ok = true;

    const name = document.getElementById('chkName');
    const nameErr = document.getElementById('chkNameErr');
    if (!name.value.trim()) { name.classList.add('error'); nameErr.classList.add('visible'); ok = false; }
    else { name.classList.remove('error'); nameErr.classList.remove('visible'); }

    const phone = document.getElementById('chkPhone');
    const phoneErr = document.getElementById('chkPhoneErr');
    if (!phone.value || phone.value.length < 16) { phone.classList.add('error'); phoneErr.classList.add('visible'); ok = false; }
    else { phone.classList.remove('error'); phoneErr.classList.remove('visible'); }

    if (!ok) return;

    const orderNum = 'MN-' + Date.now().toString().slice(-6);
    document.getElementById('chkOrderNum').textContent = 'Номер заказа: ' + orderNum;

    localStorage.removeItem('cart');

    document.getElementById('chkSuccessModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  });

});
