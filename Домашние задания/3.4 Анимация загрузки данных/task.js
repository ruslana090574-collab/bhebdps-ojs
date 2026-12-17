const items = document.querySelector('#items');
const loader = document.querySelector('#loader');
const cacheKey = 'homework-12-currency-rates';

function renderRates(rates) {
  const rows = document.createDocumentFragment();

  Object.values(rates).forEach(({ CharCode, Value }) => {
    const row = document.createElement('div');
    row.className = 'item';
    const fields = { code: CharCode, value: Value, currency: 'руб.' };

    Object.entries(fields).forEach(([name, value]) => {
      const field = document.createElement('div');
      field.className = 'item__' + name;
      field.textContent = value;
      row.append(field);
    });
    rows.append(row);
  });

  items.replaceChildren(rows);
}

async function loadRates() {
  let hasCache = false;
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    if (cached && Object.keys(cached).length) {
      renderRates(cached);
      hasCache = true;
    }
  } catch {
    // Запрос работает и при недоступном хранилище.
  }

  try {
    const response = await fetch('https://students.netoservices.ru/nestjs-backend/slow-get-courses');
    if (!response.ok) {
      throw new Error('Не удалось получить курсы валют.');
    }
    const data = await response.json();
    const rates = data.response.Valute;
    renderRates(rates);

    try {
      localStorage.setItem(cacheKey, JSON.stringify(rates));
    } catch {
      // Полученные курсы уже показаны, даже если кэш записать нельзя.
    }
  } catch {
    const message = document.createElement('p');
    message.textContent = hasCache
      ? 'Не удалось обновить курсы. Показаны сохранённые значения.'
      : 'Не удалось загрузить курсы валют. Попробуйте обновить страницу.';
    items.append(message);
  } finally {
    loader.classList.remove('loader_active');
  }
}

loadRates();
