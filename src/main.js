const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
const estimateForm = document.querySelector('#estimate-form');
const areaInput = document.querySelector('#area');
const repairType = document.querySelector('#repair-type');
const estimateOutput = document.querySelector('#estimate-output');
const areaError = document.querySelector('#area-error');

const rates = {
  cosmetic: { min: 9900, max: 12400 },
  capital: { min: 18900, max: 23200 },
  design: { min: 25900, max: 31800 },
};

function validArea() {
  const area = Number(areaInput.value);
  const valid = areaInput.value !== '' && Number.isFinite(area) && area >= 15 && area <= 300;
  areaInput.setAttribute('aria-invalid', String(!valid));
  areaError.textContent = valid ? '' : 'Укажите площадь от 15 до 300 м².';
  return valid;
}

function updateEstimate() {
  if (!validArea()) {
    estimateOutput.value = '—';
    return;
  }
  const area = Number(areaInput.value);
  const rate = rates[repairType.value];
  const propertyFactor = estimateForm.elements.property.value === 'old' ? 1.12 : 1;
  const min = Math.round((area * rate.min * propertyFactor) / 10000) * 10000;
  const max = Math.round((area * rate.max * propertyFactor) / 10000) * 10000;
  estimateOutput.value = `${money.format(min)} — ${money.format(max)} ₽`;
}

estimateForm.addEventListener('input', updateEstimate);
estimateForm.addEventListener('change', updateEstimate);
estimateForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validArea()) {
    areaInput.focus();
    return;
  }
  const type = repairType.options[repairType.selectedIndex].text;
  const property = estimateForm.elements.property.value === 'old' ? 'вторичка' : 'новостройка';
  document.querySelector('#comment').value = `${type}, ${areaInput.value} м², ${property}. Предварительный расчёт: ${estimateOutput.value}.`;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('#contacts').scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
  document.querySelector('#name').focus({ preventScroll: true });
});

areaInput.addEventListener('blur', validArea);
updateEstimate();

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    repairType.value = link.dataset.service;
    updateEstimate();
  });
});

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-nav');

function closeMenu({ restoreFocus = false } = {}) {
  navigation.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
  if (restoreFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) closeMenu({ restoreFocus: true });
});

const desktopQuery = window.matchMedia('(min-width: 761px)');
desktopQuery.addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});

const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const phoneInput = document.querySelector('#phone');
const consentInput = contactForm.elements.consent;
const formStatus = document.querySelector('#form-status');

function setFieldError(input, errorId, message) {
  input.setAttribute('aria-invalid', String(Boolean(message)));
  document.querySelector(`#${errorId}`).textContent = message;
  return !message;
}

function validateContact() {
  const nameValid = setFieldError(nameInput, 'name-error', nameInput.value.trim().length >= 2 ? '' : 'Укажите имя — хотя бы 2 буквы.');
  const digits = phoneInput.value.replace(/\D/g, '');
  const phoneValid = setFieldError(phoneInput, 'phone-error', digits.length >= 10 && digits.length <= 15 ? '' : 'Укажите телефон с кодом города или оператора.');
  const consentValid = !consentInput.required || consentInput.checked;
  document.querySelector('#consent-error').textContent = consentValid ? '' : 'Нужно согласие, чтобы менеджер мог ответить на заявку.';
  return { valid: nameValid && phoneValid && consentValid, firstInvalid: !nameValid ? nameInput : !phoneValid ? phoneInput : !consentValid ? consentInput : null };
}

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';
  const { valid, firstInvalid } = validateContact();
  if (!valid) {
    firstInvalid.focus();
    return;
  }
  const comment = document.querySelector('#comment').value.trim() || 'Комментарий не указан';
  const subject = encodeURIComponent(`Заявка с сайта — ${nameInput.value.trim()}`);
  const body = encodeURIComponent(`Имя: ${nameInput.value.trim()}\nТелефон: ${phoneInput.value.trim()}\n\nО квартире:\n${comment}`);
  formStatus.textContent = 'Заявка подготовлена. Отправьте письмо в открывшемся приложении.';
  window.location.href = `mailto:hello@sever-remont.ru?subject=${subject}&body=${body}`;
});

[nameInput, phoneInput].forEach((input) => {
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    document.querySelector(`#${input.id}-error`).textContent = '';
    formStatus.textContent = '';
  });
});

consentInput.addEventListener('change', () => {
  document.querySelector('#consent-error').textContent = '';
});
