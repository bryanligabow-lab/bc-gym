// ===== AUTH =====
const AUTH_USER = 'Bryan';
const AUTH_PASS = '2004';

function checkAuth() {
  if (sessionStorage.getItem('bcgym_auth') === '1') {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    initApp();
  }
}

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('username').value.trim();
  const p = document.getElementById('password').value;
  const err = document.getElementById('login-error');
  if (u === AUTH_USER && p === AUTH_PASS) {
    sessionStorage.setItem('bcgym_auth', '1');
    err.textContent = '';
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    initApp();
  } else {
    err.textContent = 'Usuario o contraseña incorrectos';
    setTimeout(() => err.textContent = '', 2500);
  }
});

document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'logout-btn') {
    sessionStorage.removeItem('bcgym_auth');
    location.reload();
  }
});

// ===== DATA =====
const WORKOUTS = {
  lun: {
    title: 'Lunes — Empuje (Pecho, Hombros, Tríceps)',
    meta: 'Duración 60-75 min · Descanso 60-180s',
    exercises: [
      { name: 'Press inclinado mancuernas (30°)', gym: 'Press inclinado con mancuernas, banco a 30°', home: 'Flexiones con pies elevados sobre silla', sets: '4', reps: '8-10', rest: '90s', muscle: 'Pecho superior', tip: 'Codos 45° del torso, bajar controlado 2s, subir explosivo.' },
      { name: 'Press militar mancuernas sentado', gym: 'Press militar sentado con mancuernas', home: 'Press militar con mochila pesada o garrafones', sets: '4', reps: '8-10', rest: '90s', muscle: 'Hombro frontal/lateral', tip: 'Espalda apoyada, no arquees lumbar. Mancuernas a la altura de orejas.' },
      { name: 'Press banca plano barra', gym: 'Press banca plano con barra', home: 'Flexiones diamante', sets: '3', reps: '10-12', rest: '90s', muscle: 'Pecho medio', tip: 'Escápulas retraídas, pies firmes en suelo.' },
      { name: 'Elevaciones laterales', gym: 'Elevaciones laterales con mancuernas', home: 'Elevaciones con botellas de agua de 1.5L', sets: '4', reps: '12-15', rest: '60s', muscle: 'Hombro lateral (CLAVE V)', tip: 'Codo ligeramente flexionado, sube hasta la altura del hombro, NO más.' },
      { name: 'Aperturas en polea/peck deck', gym: 'Aperturas en polea o peck deck', home: 'Flexiones declinadas (pies elevados)', sets: '3', reps: '12', rest: '60s', muscle: 'Pecho', tip: 'Contracción al final, codos fijos.' },
      { name: 'Extensión tríceps polea', gym: 'Extensión tríceps en polea con cuerda', home: 'Fondos entre 2 sillas', sets: '3', reps: '10-12', rest: '60s', muscle: 'Tríceps', tip: 'Codos pegados al torso, extensión completa.' },
    ]
  },
  mar: {
    title: 'Martes — Tirón (Espalda, Bíceps)',
    meta: 'Duración 60-75 min · Día CLAVE para forma en V',
    exercises: [
      { name: 'Dominadas (o asistidas)', gym: 'Dominadas en barra fija (asistidas con banda si falta fuerza)', home: 'Dominadas en barra de puerta o filas invertidas bajo mesa', sets: '4', reps: 'máx', rest: '120s', muscle: 'Dorsal (CLAVE V)', tip: 'Si no puedes hacer dominadas, usa banda elástica o haz negativas.' },
      { name: 'Remo con barra inclinado', gym: 'Remo con barra a 45° (Pendlay/inclinado)', home: 'Remo con mochila pesada inclinado', sets: '4', reps: '8-10', rest: '90s', muscle: 'Espalda media', tip: 'Espalda neutra, tira hacia el ombligo, no al pecho.' },
      { name: 'Jalón al pecho agarre ancho', gym: 'Jalón al pecho en polea, agarre ancho', home: 'Dominadas agarre ancho', sets: '3', reps: '10-12', rest: '90s', muscle: 'Forma V (latissimus)', tip: 'Lleva la barra al pecho, no a la nuca. Codos van hacia los costados.' },
      { name: 'Remo polea baja agarre cerrado', gym: 'Remo en polea baja con agarre cerrado', home: 'Remo unilateral con mochila o banda', sets: '3', reps: '10-12', rest: '90s', muscle: 'Espalda media', tip: 'Aprieta omóplatos al final.' },
      { name: 'Pájaros (rear delts)', gym: 'Pájaros con mancuernas inclinado', home: 'Pájaros con botellas de agua', sets: '4', reps: '15', rest: '60s', muscle: 'Hombro posterior (POSTURA)', tip: 'Peso ligero, técnica perfecta. Subir hacia los lados.' },
      { name: 'Curl bíceps barra Z', gym: 'Curl bíceps con barra Z', home: 'Curl con mochila o garrafón', sets: '3', reps: '10-12', rest: '60s', muscle: 'Bíceps', tip: 'Codos fijos, sin balanceo.' },
      { name: 'Face pulls cuerda', gym: 'Face pulls con cuerda en polea alta', home: 'Face pulls con banda elástica', sets: '3', reps: '15', rest: '45s', muscle: 'Postura/hombro posterior', tip: 'Tira hacia la frente, codos altos. Salud postural.' },
    ]
  },
  mie: {
    title: 'Miércoles — Cardio + Abdomen',
    meta: '40-50 min total · Recuperación activa',
    exercises: [
      { name: 'Cardio LISS', gym: 'Cinta inclinada 6% a 5-6 km/h', home: 'Caminata rápida fuera, escaleras, o trotar en sitio', sets: '1', reps: '30-40 min', rest: '-', muscle: 'Sistema cardiovascular', tip: 'Alternativa: 20 min HIIT (30s sprint / 60s caminar).' },
      { name: 'Plancha frontal', gym: '-', home: 'Plancha frontal', sets: '3', reps: '45s', rest: '15s', muscle: 'Core', tip: 'Cuerpo recto, no levantes la cadera.' },
      { name: 'Crunch bicicleta', gym: '-', home: 'Crunch bicicleta', sets: '3', reps: '45s', rest: '15s', muscle: 'Recto abdominal + oblicuos', tip: 'Codo al opuesto, movimiento controlado.' },
      { name: 'Elevación de piernas', gym: 'Elevaciones colgado de barra', home: 'Elevación de piernas tumbado en suelo', sets: '3', reps: '45s', rest: '15s', muscle: 'Abdomen inferior', tip: 'Controla la bajada, no rebotes.' },
      { name: 'Plancha lateral', gym: '-', home: 'Plancha lateral (cada lado)', sets: '3', reps: '30s c/lado', rest: '15s', muscle: 'Oblicuos', tip: 'Cuerpo en línea recta, cadera arriba.' },
      { name: 'Mountain climbers', gym: '-', home: 'Mountain climbers', sets: '3', reps: '45s', rest: '15s', muscle: 'Core + cardio', tip: 'Ritmo rápido pero controlado.' },
      { name: 'Hollow hold', gym: '-', home: 'Hollow hold (cuerpo en banana)', sets: '3', reps: '30-45s', rest: '15s', muscle: 'Core profundo', tip: 'Lumbar pegada al suelo siempre.' },
    ]
  },
  jue: {
    title: 'Jueves — Piernas (proporción)',
    meta: 'Duración 60-75 min · No descuides piernas',
    exercises: [
      { name: 'Sentadilla', gym: 'Sentadilla con barra', home: 'Sentadilla búlgara con mochila pesada', sets: '4', reps: '8-10', rest: '120s', muscle: 'Cuádriceps + glúteo', tip: 'Bajar hasta paralelo, rodillas siguen línea de los pies.' },
      { name: 'Peso muerto rumano', gym: 'Peso muerto rumano con barra', home: 'Peso muerto rumano con mancuernas o mochila', sets: '4', reps: '8-10', rest: '120s', muscle: 'Femoral + glúteo', tip: 'Cadera atrás, espalda neutra, rodillas semiflexionadas.' },
      { name: 'Prensa o zancadas', gym: 'Prensa de piernas', home: 'Zancadas caminando con peso', sets: '3', reps: '12', rest: '90s', muscle: 'Cuádriceps + glúteo', tip: 'Profundidad completa.' },
      { name: 'Curl femoral', gym: 'Curl femoral tumbado', home: 'Glute bridge con peso', sets: '3', reps: '12', rest: '60s', muscle: 'Femoral', tip: 'Contracción al final.' },
      { name: 'Elevación de gemelos', gym: 'Elevación de gemelos en máquina', home: 'Elevación de gemelos en escalón con peso', sets: '4', reps: '15-20', rest: '45s', muscle: 'Gemelos', tip: 'Rango completo de movimiento.' },
    ]
  },
  vie: {
    title: 'Viernes — Día V (Hombros + Espalda alta)',
    meta: 'EL día más importante para tu forma en V',
    exercises: [
      { name: 'Press Arnold', gym: 'Press Arnold con mancuernas', home: 'Press Arnold con mochila/garrafones', sets: '4', reps: '10', rest: '90s', muscle: 'Hombro completo', tip: 'Rotación completa de muñecas durante el movimiento.' },
      { name: 'Elevaciones laterales (lento)', gym: 'Elevaciones laterales tempo 3-1-2', home: 'Elevaciones con botellas tempo 3-1-2', sets: '5', reps: '12-15', rest: '60s', muscle: 'Hombro lateral (V)', tip: 'Tempo lento, peso ligero. La clave de la anchura.' },
      { name: 'Remo al mentón agarre ancho', gym: 'Remo al mentón con barra agarre ancho', home: 'Remo al mentón con mochila', sets: '3', reps: '12', rest: '60s', muscle: 'Hombro + trapecio', tip: 'No subas más allá del pecho.' },
      { name: 'Jalón agarre ancho', gym: 'Jalón al pecho agarre ancho', home: 'Dominadas agarre ancho', sets: '4', reps: '10', rest: '90s', muscle: 'Dorsal (V)', tip: 'Brazos abiertos, lleva al pecho.' },
      { name: 'Pájaros + Face pulls (superset)', gym: 'Pájaros mancuernas + face pulls cuerda', home: 'Pájaros + face pulls banda', sets: '4', reps: '15+15', rest: '60s', muscle: 'Hombro posterior', tip: 'Sin descanso entre los dos ejercicios.' },
      { name: 'Encogimientos', gym: 'Encogimientos con mancuernas o barra', home: 'Encogimientos con mochila pesada', sets: '3', reps: '15', rest: '45s', muscle: 'Trapecio', tip: 'Hombros arriba, contracción 1s.' },
    ]
  }
};

