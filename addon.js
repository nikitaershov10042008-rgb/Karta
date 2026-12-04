(function() {
  const cdn = 'https://cdn.' + 'jsdelivr.net/npm/';
  const chJs = document.createElement('script'); chJs.src = cdn + 'chart.js'; document.head.appendChild(chJs);

  const s = document.createElement('style');
  s.textContent = `
    :root { --bg: rgba(9,14,28,0.88); --card: rgba(15,23,42,0.94); --cy: #38bdf8; --bd: rgba(56,189,248,0.3); --tx: #e2e8f0; }
    .leaflet-tile-pane { filter: brightness(82%) contrast(108%); }
    .control-panel, .analytics-box, .pro-btn { background: var(--bg) !important; backdrop-filter: blur(12px) !important; border: 1px solid var(--bd) !important; color: var(--tx) !important; }
    .control-panel { transition: transform 0.3s ease; }
    .control-panel.collapsed { transform: translateX(-110%); }
    .panel-toggle { position: absolute; top: 14px; left: 354px; z-index: 1001; width: 34px; height: 34px; border-radius: 8px; background: var(--bg); color: var(--cy); border: 1px solid var(--bd); cursor: pointer; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; transition: left 0.3s ease; }
    .panel-toggle.shifted { left: 14px; }
    .leaflet-top.leaflet-left { left: 396px !important; transition: left 0.3s ease; }
    body.panel-hidden .leaflet-top.leaflet-left { left: 56px !important; }
    @media (max-width: 640px) { .control-panel.collapsed { transform: translateY(-110%); } .panel-toggle { left: auto; right: 14px; } .panel-toggle.shifted { left: 14px; right: auto; } }
    .panel-header { background: linear-gradient(90deg, rgba(56,189,248,0.16), transparent) !important; border-bottom: 1px solid var(--bd) !important; }
    .panel-stats, .popup-row strong, .popup-link { color: var(--cy) !important; }
    .search-box input, .filter-actions button, .st-tab, .kpi-card { background: var(--card) !important; border-color: var(--bd) !important; color: #fff !important; }
    .filter-label, .popup-card, .popup-desc { color: var(--tx) !important; }
    .filter-item:hover, .obj-item:hover { background: rgba(56,189,248,0.15) !important; }
    .st-tab.active { background: rgba(56,189,248,0.25) !important; border-color: var(--cy) !important; color: var(--cy) !important; }
    .leaflet-popup-content-wrapper, .leaflet-popup-tip { background: var(--bg) !important; border: 1px solid var(--cy) !important; }
    .pro-bar { position: absolute; top: 14px; right: 14px; z-index: 1000; display: flex; gap: 6px; flex-wrap: wrap; max-width: calc(100vw - 70px); justify-content: flex-end; }
    .pro-btn { padding: 7px 10px; border-radius: 6px; font-size: 10px; font-weight: 600; cursor: pointer; text-transform: uppercase; }
    .analytics-box { position: absolute; bottom: 20px; right: 14px; z-index: 1000; width: 260px; border-radius: 8px; padding: 12px; }
    .kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin-bottom: 8px; text-align: center; }
    .kpi-card { padding: 5px 3px; border-radius: 6px; border: 1px solid var(--bd); }
    .kpi-val { font-size: 15px; font-weight: 700; font-family: monospace; }
    .kpi-lbl { font-size: 9px; color: #94a3b8; text-transform: uppercase; }
    .status-tabs { display: flex; gap: 4px; padding: 8px 14px 0; }
    .st-tab { flex: 1; padding: 4px; font-size: 11px; border-radius: 6px; cursor: pointer; }
    .obj-list { max-height: 140px; overflow-y: auto; border-top: 1px solid var(--bd); margin-top: 6px; padding: 6px 14px; }
    .obj-item { padding: 5px 6px; font-size: 12px; border-radius: 6px; cursor: pointer; display: flex; justify-content: space-between; }
    .btn-3d { display: block; width: 100%; margin-top: 10px; padding: 8px; background: linear-gradient(90deg, #0284c7, #38bdf8); color: #fff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; }
    #m3d { position: fixed; inset: 0; z-index: 9999; background: rgba(5,9,20,0.92); display: none; align-items: center; justify-content: center; }
    #m3d-box { width: 92vw; height: 82vh; background: #090e1c; border: 1px solid #38bdf8; border-radius: 12px; overflow: hidden; position: relative; }
    #map3d { width: 100%; height: 100%; }
    #c3d { position: absolute; top: 12px; right: 12px; z-index: 20; padding: 8px 14px; background: #090e1c; color: #38bdf8; border: 1px solid #38bdf8; border-radius: 6px; font-weight: 700; cursor: pointer; }
    #t3d { position: absolute; top: 12px; left: 12px; z-index: 20; padding: 8px 12px; background: rgba(9,14,28,0.88); color: #fff; border-left: 3px solid #38bdf8; border-radius: 4px; font-size: 12px; font-weight: 600; }
  `;
  document.head.appendChild(s);
  const cp = document.querySelector('.control-panel'), tBtn = document.createElement('button');
  tBtn.className = 'panel-toggle shifted'; tBtn.textContent = '☰';
  cp.classList.add('collapsed'); document.body.classList.add('panel-hidden');
  tBtn.onclick = () => { const off = cp.classList.toggle('collapsed'); tBtn.classList.toggle('shifted', off); document.body.classList.toggle('panel-hidden', off); tBtn.textContent = off ? '☰' : '◀'; };
  document.body.appendChild(tBtn);

  const bar = document.createElement('div'); bar.className = 'pro-bar';
  [['Вся Сибирь',[61.5,81.5],4],['ЯНАО // ХМАО',[64.5,73.5],5],['Кузбасс',[55.2,87.5],6],['Горная Шория',[53.2,87.8],7]].forEach(([n,c,z]) => {
    const b = document.createElement('button'); b.className = 'pro-btn'; b.textContent = n;
    b.onclick = () => map.flyTo(c, z, { duration: 1.2 }); bar.appendChild(b);
  });
  document.body.appendChild(bar);

  const statusWrap = document.createElement('div'); statusWrap.className = 'status-tabs';
  let statusMode = 'all', maxYear = 2026, playTimer = null;
  [['all','Все'],['active','В работе'],['reserve','Резерв']].forEach(([val, txt]) => {
    const btn = document.createElement('button'); btn.className = 'st-tab' + (val === 'all' ? ' active' : ''); btn.textContent = txt;
    btn.onclick = () => { statusMode = val; statusWrap.querySelectorAll('.st-tab').forEach(x => x.classList.remove('active')); btn.classList.add('active'); enhancedUpdate(); };
    statusWrap.appendChild(btn);
  });
  cp.insertBefore(statusWrap, document.querySelector('.filter-actions'));

  const objList = document.createElement('div'); objList.className = 'obj-list'; cp.appendChild(objList);

  const box = document.createElement('div'); box.className = 'analytics-box';
  box.innerHTML = `<div class="kpi-grid"><div class="kpi-card"><div class="kpi-val" id="kpiTotal">0</div><div class="kpi-lbl">Всего</div></div><div class="kpi-card"><div class="kpi-val" id="kpiAct" style="color:#10b981">0</div><div class="kpi-lbl">В работе</div></div><div class="kpi-card"><div class="kpi-val" id="kpiRes" style="color:#f59e0b">0</div><div class="kpi-lbl">Резерв</div></div></div><canvas id="resChart" height="140"></canvas>`;
  document.body.appendChild(box);
  const tlBox = document.createElement('div');
  tlBox.style.cssText = 'position:absolute;bottom:20px;left:14px;z-index:1000;background:rgba(9,14,28,0.92);backdrop-filter:blur(12px);border:1px solid rgba(56,189,248,0.35);border-radius:10px;padding:7px 10px;display:flex;align-items:center;gap:7px;color:#e2e8f0;font-family:monospace;width:min(260px,calc(100vw - 300px));min-width:170px;';
  tlBox.innerHTML = `<button id="tlPlay" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-weight:700;cursor:pointer;">▶</button><input id="tlRange" type="range" min="1950" max="2026" value="2026" style="flex:1;accent-color:#38bdf8;cursor:pointer;"><span id="tlVal" style="font-size:12px;font-weight:700;color:#38bdf8;">2026</span>`;
  document.body.appendChild(tlBox);

  const tlRange = document.getElementById('tlRange'), tlVal = document.getElementById('tlVal'), tlPlay = document.getElementById('tlPlay');
  tlRange.oninput = () => { maxYear = Number(tlRange.value); tlVal.textContent = maxYear; enhancedUpdate(); };
  tlPlay.onclick = () => {
    if (playTimer) { clearInterval(playTimer); playTimer = null; tlPlay.textContent = '▶'; return; }
    if (Number(tlRange.value) >= 2026) tlRange.value = 1950;
    tlPlay.textContent = '⏸';
    playTimer = setInterval(() => {
      if (Number(tlRange.value) >= 2026) { clearInterval(playTimer); playTimer = null; tlPlay.textContent = '▶'; return; }
      tlRange.value = Number(tlRange.value) + 1; maxYear = Number(tlRange.value); tlVal.textContent = maxYear; enhancedUpdate();
    }, 180);
  };

  const P = Array.of;
   const M = Array.of;
    const siberiaContour = P(
    P(73.8,65.5), P(74.2,74.0), P(72.8,84.5), P(69.5,89.5),
    P(64.5,93.5), P(58.5,97.5), P(52.5,96.0), P(49.8,82.0),
    P(53.5,76.0), P(54.5,70.0), P(54.8,62.5), P(58.5,59.5),
    P(63.5,60.5), P(68.5,62.5), P(71.5,64.5)
  );


  L.polygon(M(M(M(90,-180),M(90,180),M(-90,180),M(-90,-180)), siberiaContour), {
    color: '#38bdf8', weight: 2, fillColor: '#090e1c', fillOpacity: 0.72, interactive: false
  }).addTo(map);


  const m = document.createElement('div'); m.id = 'm3d';
  m.innerHTML = `<div id="m3d-box"><div id="t3d"></div><button id="c3d">✕ Закрыть 3D</button><div id="map3d"></div></div>`;
  document.body.appendChild(m);
  const cnv = document.createElement('canvas'); cnv.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;';
  document.getElementById('map3d').appendChild(cnv);

  let rotY = 0.65, rotX = 0.42, drag = false, lx = 0, ly = 0, anim3d = null, curCol = '#38bdf8', curType = '', curName = '';
  cnv.onpointerdown = e => { drag = true; lx = e.clientX; ly = e.clientY; };
  window.onpointerup = () => drag = false;
  cnv.onpointermove = e => { if (!drag) return; rotY += (e.clientX - lx) * 0.01; rotX = Math.max(0.15, Math.min(1.1, rotX + (e.clientY - ly) * 0.01)); lx = e.clientX; ly = e.clientY; };

  function draw3DBlock() {
    if (m.style.display !== 'flex') return;
    const w = cnv.width = cnv.offsetWidth, h = cnv.height = cnv.offsetHeight, ctx = cnv.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    if (!drag) rotY += 0.004;
    const proj = (x, y, z) => { const x1 = x * Math.cos(rotY) - z * Math.sin(rotY), z1 = x * Math.sin(rotY) + z * Math.cos(rotY), y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX), z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX), s = 440 / (440 + z2); return P(w * 0.38 + x1 * s, h * 0.54 + y2 * s); };
    const faces = P(P(0,1,2,3), P(4,5,6,7), P(0,1,5,4), P(1,2,6,5), P(2,3,7,6), P(3,0,4,7));
    const drawBox = (x1, x2, y1, y2, z1, z2, fill, stroke, lw = 1.1) => {
      const pts = P(P(x1,y1,z1),P(x2,y1,z1),P(x2,y1,z2),P(x1,y1,z2),P(x1,y2,z1),P(x2,y2,z1),P(x2,y2,z2),P(x1,y2,z2)).map(p => proj(...p));
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = lw;
      faces.forEach(f => { ctx.beginPath(); f.forEach((idx, i) => i ? ctx.lineTo(...pts[idx]) : ctx.moveTo(...pts[idx])); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    };
    const sz = 76;
    drawBox(-sz, sz, 35, 68, -sz, sz, 'rgba(30,41,59,0.55)', '#475569');
    drawBox(-sz, sz, 5, 35, -sz, sz, curCol + '55', curCol);
    drawBox(-sz, sz, -42, 5, -sz, sz, 'rgba(100,116,139,0.28)', '#64748b');
    drawBox(-sz, sz, -64, -42, -sz, sz, 'rgba(34,197,94,0.24)', '#22c55e');
    drawBox(-26, 26, -69, -64, -22, 22, 'rgba(56,189,248,0.28)', '#38bdf8', 1.2);
    const legs = P(P(-12,-69,-12), P(12,-69,-12), P(12,-69,12), P(-12,-69,12)), tops = P(P(-3.5,-138,-3.5), P(3.5,-138,-3.5), P(3.5,-138,3.5), P(-3.5,-138,3.5));
    for (let i = 0; i < 4; i++) {
      const ni = (i + 1) % 4, p1 = proj(...legs.at(i)), p2 = proj(...tops.at(i)), p3 = proj(...tops.at(ni));
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(...p1); ctx.lineTo(...p2); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(...p2); ctx.lineTo(...p3); ctx.stroke();
    }
    const pTop = proj(0, -138, 0), pPipe = proj(0, 20, 0);
    ctx.strokeStyle = curCol; ctx.lineWidth = 2.5; ctx.setLineDash(P(4, 3)); ctx.beginPath(); ctx.moveTo(...pTop); ctx.lineTo(...pPipe); ctx.stroke(); ctx.setLineDash(P());
    P(P(-53,'Почва / тайга','#22c55e'),P(-19,'Осадочные породы','#94a3b8'),P(20,`Пласт: ${curType}`,curCol),P(52,'Фундамент','#64748b')).forEach(([my, txt, col]) => {
      const rp = P(P(-sz,my,-sz),P(sz,my,-sz),P(sz,my,sz),P(-sz,my,sz)).map(p => proj(...p)).reduce((a, b) => b.at(0) > a.at(0) ? b : a);
      const rx = rp.at(0), ry = rp.at(1), lx2 = Math.min(w - 115, rx + 18);
      ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(lx2, ry); ctx.stroke();
      ctx.fillStyle = 'rgba(9,14,28,0.85)'; ctx.fillRect(lx2 + 3, ry - 9, 110, 16);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif'; ctx.fillText(txt.slice(0, 17), lx2 + 6, ry + 3);
    });
    anim3d = requestAnimationFrame(draw3DBlock);
  }
  document.getElementById('c3d').onclick = () => { m.style.display = 'none'; cancelAnimationFrame(anim3d); };
  function createCardBanner(cat) {
    const c = (categoryStyles[cat] && categoryStyles[cat].color) || '#38bdf8';
    const cv = document.createElement('canvas'); cv.className = 'popup-img'; cv.width = 300; cv.height = 95;
    cv.style.cssText = 'width:100%;height:95px;border-radius:6px;margin-bottom:8px;border:1px solid rgba(56,189,248,0.35);display:block;background:#090e1c;';
    const g = cv.getContext('2d');
    g.strokeStyle = 'rgba(56,189,248,0.14)'; g.lineWidth = 1;
    for (let x = 30; x < 300; x += 45) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 95); g.stroke(); }
    for (let y = 24; y < 95; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(300, y); g.stroke(); }
    g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 2.2;
    if (cat.includes('газ')) {
      g.beginPath(); g.moveTo(85, 72); g.lineTo(215, 72); g.moveTo(115, 72); g.lineTo(115, 52); g.lineTo(185, 52); g.lineTo(185, 72); g.stroke();
      g.beginPath(); g.arc(150, 34, 11, 0, Math.PI * 2); g.globalAlpha = 0.35; g.fill(); g.globalAlpha = 1;
    } else if (cat.includes('уголь') || cat.includes('руд') || cat.includes('металл') || cat.includes('золот')) {
      g.beginPath(); g.moveTo(80, 76); g.lineTo(130, 32); g.lineTo(170, 60); g.lineTo(210, 36); g.lineTo(245, 76); g.closePath();
      g.globalAlpha = 0.25; g.fill(); g.globalAlpha = 1; g.stroke();
    } else {
      g.beginPath(); g.moveTo(134, 74); g.lineTo(150, 26); g.lineTo(166, 74); g.moveTo(139, 58); g.lineTo(161, 58); g.lineTo(144, 42); g.lineTo(156, 42); g.stroke();
      g.beginPath(); g.arc(150, 52, 24, 0, Math.PI * 2); g.globalAlpha = 0.18; g.fill(); g.globalAlpha = 1;
    }
    g.font = 'bold 10px monospace'; g.fillText('// ' + cat.toUpperCase(), 10, 16);
    g.fillStyle = '#94a3b8'; g.font = '9px monospace'; g.fillText('СЕКТОР: ЗАПАДНАЯ СИБИРЬ', 10, 87);
    return cv;
  }

  map.on('popupopen', e => {
    const body = e.popup.getElement().querySelector('.popup-body'), title = e.popup.getElement().querySelector('.popup-header');
    if (!body) return;
    const name = title ? title.textContent.trim() : 'Месторождение', d = depositsData.find(x => x.n === name);
    if (!body.querySelector('.popup-img')) body.insertBefore(createCardBanner(d ? d.c : 'ресурс'), body.firstChild);
    if (!body.querySelector('.btn-3d')) {
      const btn = document.createElement('button'); btn.className = 'btn-3d'; btn.textContent = '🧊 3D-разрез пласта';
      btn.onclick = () => { curName = name; curType = d ? d.c : 'порода'; curCol = (d && categoryStyles[d.c] && categoryStyles[d.c].color) || '#38bdf8'; document.getElementById('t3d').textContent = `Гео-разрез 3D: ${curName}`; m.style.display = 'flex'; cancelAnimationFrame(anim3d); draw3DBlock(); };
      body.appendChild(btn);
    }
  });
  if (!categoryStyles['нерудные']) {
    categoryStyles['нерудные'] = { color: '#94a3b8', icon: '💎' };
    activeCategories.add('нерудные');
    const fl = document.getElementById('filtersList');
    if (fl) {
      const lbl = document.createElement('label');
      lbl.className = 'filter-item';
      lbl.innerHTML = `<input type="checkbox" value="нерудные" checked><span class="filter-icon">💎</span><span class="filter-label">нерудные</span><span class="filter-count">2</span>`;
      fl.appendChild(lbl);
    }
  }

    const extraDeposits = [
    {"n":"Туганское","lat":56.6333,"lng":85.5167,"c":"нерудные","l":"Томская область, Томский район","r":"нерудные (известняк, доломит, пески)","d":"1956","s":"2022","a":"Да, разрабатывается","v":"Крупное (запасы кварц-каолиновых песков, известняка и доломита)","t":"Крупное комплексное месторождение нерудного сырья в 40 км от Томска.","u":"https://tugan.ru"},
    {"n":"Яшкинское","lat":55.8667,"lng":85.4333,"c":"нерудные","l":"Кемеровская область — Кузбасс, Яшкинский район","r":"известняк, мрамор, доломит","d":"1948","s":"1954","a":"Да, разрабатывается","v":"Крупное (промышленные запасы карбонатных пород)","t":"Одно из главных месторождений известняка и цементного сырья в северо-западном Кузбассе.","u":"https://energybase.ru"},
    {"n":"Самотлорское","lat":61.1333,"lng":76.7500,"c":"нефть","l":"ХМАО - Югра, Нижневартовский район","r":"нефть","d":"1965","s":"1969","a":"Да, разрабатывается","v":"Уникальное (начальные запасы свыше 7,1 млрд т нефти)","t":"Крупнейшее в России и одно из крупнейших в мире нефтяных месторождений в районе озера Самотлор.","u":"https://energybase.ru"},
    {"n":"Приобское","lat":61.1833,"lng":71.2500,"c":"нефть","l":"ХМАО - Югра, Ханты-Мансийский район","r":"нефть","d":"1982","s":"1988","a":"Да, разрабатывается","v":"Уникальное (извлекаемые запасы около 2,4 млрд т нефти)","t":"Расположено в пойме реки Оби; одно из ведущих месторождений России по годовой добыче нефти.","u":"https://energybase.ru"},
    {"n":"Фёдоровское","lat":61.4833,"lng":73.6833,"c":"нефть и газ","l":"ХМАО - Югра, Сургутский район","r":"нефть и газ","d":"1971","s":"1973","a":"Да, разрабатывается","v":"Уникальное (запасы около 1,8 млрд т нефти)","t":"Крупнейшее месторождение Сургутского нефтегазоносного района.","u":"https://energybase.ru"},
    {"n":"Уренгойское","lat":66.2500,"lng":76.7500,"c":"газ","l":"ЯНАО, Пуровский район","r":"газ","d":"1966","s":"1978","a":"Да, разрабатывается","v":"Уникальное (начальные запасы свыше 10 трлн м³ газа)","t":"Одно из крупнейших газовых месторождений мира, давшее начало городу Новый Уренгой.","u":"https://energybase.ru"},
    {"n":"Бачатское","lat":54.2833,"lng":86.1833,"c":"уголь","l":"Кемеровская область — Кузбасс, Беловский район","r":"уголь","d":"1851","s":"1949","a":"Да, разрабатывается","v":"Крупное (запасы свыше 300 млн т коксующегося и энергетического угля)","t":"Один из старейших и крупнейших угольных разрезов Кузнецкого бассейна.","u":"https://energybase.ru"},
    {"n":"Корбалихинское","lat":51.1500,"lng":82.1833,"c":"полиметаллы","l":"Алтайский край, Змеиногорский район","r":"полиметаллы (медь, цинк, свинец, золото)","d":"1964","s":"2015","a":"Да, разрабатывается","v":"Крупное (крупнейшее месторождение полиметаллических руд в РФ)","t":"Богатое месторождение колчеданно-полиметаллических руд на юге Западной Сибири (Рудный Алтай).","u":"https://energybase.ru"}
  ];

  extraDeposits.forEach(d => {
    if (depositsData.some(x => x.n === d.n)) return;
    depositsData.push(d);
    const col = (categoryStyles[d.c] && categoryStyles[d.c].color) || '#38bdf8';
    const isNonMetal = d.c === 'нерудные';
    const html = isNonMetal
      ? `<div style="width:15px;height:15px;border-radius:4px;transform:rotate(45deg);background:${col};border:2px solid #fff;box-shadow:0 0 8px #38bdf8;"></div>`
      : `<div style="width:15px;height:15px;border-radius:50%;background:${col};border:2px solid #fff;box-shadow:0 0 8px ${col};"></div>`;
    const icon = L.divIcon({ className: 'custom-marker', html, iconSize: Array.of(15, 15), iconAnchor: Array.of(7, 7)});
    const marker = L.marker([d.lat, d.lng], { icon });
    marker.bindPopup(`<div class="popup-card"><div class="popup-header" style="background:${col}">${d.n}</div><div class="popup-body"><div class="popup-row"><strong>Ресурс:</strong> ${d.r}</div><div class="popup-row"><strong>Расположение:</strong> ${d.l}</div><div class="popup-row"><strong>Открыто:</strong> ${d.d} | <strong>Разработка:</strong> ${d.s}</div><div class="popup-row"><strong>Статус:</strong> ${d.a}</div><div class="popup-row"><strong>Запасы:</strong> ${d.v}</div><div class="popup-desc">${d.t}</div></div></div>`);
    allMarkers.push({ data: d, marker });
  });


  let myChart = null;
  function enhancedUpdate() {
    const q = searchInput.value.trim().toLowerCase();
    clearSearchBtn.style.display = q ? 'block' : 'none';
    markersLayer.clearLayers(); objList.innerHTML = '';
    let total = 0, act = 0, res = 0; const catCounts = {};

    allMarkers.forEach(({ data, marker }) => {
      const isAct = data.a.toLowerCase().startsWith('да'), yr = parseInt(data.d, 10) || 1960;
      if (yr > maxYear) return;
      if (statusMode === 'active' && !isAct) return;
      if (statusMode === 'reserve' && isAct) return;
      if (!activeCategories.has(data.c)) return;
      if (q && !(data.n + data.l + data.r + data.t).toLowerCase().includes(q)) return;

      markersLayer.addLayer(marker); total++; if (isAct) act++; else res++;
      catCounts[data.c] = (catCounts[data.c] || 0) + 1;

      const row = document.createElement('div'); row.className = 'obj-item';
      row.innerHTML = `<span>${data.n}</span><span style="font-size:10px;opacity:0.7">${data.d}</span>`;
      row.onclick = () => { map.flyTo([data.lat, data.lng], 8, { duration: 1.2 }); setTimeout(() => marker.openPopup(), 1250); };
      objList.appendChild(row);
    });

    statsText.textContent = `АКТИВНО: ${total} // ИЗ ${depositsData.length}`;
    document.getElementById('kpiTotal').textContent = total;
    document.getElementById('kpiAct').textContent = act;
    document.getElementById('kpiRes').textContent = res;

       const cv = document.getElementById('resChart');
    if (cv) {
      const ctx = cv.getContext('2d'), w = cv.width = 230, h = cv.height = 140;
      ctx.clearRect(0, 0, w, h);
      let start = -Math.PI / 2;
      const sum = Object.values(catCounts).reduce((a, b) => a + b, 0) || 1;
      Object.entries(catCounts).forEach(([cat, val]) => {
        const slice = (val / sum) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(w / 2, h / 2);
        ctx.arc(w / 2, h / 2, 56, start, start + slice);
        ctx.fillStyle = (categoryStyles[cat] && categoryStyles[cat].color) || '#38bdf8';
        ctx.fill(); ctx.strokeStyle = '#090e1c'; ctx.lineWidth = 2; ctx.stroke();
        start += slice;
      });
      ctx.beginPath(); ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#090e1c'; ctx.fill();
    }


  window.updateMap = enhancedUpdate;
  searchInput.removeEventListener('input', updateMap);
  searchInput.addEventListener('input', enhancedUpdate);
  document.querySelectorAll('#filtersList input').forEach(cb => { cb.onchange = () => { cb.checked ? activeCategories.add(cb.value) : activeCategories.delete(cb.value); enhancedUpdate(); }; });
  chJs.onload = enhancedUpdate;
  enhancedUpdate();
  const zones = L.layerGroup().addTo(map);
  depositsData.forEach((d, i) => {
    const big = (d.v || '').toLowerCase().includes('крупн') || (d.v || '').toLowerCase().includes('уникал');
    const km = big ? 14 : 7, pts = [];
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2;
      const h = Math.sin(i * 13 + k * 78) * 43758.5;
      const j = 0.65 + (h - Math.floor(h)) * 0.65;
      pts.push([d.lat + Math.sin(a) * (km * j) / 111, d.lng + Math.cos(a) * (km * j) / (111 * Math.cos(d.lat * Math.PI / 180))]);
    }
    const col = (categoryStyles[d.c] && categoryStyles[d.c].color) || '#38bdf8';
    const p = L.polygon(pts, { color: col, weight: 1.5, dashArray: '5,4', fillColor: col, fillOpacity: 0.16 });
    p.on('mouseover', () => p.setStyle({ fillOpacity: 0.38, weight: 2.5 }));
    p.on('mouseout', () => p.setStyle({ fillOpacity: 0.16, weight: 1.5 }));
    p.on('click', () => { const f = allMarkers.find(x => x.data.n === d.n); if (f) f.marker.openPopup(); });
    p.addTo(zones);
  });
  let cmpList = [];
  const cmpModal = document.createElement('div');
  cmpModal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(5,9,20,0.92);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:14px;';
  cmpModal.innerHTML = `<div style="width:min(540px,95vw);background:#090e1c;border:1px solid #38bdf8;border-radius:12px;padding:16px;color:#e2e8f0;box-shadow:0 0 35px rgba(56,189,248,0.3);"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:1px solid rgba(56,189,248,0.3);padding-bottom:8px;"><span style="color:#38bdf8;font-weight:700;font-size:13px;">⚖️ СРАВНЕНИЕ ОБЪЕКТОВ</span><button id="closeCmp" style="background:none;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:700;">✕</button></div><div id="cmpBody" style="font-size:12px;overflow-x:auto;"></div></div>`;
  document.body.appendChild(cmpModal);

  document.getElementById('closeCmp').onclick = () => { cmpModal.style.display = 'none'; cmpList = []; };

  function showCompare(a, b) {
    const dist = Math.round(map.distance([a.lat, a.lng], [b.lat, b.lng]) / 1000);
    const rows = [
      ['Ресурс', a.c, b.c],
      ['Район', a.l, b.l],
      ['Открыто', a.d + ' г.', b.d + ' г.'],
      ['Добыча с', a.s + ' г.', b.s + ' г.'],
      ['Статус', a.a, b.a],
      ['Запасы', a.v, b.v]
    ];
    let html = `<table style="width:100%;border-collapse:collapse;text-align:left;"><tr><th style="padding:6px;color:#94a3b8;width:24%;">Параметр</th><th style="padding:6px;color:#38bdf8;width:38%;">${a.n}</th><th style="padding:6px;color:#10b981;width:38%;">${b.n}</th></tr>`;
    rows.forEach(([k, v1, v2]) => {
      html += `<tr style="border-top:1px solid rgba(56,189,248,0.18);"><td style="padding:7px 6px;color:#94a3b8;">${k}</td><td style="padding:7px 6px;">${v1}</td><td style="padding:7px 6px;">${v2}</td></tr>`;
    });
    html += `</table><div style="margin-top:12px;padding:8px;background:rgba(56,189,248,0.12);border-radius:6px;text-align:center;color:#38bdf8;font-family:monospace;">РАССТОЯНИЕ МЕЖДУ ОБЪЕКТАМИ: ~${dist} КМ</div>`;
    document.getElementById('cmpBody').innerHTML = html;
    cmpModal.style.display = 'flex';
  }

  map.on('popupopen', e => {
    const body = e.popup.getElement().querySelector('.popup-body');
    const title = e.popup.getElement().querySelector('.popup-header');
    if (!body || body.querySelector('.btn-cmp')) return;
    const name = title ? title.textContent.trim() : '';
    const d = depositsData.find(x => x.n === name);
    if (!d) return;

    const btn = document.createElement('button');
    btn.className = 'btn-cmp';
    const isSel = cmpList.some(x => x.n === d.n);
    btn.textContent = isSel ? '✓ Выбрано (выберите 2-е)' : (cmpList.length ? `⚖️ Сравнить с: ${cmpList.at(0).n}` : '⚖️ Выбрать для сравнения');
    btn.style.cssText = 'display:block;width:100%;margin-top:6px;padding:7px;background:rgba(15,23,42,0.95);color:#38bdf8;border:1px solid #38bdf8;border-radius:6px;font-weight:600;font-size:11px;cursor:pointer;';

    btn.onclick = () => {
      if (cmpList.some(x => x.n === d.n)) return;
      cmpList.push(d);
      if (cmpList.length === 1) {
        btn.textContent = '✓ Выбрано! Откройте 2-й объект';
      } else {
        showCompare(cmpList.at(0), cmpList.at(1));
        map.closePopup();
      }
    };
    body.appendChild(btn);
  });
  const fixUi = document.createElement('style');
  fixUi.textContent = `
    .leaflet-top.leaflet-right { top: 58px !important; right: 14px !important; }
    .leaflet-control-layers {
      background: rgba(9,14,28,0.92) !important;
      border: 1px solid rgba(56,189,248,0.35) !important;
      color: #e2e8f0 !important;
      border-radius: 8px !important;
      backdrop-filter: blur(10px);
    }
    .status-tabs { display: none !important; }
    @media (max-width: 640px) {
      .leaflet-top.leaflet-right { top: 82px !important; }
    }
  `;
  document.head.appendChild(fixUi);
    const pipesLayer = L.layerGroup().addTo(map), regLayer = L.layerGroup().addTo(map);

  const pipeStyle = document.createElement('style');
  pipeStyle.textContent = `
    @keyframes flowDash { to { stroke-dashoffset: -28; } }
    .neon-pipe { animation: flowDash 1.4s linear infinite; filter: drop-shadow(0 0 4px currentColor); }
    .reg-badge {
      background: rgba(9, 14, 28, 0.82); border: 1px solid rgba(56, 189, 248, 0.45);
      color: #e2e8f0; padding: 3px 7px; border-radius: 4px; font: bold 10px monospace;
      white-space: nowrap; box-shadow: 0 2px 8px rgba(0,0,0,0.6); backdrop-filter: blur(4px);
    }
  `;
  document.head.appendChild(pipeStyle);

  P(
    {
      name: 'Газопровод «Уренгой — Помары — Ужгород»',
      col: '#38bdf8',
      pts: P(P(66.25,76.75),P(65.9,74.2),P(65.53,72.51),P(65.1,69.0),P(64.4,66.2),P(63.8,63.5),P(63.3,60.2))
    },
    {
      name: 'Нефтепровод «Самотлор — Нижневартовск — Сургут — Тюмень — Омск»',
      col: '#f59e0b',
      pts: P(P(61.13,76.75),P(60.95,76.55),P(61.25,73.4),P(60.5,71.2),P(58.2,68.26),P(57.15,65.53),P(56.1,69.5),P(55.0,73.37))
    },
    {
      name: 'Транссибирская ж/д магистраль',
      col: '#a855f7',
      pts: P(P(56.84,60.6),P(57.15,65.53),P(56.12,69.48),P(55.0,73.37),P(55.35,78.36),P(55.03,82.92),P(56.08,86.03),P(56.2,90.5))
    }
  ).forEach(r => {
    L.polyline(r.pts, { color: r.col, weight: 6, opacity: 0.18, lineJoin: 'round' }).addTo(pipesLayer);
    L.polyline(r.pts, { color: r.col, weight: 2.4, opacity: 0.95, dashArray: '8, 6', lineJoin: 'round', className: 'neon-pipe' })
      .bindTooltip(r.name, { sticky: true }).addTo(pipesLayer);
  });

    const regKeys = ['RU-YAN', 'RU-KHM', 'RU-TYU', 'RU-TOM', 'RU-OMS', 'RU-NVS', 'RU-KEM', 'RU-ALT', 'Ямало-Ненецкий', 'Ханты-Мансийский', 'Тюменская', 'Томская', 'Омская', 'Новосибирская', 'Кемеровская', 'Алтайский', 'Yamal', 'Khanty', 'Tyumen', 'Tomsk', 'Omsk', 'Novosibirsk', 'Kemerovo', 'Altai'];
  
    });
  const P2 = Array.of;
  const regPolys = P2(
    { name: 'ЯНАО', center: P2(67.2, 75.5), pts: P2(P2(72.8,67.5),P2(72.5,73.5),P2(71.8,79.5),P2(69.2,83.5),P2(66.5,84.5),P2(64.2,82.5),P2(64.2,76.0),P2(64.8,71.0),P2(64.5,64.5),P2(66.8,64.0),P2(69.5,65.5)) },
    { name: 'ХМАО — ЮГРА', center: P2(61.6, 72.5), pts: P2(P2(64.5,61.0),P2(64.8,71.0),P2(64.2,76.0),P2(64.2,82.5),P2(62.2,84.8),P2(59.8,84.0),P2(59.0,78.5),P2(59.2,72.0),P2(59.8,65.5),P2(61.5,60.5)) },
    { name: 'ТЮМЕНСКАЯ ОБЛ.', center: P2(57.4, 68.5), pts: P2(P2(59.8,64.5),P2(59.2,72.0),P2(58.5,74.8),P2(56.2,71.5),P2(55.4,69.0),P2(55.8,64.8),P2(57.8,63.2)) },
    { name: 'ТОМСКАЯ ОБЛ.', center: P2(58.6, 82.5), pts: P2(P2(60.6,76.5),P2(60.8,84.5),P2(59.5,88.8),P2(57.2,88.5),P2(56.0,85.2),P2(56.4,81.0),P2(57.8,76.5)) },
    { name: 'ОМСКАЯ ОБЛ.', center: P2(56.1, 73.4), pts: P2(P2(58.4,71.0),P2(58.2,76.2),P2(56.2,76.5),P2(54.0,75.5),P2(53.8,71.2),P2(55.8,70.5)) },
    { name: 'НОВОСИБИРСКАЯ ОБЛ.', center: P2(55.3, 79.6), pts: P2(P2(57.0,75.8),P2(56.8,84.2),P2(55.0,84.8),P2(53.6,82.5),P2(53.8,77.2),P2(55.2,75.5)) },
    { name: 'КУЗБАСС', center: P2(54.6, 87.2), pts: P2(P2(56.6,85.0),P2(56.5,89.2),P2(54.2,89.5),P2(52.4,88.8),P2(52.8,85.5),P2(54.8,84.8)) },
    { name: 'АЛТАЙСКИЙ КРАЙ', center: P2(52.2, 82.5), pts: P2(P2(54.2,78.5),P2(54.0,85.2),P2(51.8,86.2),P2(50.6,82.0),P2(51.5,78.2)) }
  );

  regPolys.forEach(r => {
    const poly = L.polygon(r.pts, { color: '#38bdf8', weight: 1.6, opacity: 0.75, fillColor: '#38bdf8', fillOpacity: 0.05 });
    poly.on('mouseover', () => poly.setStyle({ fillOpacity: 0.2, weight: 2.6, color: '#7dd3fc' }));
    poly.on('mouseout', () => poly.setStyle({ fillOpacity: 0.05, weight: 1.6, color: '#38bdf8' }));
    poly.addTo(regLayer);
    L.marker(r.center, {
      interactive: false,
      icon: L.divIcon({ className: '', html: `<div class="reg-badge">${r.name}</div>` })
    }).addTo(regLayer);
  });


})();
