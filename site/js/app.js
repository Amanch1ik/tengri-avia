/* ============================================
   Tengri Avia — Общий клиентский скрипт
   ============================================ */

/* ---------- Каталог направлений ---------- */
const DESTINATIONS = [
  { code: 'FRU', city: 'Бишкек',     country: 'Кыргызстан',       intl: false },
  { code: 'OSS', city: 'Ош',         country: 'Кыргызстан',       intl: false },
  { code: 'IKU', city: 'Иссык-Куль', country: 'Кыргызстан',       intl: false },
  { code: 'IST', city: 'Стамбул',    country: 'Турция',           intl: true  },
  { code: 'DXB', city: 'Дубай',      country: 'ОАЭ',              intl: true  },
  { code: 'PEK', city: 'Пекин',      country: 'Китай',            intl: true  },
  { code: 'ICN', city: 'Сеул',       country: 'Южная Корея',      intl: true  },
  { code: 'LHR', city: 'Лондон',     country: 'Великобритания',   intl: true  },
  { code: 'BKK', city: 'Бангкок',    country: 'Таиланд',          intl: true  },
  { code: 'NRT', city: 'Токио',      country: 'Япония',           intl: true  },
  { code: 'CDG', city: 'Париж',      country: 'Франция',          intl: true  },
  { code: 'DEL', city: 'Дели',       country: 'Индия',            intl: true  },
];

/* ---------- Каталог рейсов (демо-данные) ---------- */
const FLIGHTS = [
  { id: 'TA-101', from: 'FRU', to: 'OSS', depart: '06:40', arrive: '07:30', duration: '50м',  aircraft: 'Embraer 190', price: 4200,  cls: 'Эконом',    direct: true },
  { id: 'TA-105', from: 'FRU', to: 'OSS', depart: '14:20', arrive: '15:15', duration: '55м',  aircraft: 'Embraer 190', price: 4500,  cls: 'Эконом',    direct: true },
  { id: 'TA-108', from: 'FRU', to: 'OSS', depart: '20:10', arrive: '21:05', duration: '55м',  aircraft: 'Boeing 737',  price: 5100,  cls: 'Бизнес',    direct: true },
  { id: 'TA-201', from: 'FRU', to: 'IKU', depart: '09:00', arrive: '09:45', duration: '45м',  aircraft: 'Embraer 190', price: 3800,  cls: 'Эконом',    direct: true },
  { id: 'TA-601', from: 'FRU', to: 'IST', depart: '04:30', arrive: '07:15', duration: '5ч 45м', aircraft: 'Boeing 737',  price: 28700, cls: 'Эконом',    direct: true },
  { id: 'TA-605', from: 'FRU', to: 'IST', depart: '21:20', arrive: '00:05', duration: '5ч 45м', aircraft: 'Boeing 737',  price: 36000, cls: 'Бизнес',    direct: true },
  { id: 'TA-710', from: 'FRU', to: 'DXB', depart: '02:15', arrive: '05:00', duration: '4ч 45м', aircraft: 'Airbus A320', price: 31200, cls: 'Эконом',    direct: true },
  { id: 'TA-810', from: 'FRU', to: 'PEK', depart: '01:40', arrive: '08:10', duration: '4ч 30м', aircraft: 'Boeing 737',  price: 26500, cls: 'Эконом',    direct: true },
  { id: 'TA-820', from: 'FRU', to: 'ICN', depart: '23:55', arrive: '11:30', duration: '6ч 35м', aircraft: 'Boeing 737',  price: 35400, cls: 'Эконом',    direct: true },
  { id: 'TA-822', from: 'FRU', to: 'ICN', depart: '10:30', arrive: '22:05', duration: '6ч 35м', aircraft: 'Airbus A320', price: 41200, cls: 'Бизнес',    direct: true },
  { id: 'TA-830', from: 'FRU', to: 'BKK', depart: '00:40', arrive: '07:10', duration: '5ч 30м', aircraft: 'Airbus A320', price: 38900, cls: 'Эконом',    direct: true },
  { id: 'TA-840', from: 'FRU', to: 'NRT', depart: '22:10', arrive: '11:25', duration: '8ч 15м', aircraft: 'Boeing 737',  price: 47600, cls: 'Эконом',    direct: false },
  { id: 'TA-901', from: 'FRU', to: 'DEL', depart: '03:50', arrive: '07:20', duration: '3ч 30м', aircraft: 'Airbus A320', price: 24800, cls: 'Эконом',    direct: true },
  { id: 'TA-910', from: 'FRU', to: 'LHR', depart: '05:30', arrive: '10:15', duration: '7ч 45м', aircraft: 'Boeing 737',  price: 52400, cls: 'Эконом',    direct: false },
  { id: 'TA-920', from: 'FRU', to: 'CDG', depart: '06:10', arrive: '10:35', duration: '7ч 25м', aircraft: 'Airbus A320', price: 49800, cls: 'Эконом',    direct: false },
];