const SHOPPING = [
  '30 huevos', '1.5 kg pechuga de pollo', '4 latas de atún',
  '2 kg arroz', '1 kg avena', '1 kg lenteja',
  '2 kg plátano', 'Verduras variadas (brócoli, espinaca, tomate, lechuga)',
  '2 aguacates', '1 funda maní sin sal', '4 L leche',
  'Yogurt natural', 'Aceite de oliva', 'Pan integral',
  'Pescado fresco o congelado', 'Fréjol seco'
];

// ===== NAV =====
function initApp() {
  // mobile menu toggle
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const menuBtn = document.getElementById('menu-toggle');
  function closeMenu() { sidebar.classList.remove('open'); overlay.classList.remove('show'); }
  function openMenu() { sidebar.classList.add('open'); overlay.classList.add('show'); }
  menuBtn.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) closeMenu(); else openMenu();
  });
  overlay.addEventListener('click', closeMenu);

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.section).classList.add('active');
      if (btn.dataset.section === 'checklist') renderTodayWorkout();
      closeMenu();
      window.scrollTo(0, 0);
    });
  });

  // workout tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderWorkout(btn.dataset.day);
    });
  });

  renderWorkout('lun');
  renderShopping();
  renderTrackHistory();
  renderWater();
  renderTodayWorkout();
  updateStats();
  restoreChecks();

  // calc
  document.getElementById('calc-btn').addEventListener('click', calcCals);
  calcCals();

  // shopping reset
  document.getElementById('reset-shopping').addEventListener('click', () => {
    localStorage.removeItem('bcgym_shopping');
    renderShopping();
  });

  // track add
  document.getElementById('add-track').addEventListener('click', addTrack);
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('track-date').value = today;

  // daily check save
  document.getElementById('save-day').addEventListener('click', saveDay);

  // checkbox autosave
  document.querySelectorAll('.daily-check input, .checks input').forEach(cb => {
    cb.addEventListener('change', () => persistChecks());
  });
}

