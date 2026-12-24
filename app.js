(() => {
  'use strict';

  /* ---------- i18n ---------- */
  const STR = {
    ru: {
      tagline: 'Планировщик выпечки хлеба',
      'tab.plan': 'План',
      'tab.calc': 'Рецепт',
      'tab.starter': 'Закваска',
      'tab.log': 'Журнал',
      'plan.title': 'Когда хотите достать хлеб?',
      'plan.ready': 'Готово к',
      'plan.method': 'Метод',
      'plan.methodCold': 'Холодная расстойка (на ночь)',
      'plan.methodWarm': 'Тёплое брожение (в один день)',
      'plan.roomT': 'Температура в комнате, °C',
      'plan.coldT': 'Холодильник, °C',
      'plan.starterPct': 'Закваска, % от муки',
      'plan.coldHours': 'Холодная расстойка, ч',
      'plan.build': 'Составить план',
      'plan.note': 'Время ориентировочное: смотрите на тесто, а не только на часы. План пересчитывается сам при изменении полей.',
      'plan.invalid': 'Укажите дату и время готовности.',
      'plan.startIn': 'Старт через {d}: {when}',
      'plan.running': 'План идёт: старт был {when}',
      'plan.finished': 'Время готовности прошло — выберите новое.',
      'plan.inBadge': 'через {d}',
      'plan.now': 'сейчас',
      'steps.feed': 'Покормить закваску',
      'steps.feedDesc': 'Пропорция 1:5:5 при комнатной температуре — к замесу закваска должна быть на пике.',
      'steps.mix': 'Замес',
      'steps.mixDesc': 'Смешать муку и воду, через 30 минут добавить закваску и соль.',
      'steps.bulk': 'Брожение',
      'steps.bulkDesc': '≈ {h} ч при {t} °C. 2–3 складывания в первые 2 часа.',
      'steps.shape': 'Формовка',
      'steps.shapeDesc': 'Сформовать и уложить в корзину швом вниз.',
      'steps.cold': 'Холодная расстойка',
      'steps.coldDesc': '≈ {h} ч при {t} °C в холодильнике.',
      'steps.warm': 'Расстойка',
      'steps.warmDesc': '≈ {h} ч при {t} °C до увеличения в 1,5–2 раза.',
      'steps.preheat': 'Разогреть духовку',
      'steps.preheatDesc': '250 °C, чугунная посуда или камень внутри.',
      'steps.bake': 'В духовку',
      'steps.bakeDesc': '20 минут под крышкой, затем 25 минут без крышки.',
      'steps.ready': 'Готово!',
      'steps.readyDesc': 'Дать остыть 1–2 часа перед нарезкой.',
      'calc.title': 'Рецепт по пекарским процентам',
      'calc.loaves': 'Буханок',
      'calc.flourPerLoaf': 'Мука на буханку, г',
      'calc.hyd': 'Гидратация, %',
      'calc.salt': 'Соль, %',
      'calc.starter': 'Закваска, %',
      'calc.starterHyd': 'Гидратация закваски, %',
      'calc.flourTotal': 'Мука всего',
      'calc.starterRow': 'Закваска',
      'calc.starterNote': 'в закваске: {f} муки и {w} воды',
      'calc.waterAdd': 'Вода (долить)',
      'calc.saltRow': 'Соль',
      'calc.dough': 'Выход теста',
      'calc.perLoaf': 'Вес буханки',
      'calc.notes': 'Проценты считаются от всей муки, включая муку в закваске.',
      'calc.save': 'Сохранить в журнал',
      'calc.saved': 'Сохранено в журнал.',
      'calc.logName': 'Хлеб {hyd}% × {n}',
      'starter.title': 'Закваска',
      'starter.ratio': 'Пропорция',
      'starter.temp': 'Температура, °C',
      'starter.fed': 'Покормил(а) сейчас',
      'starter.lastFed': 'Последнее кормление',
      'starter.peakAt': 'Пик примерно в',
      'starter.untilPeak': 'До пика: {d}',
      'starter.overdue': 'Пик прошёл {d} назад — пора кормить.',
      'starter.never': 'Отметьте кормление — и здесь появится таймер до пика.',
      'starter.calcTitle': 'Сколько закваски заложить',
      'starter.need': 'Нужно закваски, г',
      'starter.take': 'Возьмите {s} г закваски, добавьте {f} г муки и {w} г воды.',
      'starter.gives': 'Получится {n} г примерно через {d}.',
      'starter.history': 'История кормлений',
      'starter.empty': 'Пока нет записей.',
      'log.title': 'Журнал выпечек',
      'log.name': 'Название',
      'log.namePh': 'Например, пшеничный 75%',
      'log.date': 'Дата',
      'log.hyd': 'Гидратация, %',
      'log.rating': 'Оценка',
      'log.notes': 'Заметки',
      'log.notesPh': 'Что получилось, что изменить',
      'log.save': 'Добавить',
      'log.empty': 'Пока пусто. Записывайте выпечки — через месяц увидите свои закономерности.',
      'log.defaultName': 'Хлеб',
      'log.delete': 'Удалить',
      'install': 'Установить приложение',
      'installIos': 'На iPhone: «Поделиться» → «На экран „Домой“».',
      'footer': 'Бесплатно, без рекламы и регистрации. Данные хранятся только на этом устройстве.'
    },
    en: {
      tagline: 'Sourdough bake planner',
      'tab.plan': 'Plan',
      'tab.calc': 'Recipe',
      'tab.starter': 'Starter',
      'tab.log': 'Log',
      'plan.title': 'When do you want the bread ready?',
      'plan.ready': 'Ready at',
      'plan.method': 'Method',
      'plan.methodCold': 'Cold retard (overnight)',
      'plan.methodWarm': 'Warm proof (same day)',
      'plan.roomT': 'Room temperature, °C',
      'plan.coldT': 'Fridge, °C',
      'plan.starterPct': 'Starter, % of flour',
      'plan.coldHours': 'Cold retard, h',
      'plan.build': 'Build the plan',
      'plan.note': 'Timings are estimates: watch the dough, not only the clock. The plan recalculates as you change the fields.',
      'plan.invalid': 'Pick a date and time.',
      'plan.startIn': 'Starts in {d}: {when}',
      'plan.running': 'Plan running: started {when}',
      'plan.finished': 'Ready time has passed — pick a new one.',
      'plan.inBadge': 'in {d}',
      'plan.now': 'now',
      'steps.feed': 'Feed the starter',
      'steps.feedDesc': '1:5:5 at room temperature — it should be at its peak by mixing time.',
      'steps.mix': 'Mix',
      'steps.mixDesc': 'Mix flour and water; after 30 minutes add the starter and salt.',
      'steps.bulk': 'Bulk fermentation',
      'steps.bulkDesc': '≈ {h} h at {t} °C. 2–3 folds in the first 2 hours.',
      'steps.shape': 'Shape',
      'steps.shapeDesc': 'Shape and place seam-side down in a banneton.',
      'steps.cold': 'Cold retard',
      'steps.coldDesc': '≈ {h} h at {t} °C in the fridge.',
      'steps.warm': 'Final proof',
      'steps.warmDesc': '≈ {h} h at {t} °C, until 1.5–2× larger.',
      'steps.preheat': 'Preheat the oven',
      'steps.preheatDesc': '250 °C, Dutch oven or baking stone inside.',
      'steps.bake': 'Into the oven',
      'steps.bakeDesc': '20 min covered, then 25 min uncovered.',
      'steps.ready': 'Ready!',
      'steps.readyDesc': 'Cool for 1–2 hours before slicing.',
      'calc.title': 'Recipe by baker’s percentages',
      'calc.loaves': 'Loaves',
      'calc.flourPerLoaf': 'Flour per loaf, g',
      'calc.hyd': 'Hydration, %',
      'calc.salt': 'Salt, %',
      'calc.starter': 'Starter, %',
      'calc.starterHyd': 'Starter hydration, %',
      'calc.flourTotal': 'Total flour',
      'calc.starterRow': 'Starter',
      'calc.starterNote': 'in the starter: {f} flour and {w} water',
      'calc.waterAdd': 'Water (to add)',
      'calc.saltRow': 'Salt',
      'calc.dough': 'Dough weight',
      'calc.perLoaf': 'Loaf weight',
      'calc.notes': 'Percentages are based on total flour, including the flour in the starter.',
      'calc.save': 'Save to the log',
      'calc.saved': 'Saved to the log.',
      'calc.logName': 'Loaf {hyd}% × {n}',
      'starter.title': 'Starter',
      'starter.ratio': 'Ratio',
      'starter.temp': 'Temperature, °C',
      'starter.fed': 'Fed it now',
      'starter.lastFed': 'Last fed',
      'starter.peakAt': 'Peak around',
      'starter.untilPeak': '{d} to peak',
      'starter.overdue': 'Peak passed {d} ago — time to feed.',
      'starter.never': 'Mark a feeding and a timer to the peak appears here.',
      'starter.calcTitle': 'How much starter to build',
      'starter.need': 'Starter needed, g',
      'starter.take': 'Take {s} g of starter, add {f} g flour and {w} g water.',
      'starter.gives': 'Makes {n} g in about {d}.',
      'starter.history': 'Feeding history',
      'starter.empty': 'No entries yet.',
      'log.title': 'Bake log',
      'log.name': 'Name',
      'log.namePh': 'e.g. country loaf 75%',
      'log.date': 'Date',
      'log.hyd': 'Hydration, %',
      'log.rating': 'Rating',
      'log.notes': 'Notes',
      'log.notesPh': 'What worked, what to change',
      'log.save': 'Add',
      'log.empty': 'Nothing yet. Log your bakes and in a month you will see your own patterns.',
      'log.defaultName': 'Loaf',
      'log.delete': 'Delete',
      'install': 'Install the app',
      'installIos': 'On iPhone: Share → Add to Home Screen.',
      'footer': 'Free, no ads, no sign-up. Your data stays on this device.'
    }
  };

  let lang = localStorage.getItem('bc.lang') || (((navigator.language || 'en').toLowerCase().startsWith('ru')) ? 'ru' : 'en');
  const t = (k) => (STR[lang] && STR[lang][k] != null) ? STR[lang][k] : (STR.en[k] != null ? STR.en[k] : k);
  const locale = () => (lang === 'ru' ? 'ru-RU' : 'en-GB');

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const num = (sel, d) => { const v = parseFloat($(sel).value); return isFinite(v) ? v : d; };
  const fill = (s, p) => s.replace(/\{(\w+)\}/g, (m, k) => (p && p[k] != null ? p[k] : m));

  /* ---------- time ---------- */
  const MIN = 60000, HOUR = 3600000;
  const pad = n => String(n).padStart(2, '0');
  const toInput = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const fmtTime = d => new Intl.DateTimeFormat(locale(), { hour: '2-digit', minute: '2-digit' }).format(d);
  const fmtDay = d => new Intl.DateTimeFormat(locale(), { weekday: 'short', day: 'numeric', month: 'short' }).format(d);
  const fmtDate = d => new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  const fmtNum = (n, digits = 0) => new Intl.NumberFormat(locale(), { maximumFractionDigits: digits }).format(n);
  const fmtG = (n) => `${fmtNum(Math.round(n))} ${lang === 'ru' ? 'г' : 'g'}`;
  function fmtDur(ms) {
    const mins = Math.max(0, Math.round(Math.abs(ms) / MIN));
    const d = Math.floor(mins / 1440), h = Math.floor((mins % 1440) / 60), m = mins % 60;
    const parts = [];
    if (d) parts.push(lang === 'ru' ? `${d} д` : `${d} d`);
    if (h) parts.push(lang === 'ru' ? `${h} ч` : `${h} h`);
    if (!d && m) parts.push(lang === 'ru' ? `${m} мин` : `${m} min`);
    return parts.length ? parts.join(' ') : (lang === 'ru' ? '0 мин' : '0 min');
  }

  /* ---------- planner ---------- */
  function planInputs() {
    const v = $('#readyAt').value;
    return {
      readyAt: v ? new Date(v) : null,
      method: $('#method').value,
      roomT: clamp(num('#roomT', 22), 10, 35),
      coldT: clamp(num('#coldT', 5), 0, 10),
      starterPct: clamp(num('#starterPct', 20), 5, 50),
      coldHours: clamp(num('#coldHours', 14), 4, 24)
    };
  }

  function buildPlan(inp) {
    const ready = inp.readyAt;
    if (!ready || isNaN(ready.getTime())) return null;
    const bakeMin = 45, preheatMin = 45, feedLeadMin = 5 * 60;
    const bakeStart = new Date(ready.getTime() - bakeMin * MIN);
    const preheatAt = new Date(bakeStart.getTime() - preheatMin * MIN);
    const cold = inp.method === 'cold';
    const proofHours = cold ? inp.coldHours : clamp(1.5 * Math.pow(2, (22 - inp.roomT) / 10), 0.75, 4);
    const proofStart = new Date(bakeStart.getTime() - proofHours * HOUR);
    const bulkHours = clamp(4 * (20 / inp.starterPct) * Math.pow(2, (24 - inp.roomT) / 10), 1.5, 16);
    const mixAt = new Date(proofStart.getTime() - bulkHours * HOUR);
    const feedAt = new Date(mixAt.getTime() - feedLeadMin * MIN);
    const steps = [
      { at: feedAt, key: 'feed' },
      { at: mixAt, key: 'mix' },
      { at: mixAt, end: proofStart, key: 'bulk', params: { h: bulkHours, t: inp.roomT } },
      { at: proofStart, key: 'shape' },
      cold ? { at: proofStart, end: bakeStart, key: 'cold', params: { h: proofHours, t: inp.coldT } }
           : { at: proofStart, end: bakeStart, key: 'warm', params: { h: proofHours, t: inp.roomT } },
      { at: preheatAt, key: 'preheat' },
      { at: bakeStart, key: 'bake' },
      { at: ready, key: 'ready' }
    ];
    return { steps, start: feedAt, ready };
  }

  function renderPlan() {
    const plan = buildPlan(planInputs());
    const ol = $('#timeline');
    const sum = $('#planSummary');
    ol.innerHTML = '';
    sum.textContent = '';
    $('#coldHoursField').style.display = $('#method').value === 'cold' ? '' : 'none';
    if (!plan) { sum.textContent = t('plan.invalid'); return; }

    const now = Date.now();
    if (plan.start.getTime() > now) {
      sum.textContent = fill(t('plan.startIn'), { d: fmtDur(plan.start.getTime() - now), when: `${fmtDay(plan.start)}, ${fmtTime(plan.start)}` });
    } else if (plan.ready.getTime() > now) {
      sum.textContent = fill(t('plan.running'), { when: `${fmtDay(plan.start)}, ${fmtTime(plan.start)}` });
    } else {
      sum.textContent = t('plan.finished');
    }

    let nextIdx = -1;
    for (let i = 0; i < plan.steps.length; i++) {
      if (plan.steps[i].at.getTime() > now) { nextIdx = i; break; }
    }

    plan.steps.forEach((s, i) => {
      const at = s.at.getTime();
      const li = el('li', 'step');
      if (at <= now) li.classList.add('past');
      if (i === nextIdx) li.classList.add('next');

      const when = el('div', 'step-when');
      when.appendChild(el('span', 'day', fmtDay(s.at)));
      when.appendChild(el('span', 'time', fmtTime(s.at)));

      const body = el('div', 'step-body');
      const title = el('div', 'step-title', t('steps.' + s.key));
      if (i === nextIdx) {
        const diff = at - now;
        title.appendChild(el('span', 'badge', diff < 60000 ? t('plan.now') : fill(t('plan.inBadge'), { d: fmtDur(diff) })));
      }
      body.appendChild(title);
      const params = s.params ? { h: fmtNum(s.params.h, 1), t: fmtNum(s.params.t, 0) } : null;
      body.appendChild(el('div', 'step-desc', fill(t('steps.' + s.key + 'Desc'), params)));

      li.appendChild(when);
      li.appendChild(body);
      ol.appendChild(li);
    });
  }

  function savePlanInputs() {
    store.set('bc.plan', {
      readyAt: $('#readyAt').value,
      method: $('#method').value,
      roomT: $('#roomT').value,
      coldT: $('#coldT').value,
      starterPct: $('#starterPct').value,
      coldHours: $('#coldHours').value
    });
  }

  /* ---------- recipe ---------- */
  function calcRecipe() {
    const loaves = Math.max(1, Math.round(num('#cLoaves', 1)));
    const flourPer = Math.max(50, num('#cFlour', 500));
    const hyd = clamp(num('#cHyd', 75), 40, 120);
    const saltPct = clamp(num('#cSalt', 2), 0, 10);
    const starterPct = clamp(num('#cStarter', 20), 0, 60);
    const starterHyd = clamp(num('#cStarterHyd', 100), 50, 150);
    const totalFlour = loaves * flourPer;
    const starter = totalFlour * starterPct / 100;
    const starterFlour = starter / (1 + starterHyd / 100);
    const starterWater = starter - starterFlour;
    const waterTotal = totalFlour * hyd / 100;
    const waterAdd = waterTotal - starterWater;
    const salt = totalFlour * saltPct / 100;
    const dough = totalFlour + waterTotal + starter + salt;
    return { loaves, hyd, totalFlour, starter, starterFlour, starterWater, waterAdd, salt, dough };
  }

  function renderCalc() {
    const r = calcRecipe();
    const out = $('#calcOut');
    out.innerHTML = '';
    const row = (k, v, big) => {
      const d = el('div', 'result' + (big ? ' big' : ''));
      d.appendChild(el('span', 'k', k));
      d.appendChild(el('span', 'v', v));
      out.appendChild(d);
    };
    row(t('calc.flourTotal'), fmtG(r.totalFlour));
    row(t('calc.starterRow'), fmtG(r.starter));
    out.appendChild(el('p', 'hint', fill(t('calc.starterNote'), { f: fmtG(r.starterFlour), w: fmtG(r.starterWater) })));
    row(t('calc.waterAdd'), fmtG(r.waterAdd));
    row(t('calc.saltRow'), fmtG(r.salt));
    row(t('calc.dough'), fmtG(r.dough), true);
    row(t('calc.perLoaf'), fmtG(r.dough / r.loaves));
  }

  /* ---------- starter ---------- */
  const starterState = () => store.get('bc.starter', { lastFed: null, ratio: 5, temp: 24, history: [] });
  function starterHours(ratio, temp) {
    return clamp((2.5 + 1.1 * ratio) * Math.pow(2, (24 - temp) / 10), 1, 36);
  }

  function renderStarter() {
    const st = starterState();
    const box = $('#starterStatus');
    box.innerHTML = '';
    const temp = clamp(num('#sTemp', 24), 10, 35);
    const ratio = Number($('#sRatio').value) || 5;

    if (!st.lastFed) {
      box.appendChild(el('p', 'hint', t('starter.never')));
    } else {
      const last = new Date(st.lastFed);
      const peak = new Date(last.getTime() + starterHours(ratio, temp) * HOUR);
      const row = (k, v) => {
        const d = el('div', 'result');
        d.appendChild(el('span', 'k', k));
        d.appendChild(el('span', 'v', v));
        box.appendChild(d);
      };
      row(t('starter.lastFed'), `${fmtDay(last)}, ${fmtTime(last)}`);
      row(t('starter.peakAt'), `${fmtDay(peak)}, ${fmtTime(peak)}`);
      const now = Date.now();
      if (now < peak.getTime()) box.appendChild(el('p', 'hint', fill(t('starter.untilPeak'), { d: fmtDur(peak.getTime() - now) })));
      else box.appendChild(el('p', 'hint', fill(t('starter.overdue'), { d: fmtDur(now - peak.getTime()) })));
    }

    const need = Math.max(10, num('#sNeed', 200));
    const r2 = Number($('#sRatio2').value) || 5;
    const seed = need / (1 + 2 * r2);
    const out = $('#starterCalcOut');
    out.innerHTML = '';
    out.appendChild(el('p', '', fill(t('starter.take'), {
      s: fmtNum(Math.round(seed)),
      f: fmtNum(Math.round(seed * r2)),
      w: fmtNum(Math.round(seed * r2))
    })));
    out.appendChild(el('p', 'hint', fill(t('starter.gives'), {
      n: fmtNum(Math.round(seed * (1 + 2 * r2))),
      d: fmtDur(starterHours(r2, temp) * HOUR)
    })));

    const hist = $('#feedHistory');
    hist.innerHTML = '';
    if (!st.history || !st.history.length) {
      hist.appendChild(el('p', 'hint', t('starter.empty')));
    } else {
      st.history.forEach(hh => {
        const d = new Date(hh.t);
        hist.appendChild(el('div', 'result', `${fmtDay(d)}, ${fmtTime(d)} — 1:${hh.ratio}:${hh.ratio}`));
      });
    }
  }

  function saveStarterPrefs() {
    const st = starterState();
    st.ratio = Number($('#sRatio').value) || 5;
    st.temp = clamp(num('#sTemp', 24), 10, 35);
    store.set('bc.starter', st);
  }

  /* ---------- log ---------- */
  const getLog = () => store.get('bc.log', []);
  const saveLog = (list) => store.set('bc.log', list);

  function renderLog() {
    const box = $('#logList');
    box.innerHTML = '';
    const list = getLog();
    if (!list.length) {
      box.appendChild(el('p', 'hint', t('log.empty')));
      return;
    }
    list.forEach(item => {
      const row = el('div', 'log-item');
      const grow = el('div', 'grow');
      grow.appendChild(el('div', 'name', item.name));
      const d = item.date ? new Date(item.date + 'T12:00:00') : null;
      let metaText = (d && !isNaN(d.getTime())) ? fmtDate(d) : '';
      if (item.hyd) metaText += (metaText ? ' · ' : '') + fmtNum(item.hyd, 1) + '%';
      grow.appendChild(el('div', 'meta', metaText));
      if (item.rating) grow.appendChild(el('div', 'stars', '★'.repeat(item.rating) + '☆'.repeat(5 - item.rating)));
      if (item.notes) grow.appendChild(el('div', 'notes', item.notes));
      const del = el('button', 'x', '×');
      del.type = 'button';
      del.title = t('log.delete');
      del.setAttribute('aria-label', t('log.delete'));
      del.addEventListener('click', () => {
        saveLog(getLog().filter(x => x.id !== item.id));
        renderLog();
      });
      row.appendChild(grow);
      row.appendChild(del);
      box.appendChild(row);
    });
  }

  /* ---------- tabs & language ---------- */
  let activeTab = store.get('bc.tab', 'plan');
  function switchTab(name) {
    activeTab = name;
    store.set('bc.tab', name);
    $$('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    $$('.panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + name));
    renderAll();
  }

  function renderAll() {
    renderPlan();
    renderCalc();
    renderStarter();
    renderLog();
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(n => { n.placeholder = t(n.dataset.i18nPh); });
    $('#langBtn').textContent = lang === 'ru' ? 'EN' : 'RU';
    renderAll();
  }

  /* ---------- init ---------- */
  function init() {
    const saved = store.get('bc.plan', null);
    if (saved) {
      if (saved.readyAt) $('#readyAt').value = saved.readyAt;
      if (saved.method) $('#method').value = saved.method;
      ['roomT', 'coldT', 'starterPct', 'coldHours'].forEach(k => {
        if (saved[k] != null && saved[k] !== '') $('#' + k).value = saved[k];
      });
    }
    if (!$('#readyAt').value) {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0);
      $('#readyAt').value = toInput(d);
    }

    const st = starterState();
    if (st.ratio) $('#sRatio').value = String(st.ratio);
    if (st.temp) $('#sTemp').value = String(st.temp);
    $('#lDate').value = todayStr();

    $$('.tab').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));

    $('#langBtn').addEventListener('click', () => {
      lang = lang === 'ru' ? 'en' : 'ru';
      localStorage.setItem('bc.lang', lang);
      applyLang();
    });

    ['readyAt', 'method', 'roomT', 'coldT', 'starterPct', 'coldHours'].forEach(id => {
      $('#' + id).addEventListener('input', () => { savePlanInputs(); renderPlan(); });
      $('#' + id).addEventListener('change', () => { savePlanInputs(); renderPlan(); });
    });
    $('#buildBtn').addEventListener('click', () => { savePlanInputs(); renderPlan(); });

    ['cLoaves', 'cFlour', 'cHyd', 'cSalt', 'cStarter', 'cStarterHyd'].forEach(id => {
      $('#' + id).addEventListener('input', renderCalc);
    });
    $('#calcSave').addEventListener('click', () => {
      const r = calcRecipe();
      const list = getLog();
      list.unshift({
        id: Date.now(),
        name: fill(t('calc.logName'), { hyd: fmtNum(r.hyd, 0), n: r.loaves }),
        date: todayStr(),
        hyd: r.hyd,
        rating: 0,
        notes: ''
      });
      saveLog(list);
      renderLog();
      $('#calcMsg').textContent = t('calc.saved');
      setTimeout(() => { $('#calcMsg').textContent = ''; }, 2500);
    });

    ['sRatio', 'sTemp', 'sRatio2', 'sNeed'].forEach(id => {
      $('#' + id).addEventListener('input', () => { saveStarterPrefs(); renderStarter(); });
      $('#' + id).addEventListener('change', () => { saveStarterPrefs(); renderStarter(); });
    });
    $('#fedBtn').addEventListener('click', () => {
      const stt = starterState();
      const ratio = Number($('#sRatio').value) || 5;
      stt.lastFed = new Date().toISOString();
      stt.ratio = ratio;
      stt.temp = clamp(num('#sTemp', 24), 10, 35);
      stt.history = [{ t: stt.lastFed, ratio }].concat(stt.history || []).slice(0, 10);
      store.set('bc.starter', stt);
      renderStarter();
    });

    $('#logAdd').addEventListener('click', () => {
      const name = $('#lName').value.trim() || t('log.defaultName');
      const date = $('#lDate').value || todayStr();
      const hyd = num('#lHyd', 75);
      const rating = Number($('#lRating').value) || 0;
      const notes = $('#lNotes').value.trim();
      const list = getLog();
      list.unshift({ id: Date.now(), name, date, hyd, rating, notes });
      saveLog(list);
      $('#lName').value = '';
      $('#lNotes').value = '';
      renderLog();
    });

    /* install prompt */
    let deferred = null;
    const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferred = e;
      if (!standalone) $('#installBtn').hidden = false;
    });
    $('#installBtn').addEventListener('click', async () => {
      if (!deferred) return;
      deferred.prompt();
      try { await deferred.userChoice; } catch (e) {}
      deferred = null;
      $('#installBtn').hidden = true;
    });
    if (!standalone && /iphone|ipad|ipod/i.test(navigator.userAgent || '')) {
      $('#installHint').hidden = false;
    }

    /* service worker */
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }

    switchTab(activeTab);
    applyLang();
    setInterval(() => {
      if (activeTab === 'plan') renderPlan();
      if (activeTab === 'starter') renderStarter();
    }, 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