/* ---------- Утилиты ---------- */
function getCity(code) {
  const d = DESTINATIONS.find(x => x.code === code);
  return d ? d.city : code;
}
function formatPrice(n) {
  return new Intl.NumberFormat('ru-RU').format(n) + ' сом';
}
function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
function saveToStorage(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}
function readFromStorage(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}

/* ---------- Toast уведомления ---------- */
function showToast(title, message, type = 'success', duration = 3500) {
  const old = document.querySelector('.tengri-toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.className = `tengri-toast ${type}`;
  const iconClass =
    type === 'success' ? 'bi bi-check-circle-fill text-success' :
    type === 'error'   ? 'bi bi-exclamation-triangle-fill text-danger' :
                         'bi bi-info-circle-fill text-primary';
  toast.innerHTML = `
    <div class="toast-icon"><i class="${iconClass}"></i></div>
    <div class="toast-text">
      <strong>${title}</strong>
      <span>${message}</span>
    </div>
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

/* ---------- Анимация летящего самолёта ---------- */
function launchFlyingPlane() {
  const existing = document.querySelector('.flying-plane');
  if (existing) existing.remove();

  const plane = document.createElement('div');
  plane.className = 'flying-plane';
  plane.innerHTML = '<i class="bi bi-airplane-fill"></i>';
  document.body.appendChild(plane);

  requestAnimationFrame(() => plane.classList.add('fly'));
  setTimeout(() => plane.remove(), 2000);
}

/* ---------- Поиск рейсов: общая функция ---------- */
function performSearch(fromCode, toCode, date) {
  if (!fromCode || !toCode) {
    showToast('Выберите города', 'Укажите пункт отправления и назначения', 'error');
    return;
  }
  if (fromCode === toCode) {
    showToast('Ошибка', 'Города отправления и назначения совпадают', 'error');
    return;
  }
  saveToStorage('last_search', { from: fromCode, to: toCode, date });
  launchFlyingPlane();
  setTimeout(() => {
    window.location.href = `flights.html?from=${fromCode}&to=${toCode}&date=${encodeURIComponent(date || '')}`;
  }, 900);
}

/* ---------- Заполнение выпадающих списков городов ---------- */
function populateCitySelects() {
  document.querySelectorAll('select[data-cities]').forEach(sel => {
    const placeholder = sel.dataset.placeholder || 'Выберите город';
    const preselect = sel.dataset.preselect || '';
    sel.innerHTML = `<option value="">${placeholder}</option>` +
      DESTINATIONS.map(d => `<option value="${d.code}">${d.city} (${d.code})</option>`).join('');
    if (preselect) sel.value = preselect;
  });
}

/* ---------- Обмен городами местами ---------- */
function bindSwap() {
  document.querySelectorAll('[data-swap]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.swap;
      const fromEl = document.querySelector(`[data-from="${target}"]`);
      const toEl = document.querySelector(`[data-to="${target}"]`);
      if (fromEl && toEl) {
        const tmp = fromEl.value;
        fromEl.value = toEl.value;
        toEl.value = tmp;
      }
    });
  });
}

/* ---------- Привязка форм поиска ---------- */
function bindSearchForms() {
  document.querySelectorAll('form[data-search-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const target = form.dataset.searchForm;
      const fromEl = document.querySelector(`[data-from="${target}"]`);
      const toEl = document.querySelector(`[data-to="${target}"]`);
      const dateEl = document.querySelector(`[data-date="${target}"]`);
      performSearch(fromEl?.value, toEl?.value, dateEl?.value);
    });
  });
}

/* ---------- Установка минимальной даты для date-input ---------- */
function setMinDateForDateInputs() {
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(inp => {
    if (!inp.min) inp.min = today;
    if (!inp.value && inp.dataset.default !== 'empty') inp.value = today;
  });
}

/* ---------- Sticky-навбар с тенью при скролле ---------- */
function bindNavbarScroll() {
  const nav = document.querySelector('.navbar-tengri');
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Reveal-анимации при появлении в viewport ---------- */
function bindReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach(el => el.classList.add('show'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ---------- Animated counter ---------- */
function animateCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length || !('IntersectionObserver' in window)) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.counter, 10);
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.floor(eased * target).toLocaleString('ru-RU');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(el => io.observe(el));
}

/* ---------- Подсветка активной ссылки в навигации ---------- */
function highlightActiveNav() {
  const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.navbar-tengri .nav-link').forEach(link => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ---------- Валидация форм входа/регистрации ---------- */
function bindAuthForms() {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = loginForm.querySelector('[name="email"]').value.trim();
      const pwd = loginForm.querySelector('[name="password"]').value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Неверный email', 'Проверьте формат адреса', 'error');
        return;
      }
      if (pwd.length < 6) {
        showToast('Короткий пароль', 'Минимум 6 символов', 'error');
        return;
      }
      const user = { email, name: email.split('@')[0], miles: 12450, status: 'Silver' };
      saveToStorage('tengri_user', user);
      showToast('Добро пожаловать!', 'Перенаправляем в кабинет…', 'success');
      launchFlyingPlane();
      setTimeout(() => window.location.href = 'cabinet.html', 1100);
    });
  }

  const regForm = document.getElementById('registerForm');
  if (regForm) {
    regForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(regForm);
      const fname = fd.get('firstname').trim();
      const lname = fd.get('lastname').trim();
      const email = fd.get('email').trim();
      const phone = fd.get('phone').trim();
      const pwd = fd.get('password');
      const pwd2 = fd.get('password2');
      const agree = regForm.querySelector('[name="agree"]').checked;

      if (!fname || !lname) { showToast('Заполните ФИО', 'Имя и фамилия обязательны', 'error'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Неверный email', 'Проверьте формат', 'error'); return; }
      if (!/^\+?996\d{9}$/.test(phone.replace(/[\s\-()]/g,''))) { showToast('Телефон', 'Формат: +996 XXX XXX XXX', 'error'); return; }
      if (pwd.length < 6) { showToast('Слабый пароль', 'Минимум 6 символов', 'error'); return; }
      if (pwd !== pwd2) { showToast('Пароли не совпадают', 'Введите одинаковые пароли', 'error'); return; }
      if (!agree) { showToast('Согласие', 'Подтвердите согласие с условиями', 'error'); return; }

      const user = { email, name: `${fname} ${lname}`, phone, miles: 1000, status: 'Bronze' };
      saveToStorage('tengri_user', user);
      showToast('Регистрация успешна!', 'Начислено 1000 приветственных миль', 'success');
      launchFlyingPlane();
      setTimeout(() => window.location.href = 'cabinet.html', 1300);
    });
  }

  document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const inp = document.getElementById(targetId);
      if (!inp) return;
      const isPwd = inp.type === 'password';
      inp.type = isPwd ? 'text' : 'password';
      btn.innerHTML = isPwd ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
    });
  });
}

/* ---------- Инициализация на всех страницах ---------- */
document.addEventListener('DOMContentLoaded', () => {
  populateCitySelects();
  bindSwap();
  bindSearchForms();
  setMinDateForDateInputs();
  bindNavbarScroll();
  bindReveal();
  animateCounters();
  highlightActiveNav();
  bindAuthForms();

  document.querySelectorAll('[data-fly-plane]').forEach(el => {
    el.addEventListener('click', () => launchFlyingPlane());
  });
});