// ===== WORKOUT RENDER =====
function renderWorkout(dayKey) {
  const day = WORKOUTS[dayKey];
  const html = `
    <div class="workout-card">
      <h2>${day.title}</h2>
      <div class="meta">${day.meta}</div>
      ${day.exercises.map((ex, i) => `
        <div class="ex-row" data-i="${i}">
          <div class="ex-head">
            <div style="display:flex; gap:12px; align-items:center;">
              <span class="ex-num">${i+1}</span>
              <div>
                <div class="ex-title">${ex.name}</div>
                <div class="ex-meta">${ex.sets} x ${ex.reps} · descanso ${ex.rest} · ${ex.muscle}</div>
              </div>
            </div>
            <span style="color:var(--muted); font-size:18px;">▾</span>
          </div>
          <div class="ex-body">
            <div class="ex-grid">
              <div class="ex-stat"><b>Series</b><span>${ex.sets}</span></div>
              <div class="ex-stat"><b>Reps</b><span>${ex.reps}</span></div>
              <div class="ex-stat"><b>Descanso</b><span>${ex.rest}</span></div>
              <div class="ex-stat"><b>Músculo</b><span>${ex.muscle}</span></div>
            </div>
            <div style="font-size:13px; margin-bottom:8px;"><b>🏋️ Gym:</b> ${ex.gym}</div>
            <div class="ex-alt"><b>🏠 En casa:</b> ${ex.home}</div>
            <div style="font-size:13px; color:var(--muted); margin-top:8px;"><b>💡 Técnica:</b> ${ex.tip}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  document.getElementById('workout-display').innerHTML = html;
  document.querySelectorAll('.ex-row .ex-head').forEach(h => {
    h.addEventListener('click', () => h.parentElement.classList.toggle('open'));
  });
}

