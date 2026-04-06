document.addEventListener('DOMContentLoaded', () => {

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const messageInput = document.getElementById('contactMessage');
  const agreeBox = document.getElementById('contactAgree');
  const submitBtn = document.getElementById('contactSubmit');
  const successMsg = document.getElementById('formSuccess');

  function showError(inputEl, errorId) {
    inputEl.classList.add('error');
    document.getElementById(errorId).classList.add('visible');
  }

  function clearError(inputEl, errorId) {
    inputEl.classList.remove('error');
    document.getElementById(errorId).classList.remove('visible');
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  nameInput.addEventListener('input', () => clearError(nameInput, 'nameError'));
  emailInput.addEventListener('input', () => clearError(emailInput, 'emailError'));
  messageInput.addEventListener('input', () => clearError(messageInput, 'messageError'));
  agreeBox.addEventListener('change', () => {
    document.getElementById('agreeError').classList.remove('visible');
  });

  const phoneInput = document.getElementById('contactPhone');
  phoneInput.addEventListener('focus', function () {
    if (!this.value) this.value = '+7 ';
  });
  phoneInput.addEventListener('input', function () {
    let n = this.value.replace(/\D/g, '').substring(0, 11);
    if (n.startsWith('7')) n = n.substring(1);
    let f = '+7 ';
    if (n.length > 0) f += '(' + n.substring(0, 3);
    if (n.length >= 3) f += ') ' + n.substring(3, 6);
    if (n.length >= 6) f += '-' + n.substring(6, 8);
    if (n.length >= 8) f += '-' + n.substring(8, 10);
    this.value = f;
  });

  submitBtn.addEventListener('click', () => {
    let valid = true;

    if (!nameInput.value.trim()) {
      showError(nameInput, 'nameError');
      valid = false;
    }

    if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, 'emailError');
      valid = false;
    }

    if (!messageInput.value.trim()) {
      showError(messageInput, 'messageError');
      valid = false;
    }

    if (!agreeBox.checked) {
      document.getElementById('agreeError').classList.add('visible');
      valid = false;
    }

    if (!valid) return;

    submitBtn.style.display = 'none';
    successMsg.style.display = 'block';

    nameInput.value = '';
    emailInput.value = '';
    phoneInput.value = '';
    messageInput.value = '';
    agreeBox.checked = false;
  });

});
