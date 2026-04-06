function buildHeader() {
  return `
    <header class="site-header">
      <div class="site-header__nav-left">
        <div class="burger-menu">
          <button class="burger-menu__btn" id="burgerBtn" title="Меню" aria-label="Открыть меню">
            <i class="fas fa-bars"></i>
          </button>
          <nav class="burger-menu__dropdown" id="burgerDropdown">
            <a href="index.html" class="burger-menu__item"><i class="fas fa-home"></i> Главная</a>
            <a href="catalog.html" class="burger-menu__item"><i class="fas fa-th-large"></i> Каталог</a>
            <a href="about.html" class="burger-menu__item"><i class="fas fa-heart"></i> О нас</a>
            <a href="contacts.html" class="burger-menu__item"><i class="fas fa-phone"></i> Контакты</a>
          </nav>
        </div>
      </div>
      <a href="index.html" class="site-header__brand">Monn</a>
      <div class="site-header__nav-right">
        <a href="cart.html" class="site-header__icon-link" title="Корзина">
          <i class="fas fa-shopping-bag"></i>
          <span class="site-header__cart-count" id="shared-cart-count">0</span>
        </a>
        <a href="#" class="site-header__icon-link" title="Личный кабинет"
           onclick="sharedOpenModal(event)">
          <i class="fas fa-user"></i>
        </a>
      </div>
    </header>`;
}

function buildFooter() {
  return `
    <footer class="site-footer">
      <hr class="site-footer__hr">
      <div class="site-footer__body">
        <div class="site-footer__links">
          <a href="about.html">✿ о нас</a>
          <a href="contacts.html"><i class="fas fa-phone" style="font-size:13px;margin-right:5px;"></i>контакты</a>
        </div>
        <div class="site-footer__contacts">
          <span><i class="fas fa-phone" style="margin-right:5px;"></i>8 (999) 999-99-99</span>
          <span><i class="fas fa-envelope" style="margin-right:5px;"></i>monn@mail.com</span>
        </div>
      </div>
      <p class="site-footer__copy">Sight designed by: tiliviza</p>
      <p class="site-footer__copy">&copy; 2024&ndash;2025 Monn. Все права защищены</p>
    </footer>`;
}

function buildAuthModal() {
  return `
    <div id="sharedAuthModal" class="auth-modal">
      <div class="auth-modal__box">
        <button class="auth-modal__close" onclick="sharedCloseModal()">✕</button>
        <div id="sharedStep1">
          <h2 style="margin-top:0">Вход</h2>
          <p style="margin:0 0 10px;font-size:14px;color:#666">Введите номер телефона</p>
          <input type="tel" id="sharedPhone" class="auth-modal__input" placeholder="+7 (___) ___-__-__">
          <button class="auth-modal__btn" onclick="sharedSendCode()">Получить код</button>
          <p class="auth-modal__note">Если аккаунта нет — он будет создан автоматически</p>
        </div>
        <div id="sharedStep2" style="display:none">
          <h2 style="margin-top:0">Введите код</h2>
          <p id="sharedPhoneText" style="font-size:14px;color:#666"></p>
          <input type="text" id="sharedCode" class="auth-modal__input" maxlength="4"
                 placeholder="– – – –" style="text-align:center;font-size:22px;letter-spacing:8px">
          <button class="auth-modal__btn" onclick="sharedLogin()">Войти</button>
          <button class="auth-modal__btn auth-modal__btn--back" onclick="sharedBack()">Назад</button>
        </div>
      </div>
    </div>`;
}

function initBurger() {
  const btn = document.getElementById('burgerBtn');
  const dropdown = document.getElementById('burgerDropdown');
  if (!btn || !dropdown) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
    btn.classList.toggle('active');
  });

  document.addEventListener('click', () => {
    dropdown.classList.remove('open');
    btn.classList.remove('active');
  });

  dropdown.addEventListener('click', (e) => e.stopPropagation());
}

let _sharedPhone = '';

function sharedOpenModal(e) {
  if (e) e.preventDefault();
  if (localStorage.getItem('userPhone')) { window.location.href = 'cabinet.html'; return; }
  document.getElementById('sharedAuthModal').classList.add('open');
  const inp = document.getElementById('sharedPhone');
  const saved = localStorage.getItem('savedPhone');
  if (saved) inp.value = saved;
  inp.addEventListener('focus', function () { if (!this.value) this.value = '+7 '; });
  inp.addEventListener('input', function () {
    let n = this.value.replace(/\D/g, '').substring(0, 11);
    if (n.startsWith('7')) n = n.substring(1);
    let f = '+7 ';
    if (n.length > 0) f += '(' + n.substring(0, 3);
    if (n.length >= 3) f += ') ' + n.substring(3, 6);
    if (n.length >= 6) f += '-' + n.substring(6, 8);
    if (n.length >= 8) f += '-' + n.substring(8, 10);
    this.value = f;
    localStorage.setItem('savedPhone', f);
  });
}

function sharedCloseModal() { document.getElementById('sharedAuthModal').classList.remove('open'); }

function sharedSendCode() {
  _sharedPhone = document.getElementById('sharedPhone').value;
  if (!_sharedPhone || _sharedPhone.length < 5) { alert('Введите номер телефона'); return; }
  document.getElementById('sharedStep1').style.display = 'none';
  document.getElementById('sharedStep2').style.display = 'block';
  document.getElementById('sharedPhoneText').textContent = 'Код отправлен на ' + _sharedPhone;
}

function sharedBack() {
  document.getElementById('sharedStep2').style.display = 'none';
  document.getElementById('sharedStep1').style.display = 'block';
}

function sharedLogin() {
  const code = document.getElementById('sharedCode').value;
  if (code.length !== 4) { alert('Введите код из 4 цифр'); return; }
  localStorage.setItem('userPhone', _sharedPhone);
  sharedCloseModal();
  window.location.href = 'cabinet.html';
}

function sharedUpdateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const total = cart.reduce((s, i) => s + i.quantity, 0);
  const el = document.getElementById('shared-cart-count');
  if (el) el.textContent = total;
}

(function mount() {
  document.body.insertAdjacentHTML('afterbegin', buildHeader() + buildAuthModal());
  document.body.insertAdjacentHTML('beforeend', buildFooter());
  sharedUpdateCartCount();
  window.addEventListener('storage', sharedUpdateCartCount);
  initBurger();
})();