// ===== CALORIE CALCULATOR =====
function calcCals() {
  const w = parseFloat(document.getElementById('calc-weight').value);
  if (!w || w < 30) return;
  const maint = Math.round(w * 33);
  const deficit = maint - 350;
  const protein = Math.round(w * 2);
  const fats = Math.round(w * 0.9);
  const proteinKcal = protein * 4;
  const fatKcal = fats * 9;
  const carbKcal = deficit - proteinKcal - fatKcal;
  const carbs = Math.max(0, Math.round(carbKcal / 4));
  const r = document.getElementById('calc-result');
  r.innerHTML = `
    <div><b>Mantenimiento estimado:</b> ${maint} kcal</div>
    <div><b>🎯 Tu objetivo (recomposición):</b> <span style="color:var(--accent); font-weight:700;">${deficit} kcal/día</span></div>
    <div style="margin-top:8px;"><b>Macros diarios:</b></div>
    <div>🥩 Proteína: <b>${protein} g</b> (${proteinKcal} kcal)</div>
    <div>🍚 Carbohidratos: <b>${carbs} g</b> (${carbs*4} kcal)</div>
    <div>🥑 Grasas: <b>${fats} g</b> (${fatKcal} kcal)</div>
    <div>💧 Agua: <b>${Math.round(w * 0.045 * 10) / 10} L</b></div>
  `;
  r.classList.add('show');
  // also update current weight stat
  const stored = JSON.parse(localStorage.getItem('bcgym_track') || '[]');
  if (stored.length === 0) {
    document.getElementById('current-weight').textContent = w;
  }
}

