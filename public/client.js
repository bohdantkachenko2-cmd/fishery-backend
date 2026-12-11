const form = document.getElementById('catch-form');
const waterSelect = document.getElementById('water_body_id');
const tbody = document.getElementById('catches-body');
const searchInput = document.getElementById('search-input');
const clearBtn = document.getElementById('clear-btn');

async function loadWaterBodies() {
  const res = await fetch('/api/water-bodies');
  const list = await res.json();
  waterSelect.innerHTML = list
    .map((w) => `<option value="${w.id}">${w.name}</option>`)
    .join('');
}

function updateStats(rows) {
  document.getElementById('stat-count').textContent = rows.length;
  if (rows.length === 0) {
    document.getElementById('stat-avg').textContent = '0 кг';
    document.getElementById('stat-max').textContent = '0 кг';
    return;
  }
  const weights = rows.map((r) => Number(r.avg_weight_kg));
  const avg = (weights.reduce((a, b) => a + b, 0) / weights.length).toFixed(1);
  const max = Math.max(...weights).toFixed(1);
  document.getElementById('stat-avg').textContent = `${avg} кг`;
  document.getElementById('stat-max').textContent = `${max} кг`;
}

async function loadCatches(search = '') {
  const url = search ? `/api/catches?search=${encodeURIComponent(search)}` : '/api/catches';
  const res = await fetch(url);
  const rows = await res.json();

  updateStats(rows);

  if (rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">Записів у базі немає</td></tr>';
    return;
  }

  tbody.innerHTML = rows
    .map(
      (r) => `
      <tr>
        <td><strong>${r.species}</strong></td>
        <td>${r.water_body || '—'}</td>
        <td>${r.gear}</td>
        <td>${r.avg_weight_kg} кг</td>
        <td>${r.season || '—'}</td>
        <td>${r.caught_date || '—'}</td>
        <td><button class="btn-del" data-id="${r.id}">✕</button></td>
      </tr>`
    )
    .join('');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    species: document.getElementById('species').value,
    water_body_id: waterSelect.value,
    gear: document.getElementById('gear').value,
    avg_weight_kg: document.getElementById('avg_weight_kg').value,
    season: document.getElementById('season').value,
    caught_date: document.getElementById('caught_date').value,
  };

  await fetch('/api/catches', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  form.reset();
  await loadCatches(searchInput.value);
});

tbody.addEventListener('click', async (e) => {
  if (!e.target.classList.contains('btn-del')) return;
  const id = e.target.dataset.id;
  await fetch(`/api/catches/${id}`, { method: 'DELETE' });
  await loadCatches(searchInput.value);
});

clearBtn.addEventListener('click', async () => {
  await fetch('/api/catches', { method: 'DELETE' });
  await loadCatches();
});

searchInput.addEventListener('input', () => loadCatches(searchInput.value));

await loadWaterBodies();
await loadCatches();