// ===== SHOPPING =====
function renderShopping() {
  const checked = JSON.parse(localStorage.getItem('bcgym_shopping') || '[]');
  const html = SHOPPING.map((item, i) => `
    <label class="shop-item ${checked.includes(i) ? 'checked' : ''}" data-i="${i}">
      <input type="checkbox" ${checked.includes(i) ? 'checked' : ''} />
      <span>${item}</span>
    </label>
  `).join('');
  document.getElementById('shopping-list').innerHTML = html;
  document.querySelectorAll('.shop-item').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT') return;
      const cb = el.querySelector('input');
      cb.checked = !cb.checked;
      toggleShop(parseInt(el.dataset.i), cb.checked);
      el.classList.toggle('checked', cb.checked);
    });
    el.querySelector('input').addEventListener('change', (e) => {
      toggleShop(parseInt(el.dataset.i), e.target.checked);
      el.classList.toggle('checked', e.target.checked);
    });
  });
}
function toggleShop(i, checked) {
  let arr = JSON.parse(localStorage.getItem('bcgym_shopping') || '[]');
  if (checked) { if (!arr.includes(i)) arr.push(i); }
  else { arr = arr.filter(x => x !== i); }
  localStorage.setItem('bcgym_shopping', JSON.stringify(arr));
}

// ===== TRACK =====
function addTrack() {
  const date = document.getElementById('track-date').value;
  const weight = document.getElementById('track-weight').value;
  const waist = document.getElementById('track-waist').value;
  const chest = document.getElementById('track-chest').value;
  const arm = document.getElementById('track-arm').value;
  if (!date || !weight) { alert('Pon al menos fecha y peso'); return; }
  const arr = JSON.parse(localStorage.getItem('bcgym_track') || '[]');
  arr.unshift({ date, weight, waist, chest, arm, id: Date.now() });
  localStorage.setItem('bcgym_track', JSON.stringify(arr));
  ['track-weight','track-waist','track-chest','track-arm'].forEach(id => document.getElementById(id).value = '');
  renderTrackHistory();
  updateStats();
}
function renderTrackHistory() {
  const arr = JSON.parse(localStorage.getItem('bcgym_track') || '[]');
  const c = document.getElementById('track-history');
  if (arr.length === 0) { c.innerHTML = '<p class="muted">Aún no has registrado mediciones.</p>'; return; }
  c.innerHTML = arr.map(r => `
    <div class="track-row">
      <div class="field"><b>Fecha</b>${r.date}</div>
      <div class="field"><b>Peso</b>${r.weight} kg</div>
      ${r.waist ? `<div class="field"><b>Cintura</b>${r.waist} cm</div>` : ''}
      ${r.chest ? `<div class="field"><b>Pecho</b>${r.chest} cm</div>` : ''}
      ${r.arm ? `<div class="field"><b>Brazo</b>${r.arm} cm</div>` : ''}
      <button class="del-btn" data-id="${r.id}">×</button>
    </div>
  `).join('');
  document.querySelectorAll('.del-btn').forEach(b => {
    b.addEventListener('click', () => {
      const id = parseInt(b.dataset.id);
      const arr = JSON.parse(localStorage.getItem('bcgym_track') || '[]').filter(x => x.id !== id);
      localStorage.setItem('bcgym_track', JSON.stringify(arr));
      renderTrackHistory(); updateStats();
    });
  });
}
function updateStats() {
  const arr = JSON.parse(localStorage.getItem('bcgym_track') || '[]');
  if (arr.length > 0) document.getElementById('current-weight').textContent = arr[0].weight;
  const days = JSON.parse(localStorage.getItem('bcgym_days') || '[]');
  document.getElementById('workouts-done').textContent = days.length;
  document.getElementById('weeks-done').textContent = Math.floor(days.length / 4);
  document.getElementById('streak-num').textContent = calcStreak(days);
}
function calcStreak(days) {
  if (!days || days.length === 0) return 0;
  const sorted = [...new Set(days)].sort().reverse();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const d1 = new Date(sorted[i-1]);
    const d2 = new Date(sorted[i]);
    const diff = (d1 - d2) / 86400000;
    if (diff === 1) streak++; else break;
  }
  return streak;
}

// ===== DAILY =====
function saveDay() {
  const today = new Date().toISOString().split('T')[0];
  const days = JSON.parse(localStorage.getItem('bcgym_days') || '[]');
  if (!days.includes(today)) {
    days.push(today);
    localStorage.setItem('bcgym_days', JSON.stringify(days));
  }
  // clear checks
  document.querySelectorAll('.daily-check input, .checks input').forEach(cb => cb.checked = false);
  localStorage.removeItem('bcgym_checks_' + today);
  localStorage.removeItem('bcgym_water_' + today);
  renderWater();
  updateStats();
  alert('¡Día cerrado! 💪 Buen trabajo, Bryan.');
}

function persistChecks() {
  const today = new Date().toISOString().split('T')[0];
  const state = {};
  document.querySelectorAll('.daily-check input').forEach(cb => state['h_' + cb.dataset.habit] = cb.checked);
  document.querySelectorAll('.checks input').forEach(cb => state['m_' + cb.dataset.meal] = cb.checked);
  localStorage.setItem('bcgym_checks_' + today, JSON.stringify(state));
}
function restoreChecks() {
  const today = new Date().toISOString().split('T')[0];
  const state = JSON.parse(localStorage.getItem('bcgym_checks_' + today) || '{}');
  document.querySelectorAll('.daily-check input').forEach(cb => {
    if (state['h_' + cb.dataset.habit]) cb.checked = true;
  });
  document.querySelectorAll('.checks input').forEach(cb => {
    if (state['m_' + cb.dataset.meal]) cb.checked = true;
  });
}

// ===== WATER =====
function renderWater() {
  const today = new Date().toISOString().split('T')[0];
  const filled = parseInt(localStorage.getItem('bcgym_water_' + today) || '0');
  const cont = document.getElementById('water-tracker');
  let html = '';
  for (let i = 0; i < 14; i++) {
    html += `<div class="water-cup ${i < filled ? 'filled' : ''}" data-i="${i}"></div>`;
  }
  html += `<div style="align-self:center; margin-left:12px; color:var(--muted);">${filled * 250} ml / ${14*250} ml</div>`;
  cont.innerHTML = html;
  document.querySelectorAll('.water-cup').forEach(cup => {
    cup.addEventListener('click', () => {
      const i = parseInt(cup.dataset.i);
      const cur = parseInt(localStorage.getItem('bcgym_water_' + today) || '0');
      const newVal = i + 1 === cur ? i : i + 1;
      localStorage.setItem('bcgym_water_' + today, newVal);
      renderWater();
    });
  });
}

// ===== TODAY'S WORKOUT =====
function renderTodayWorkout() {
  const dow = new Date().getDay(); // 0=Dom, 1=Lun..
  const map = { 1: 'lun', 2: 'mar', 3: 'mie', 4: 'jue', 5: 'vie' };
  const key = map[dow];
  const cont = document.getElementById('today-workout');
  const title = document.getElementById('today-workout-title');
  if (!key) {
    title.textContent = 'Hoy es día de descanso o cardio ligero';
    cont.innerHTML = '<p class="muted">Aprovecha para caminar 30-40 min, dormir bien y prepararte para mañana.</p>';
    return;
  }
  const day = WORKOUTS[key];
  title.textContent = day.title;
  cont.innerHTML = day.exercises.map((ex, i) => `
    <label class="checks-row" style="display:flex; align-items:center; gap:10px; background:var(--panel-2); padding:10px; border-radius:8px; margin-bottom:6px; cursor:pointer;">
      <input type="checkbox" style="accent-color:var(--accent); width:18px; height:18px;" data-today-ex="${i}" />
      <div style="flex:1;">
        <div style="font-weight:600; font-size:14px;">${ex.name}</div>
        <div style="color:var(--muted); font-size:12px;">${ex.sets} x ${ex.reps} · ${ex.rest}</div>
      </div>
    </label>
  `).join('');
}

// ===== START =====
checkAuth();
