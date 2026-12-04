(function() {
  const P = Array.of;
  const s = document.createElement('style');
  s.textContent =
    ':root { --bg: rgba(9,14,28,0.88); --card: rgba(15,23,42,0.94); --cy: #38bdf8; --bd: rgba(56,189,248,0.3); --tx: #e2e8f0; }' +
    '.leaflet-tile-pane { filter: brightness(82%) contrast(108%); }' +
    '.control-panel, .analytics-box, .pro-btn { background: var(--bg) !important; backdrop-filter: blur(12px) !important; border: 1px solid var(--bd) !important; color: var(--tx) !important; }' +
    '.control-panel { transition: transform 0.3s ease; }' +
    '.control-panel.collapsed { transform: translateX(-110%); }' +
    '.panel-toggle { position: absolute; top: 14px; left: 354px; z-index: 1001; width: 34px; height: 34px; border-radius: 8px; background: var(--bg); color: var(--cy); border: 1px solid var(--bd); cursor: pointer; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; transition: left 0.3s ease; }' +
    '.panel-toggle.shifted { left: 14px; }' +
    '.leaflet-top.leaflet-left { left: 396px !important; transition: left 0.3s ease; }' +
    'body.panel-hidden .leaflet-top.leaflet-left { left: 56px !important; }' +
    '.leaflet-top.leaflet-right { top: 58px !important; right: 14px !important; }' +
    '.leaflet-control-layers { background: rgba(9,14,28,0.92) !important; border: 1px solid rgba(56,189,248,0.35) !important; color: #e2e8f0 !important; border-radius: 8px !important; }' +
    '.panel-header { background: linear-gradient(90deg, rgba(56,189,248,0.16), transparent) !important; border-bottom: 1px solid var(--bd) !important; }' +
    '.panel-stats, .popup-row strong, .popup-link { color: var(--cy) !important; }' +
    '.search-box input, .filter-actions button, .kpi-card { background: var(--card) !important; border-color: var(--bd) !important; color: #fff !important; }' +
    '.filter-label, .popup-card, .popup-desc { color: var(--tx) !important; }' +
    '.filter-item:hover, .obj-item:hover { background: rgba(56,189,248,0.15) !important; }' +
    '.leaflet-popup-content-wrapper, .leaflet-popup-tip { background: var(--bg) !important; border: 1px solid var(--cy) !important; }' +
    '.pro-bar { position: absolute; top: 14px; right: 14px; z-index: 1000; display: flex; gap: 6px; flex-wrap: wrap; max-width: calc(100vw - 70px); justify-content: flex-end; }' +
    '.pro-btn { padding: 7px 10px; border-radius: 6px; font-size: 10px; font-weight: 600; cursor: pointer; text-transform: uppercase; }' +
    '.analytics-box { position: absolute; bottom: 20px; right: 14px; z-index: 1000; width: 260px; border-radius: 8px; padding: 12px; }' +
    '.kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin-bottom: 8px; text-align: center; }' +
    '.kpi-card { padding: 5px 3px; border-radius: 6px; border: 1px solid var(--bd); }' +
    '.kpi-val { font-size: 15px; font-weight: 700; font-family: monospace; }' +
    '.kpi-lbl { font-size: 9px; color: #94a3b8; text-transform: uppercase; }' +
    '.obj-list { max-height: 140px; overflow-y: auto; border-top: 1px solid var(--bd); margin-top: 6px; padding: 6px 14px; }' +
    '.obj-item { padding: 5px 6px; font-size: 12px; border-radius: 6px; cursor: pointer; display: flex; justify-content: space-between; }' +
    '.btn-3d { display: block; width: 100%; margin-top: 10px; padding: 8px; background: linear-gradient(90deg, #0284c7, #38bdf8); color: #fff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; }' +
    '#m3d { position: fixed; inset: 0; z-index: 9999; background: rgba(5,9,20,0.92); display: none; align-items: center; justify-content: center; }' +
    '#m3d-box { width: 92vw; height: 82vh; background: #090e1c; border: 1px solid #38bdf8; border-radius: 12px; overflow: hidden; position: relative; }' +
    '#map3d { width: 100%; height: 100%; }' +
    '#c3d { position: absolute; top: 12px; right: 12px; z-index: 20; padding: 8px 14px; background: #090e1c; color: #38bdf8; border: 1px solid #38bdf8; border-radius: 6px; font-weight: 700; cursor: pointer; }' +
    '#t3d { position: absolute; top: 12px; left: 12px; z-index: 20; padding: 8px 12px; background: rgba(9,14,28,0.88); color: #fff; border-left: 3px solid #38bdf8; border-radius: 4px; font-size: 12px; font-weight: 600; }' +
    '@keyframes flowDash { to { stroke-dashoffset: -28; } }' +
    '.neon-pipe { animation: flowDash 1.4s linear infinite; }' +
    '.reg-badge { background: rgba(9,14,28,0.82); border: 1px solid rgba(56,189,248,0.45); color: #e2e8f0; padding: 3px 7px; border-radius: 4px; font: bold 10px monospace; white-space: nowrap; }';
  document.head.appendChild(s);
  const cp = document.querySelector('.control-panel'), tBtn = document.createElement('button');
  tBtn.className = 'panel-toggle shifted'; tBtn.textContent = '☰';
  cp.classList.add('collapsed'); document.body.classList.add('panel-hidden');
  tBtn.onclick = () => { const off = cp.classList.toggle('collapsed'); tBtn.classList.toggle('shifted', off); document.body.classList.toggle('panel-hidden', off); tBtn.textContent = off ? '☰' : '◀'; };
  document.body.appendChild(tBtn);

  const bar = document.createElement('div'); bar.className = 'pro-bar';
  P(P('Вся Сибирь',P(61.5,81.5),4),P('ЯНАО // ХМАО',P(64.5,73.5),5),P('Кузбасс',P(55.2,87.5),6),P('Горная Шория',P(53.2,87.8),7)).forEach(([n,c,z]) => {
    const b = document.createElement('button'); b.className = 'pro-btn'; b.textContent = n;
    b.onclick = () => map.flyTo(c, z, { duration: 1.2 }); bar.appendChild(b);
  });
  document.body.appendChild(bar);

  const pipesLayer = L.layerGroup().addTo(map), regLayer = L.layerGroup().addTo(map);
  P(
    { name: 'Газопровод Уренгой — Помары — Ужгород', col: '#38bdf8', pts: P(P(66.25,76.75),P(65.9,74.2),P(65.53,72.51),P(65.1,69.0),P(64.4,66.2),P(63.8,63.5),P(63.3,60.2)) },
    { name: 'Нефтепровод Самотлор — Омск — Анжеро-Судженск', col: '#f59e0b', pts: P(P(61.13,76.75),P(60.95,76.55),P(61.25,73.4),P(60.5,71.2),P(58.2,68.26),P(57.15,65.53),P(56.1,69.5),P(55.0,73.37)) },
    { name: 'Транссибирская ж/д магистраль', col: '#a855f7', pts: P(P(56.84,60.6),P(57.15,65.53),P(56.12,69.48),P(55.0,73.37),P(55.35,78.36),P(55.03,82.92),P(56.08,86.03),P(56.2,90.5)) }
  ).forEach(r => {
    L.polyline(r.pts, { color: r.col, weight: 6, opacity: 0.18, lineJoin: 'round' }).addTo(pipesLayer);
    L.polyline(r.pts, { color: r.col, weight: 2.4, opacity: 0.95, dashArray: '8, 6', lineJoin: 'round', className: 'neon-pipe' }).bindTooltip(r.name, { sticky: true }).addTo(pipesLayer);
  });

  P(
    { name: 'ЯНАО', center: P(67.2, 75.5), pts: P(P(72.8,67.5),P(72.5,73.5),P(71.8,79.5),P(69.2,83.5),P(66.5,84.5),P(64.2,82.5),P(64.2,76.0),P(64.8,71.0),P(64.5,64.5),P(66.8,64.0),P(69.5,65.5)) },
    { name: 'ХМАО — ЮГРА', center: P(61.6, 72.5), pts: P(P(64.5,61.0),P(64.8,71.0),P(64.2,76.0),P(64.2,82.5),P(62.2,84.8),P(59.8,84.0),P(59.0,78.5),P(59.2,72.0),P(59.8,65.5),P(61.5,60.5)) },
    { name: 'ТЮМЕНСКАЯ ОБЛ.', center: P(57.4, 68.5), pts: P(P(59.8,64.5),P(59.2,72.0),P(58.5,74.8),P(56.2,71.5),P(55.4,69.0),P(55.8,64.8),P(57.8,63.2)) },
    { name: 'ТОМСКАЯ ОБЛ.', center: P(58.6, 82.5), pts: P(P(60.6,76.5),P(60.8,84.5),P(59.5,88.8),P(57.2,88.5),P(56.0,85.2),P(56.4,81.0),P(57.8,76.5)) },
    { name: 'ОМСКАЯ ОБЛ.', center: P(56.1, 73.4), pts: P(P(58.4,71.0),P(58.2,76.2),P(56.2,76.5),P(54.0,75.5),P(53.8,71.2),P(55.8,70.5)) },
    { name: 'НОВОСИБИРСКАЯ ОБЛ.', center: P(55.3, 79.6), pts: P(P(57.0,75.8),P(56.8,84.2),P(55.0,84.8),P(53.6,82.5),P(53.8,77.2),P(55.2,75.5)) },
    { name: 'КУЗБАСС', center: P(54.6, 87.2), pts: P(P(56.6,85.0),P(56.5,89.2),P(54.2,89.5),P(52.4,88.8),P(52.8,85.5),P(54.8,84.8)) },
    { name: 'АЛТАЙСКИЙ КРАЙ', center: P(52.2, 82.5), pts: P(P(54.2,78.5),P(54.0,85.2),P(51.8,86.2),P(50.6,82.0),P(51.5,78.2)) }
  ).forEach(r => {
    const poly = L.polygon(r.pts, { color: '#38bdf8', weight: 1.6, opacity: 0.75, fillColor: '#38bdf8', fillOpacity: 0.05 });
    poly.on('mouseover', () => poly.setStyle({ fillOpacity: 0.2, weight: 2.6, color: '#7dd3fc' }));
    poly.on('mouseout', () => poly.setStyle({ fillOpacity: 0.05, weight: 1.6, color: '#38bdf8' }));
    poly.addTo(regLayer);
    const badge = document.createElement('div'); badge.className = 'reg-badge'; badge.textContent = r.name;
    L.marker(r.center, { interactive: false, icon: L.divIcon({ className: '', html: badge.outerHTML }) }).addTo(regLayer);
  });

  let pipesOn = true, regOn = true;
  const btnPipes = document.createElement('button'); btnPipes.className = 'pro-btn'; btnPipes.textContent = '🛢️ Магистрали';
  btnPipes.onclick = () => { pipesOn = !pipesOn; pipesOn ? map.addLayer(pipesLayer) : map.removeLayer(pipesLayer); btnPipes.style.opacity = pipesOn ? '1' : '0.45'; };
  const btnReg = document.createElement('button'); btnReg.className = 'pro-btn'; btnReg.textContent = '🗺️ Регионы';
  btnReg.onclick = () => { regOn = !regOn; regOn ? map.addLayer(regLayer) : map.removeLayer(regLayer); btnReg.style.opacity = regOn ? '1' : '0.45'; };
  bar.appendChild(btnPipes); bar.appendChild(btnReg);

  const objList = document.createElement('div'); objList.className = 'obj-list'; cp.appendChild(objList);
  const box = document.createElement('div'); box.className = 'analytics-box';
  const kpiGrid = document.createElement('div'); kpiGrid.className = 'kpi-grid';
  P(P('kpiTotal','Всего','#38bdf8'),P('kpiAct','В работе','#10b981'),P('kpiRes','Резерв','#f59e0b')).forEach(([id,lbl,col]) => {
    const c = document.createElement('div'); c.className = 'kpi-card';
    const v = document.createElement('div'); v.className = 'kpi-val'; v.id = id; v.style.color = col; v.textContent = '0';
    const l = document.createElement('div'); l.className = 'kpi-lbl'; l.textContent = lbl;
    c.append(v, l); kpiGrid.appendChild(c);
  });
  const resCv = document.createElement('canvas'); resCv.id = 'resChart'; resCv.height = 140;
  box.append(kpiGrid, resCv); document.body.appendChild(box);

  let maxYear = 2026, playTimer = null;
  const tlBox = document.createElement('div');
  tlBox.style.cssText = 'position:absolute;bottom:20px;left:14px;z-index:1000;background:rgba(9,14,28,0.92);backdrop-filter:blur(12px);border:1px solid rgba(56,189,248,0.35);border-radius:10px;padding:7px 10px;display:flex;align-items:center;gap:7px;color:#e2e8f0;font-family:monospace;width:min(260px,calc(100vw - 300px));min-width:170px;';
  const tlPlay = document.createElement('button'); tlPlay.textContent = '▶';
  tlPlay.style.cssText = 'background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-weight:700;cursor:pointer;';
  const tlRange = document.createElement('input'); tlRange.type = 'range'; tlRange.min = 1950; tlRange.max = 2026; tlRange.value = 2026;
  tlRange.style.cssText = 'flex:1;accent-color:#38bdf8;cursor:pointer;';
  const tlVal = document.createElement('span'); tlVal.textContent = '2026';
  tlVal.style.cssText = 'font-size:12px;font-weight:700;color:#38bdf8;';
  tlBox.append(tlPlay, tlRange, tlVal); document.body.appendChild(tlBox);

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
  if (!categoryStyles['нерудные']) {
    categoryStyles['нерудные'] = { color: '#94a3b8', icon: '💎' };
    activeCategories.add('нерудные');
    const fl = document.getElementById('filtersList');
    if (fl) {
      const lbl = document.createElement('label'); lbl.className = 'filter-item';
      const cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = 'нерудные'; cb.checked = true;
      const ic = document.createElement('span'); ic.className = 'filter-icon'; ic.textContent = '💎';
      const tx = document.createElement('span'); tx.className = 'filter-label'; tx.textContent = 'нерудные';
      const cn = document.createElement('span'); cn.className = 'filter-count'; cn.textContent = '2';
      lbl.append(cb, ic, tx, cn); fl.appendChild(lbl);
    }
  }

  P(
    {"n":"Туганское","lat":56.6333,"lng":85.5167,"c":"нерудные","l":"Томская область, Томский район","r":"нерудные (известняк, доломит, пески)","d":"1956","s":"2022","a":"Да, разрабатывается","v":"Крупное (запасы кварц-каолиновых песков, известняка и доломита)","t":"Крупное комплексное месторождение нерудного сырья в 40 км от Томска."},
    {"n":"Яшкинское","lat":55.8667,"lng":85.4333,"c":"нерудные","l":"Кемеровская область — Кузбасс, Яшкинский район","r":"известняк, мрамор, доломит","d":"1948","s":"1954","a":"Да, разрабатывается","v":"Крупное (промышленные запасы карбонатных пород)","t":"Одно из главных месторождений известняка и цементного сырья в северо-западном Кузбассе."},
    {"n":"Самотлорское","lat":61.1333,"lng":76.7500,"c":"нефть","l":"ХМАО - Югра, Нижневартовский район","r":"нефть","d":"1965","s":"1969","a":"Да, разрабатывается","v":"Уникальное (начальные запасы свыше 7,1 млрд т нефти)","t":"Крупнейшее в России нефтяное месторождение в районе озера Самотлор."},
    {"n":"Приобское","lat":61.1833,"lng":71.2500,"c":"нефть","l":"ХМАО - Югра, Ханты-Мансийский район","r":"нефть","d":"1982","s":"1988","a":"Да, разрабатывается","v":"Уникальное (извлекаемые запасы около 2,4 млрд т нефти)","t":"Расположено в пойме реки Оби; одно из ведущих месторождений России по годовой добыче нефти."},
    {"n":"Фёдоровское","lat":61.4833,"lng":73.6833,"c":"нефть и газ","l":"ХМАО - Югра, Сургутский район","r":"нефть и газ","d":"1971","s":"1973","a":"Да, разрабатывается","v":"Уникальное (запасы около 1,8 млрд т нефти)","t":"Крупнейшее месторождение Сургутского нефтегазоносного района."},
    {"n":"Уренгойское","lat":66.2500,"lng":76.7500,"c":"газ","l":"ЯНАО, Пуровский район","r":"газ","d":"1966","s":"1978","a":"Да, разрабатывается","v":"Уникальное (начальные запасы свыше 10 трлн м³ газа)","t":"Одно из крупнейших газовых месторождений мира."},
    {"n":"Бачатское","lat":54.2833,"lng":86.1833,"c":"уголь","l":"Кемеровская область — Кузбасс, Беловский район","r":"уголь","d":"1851","s":"1949","a":"Да, разрабатывается","v":"Крупное (запасы свыше 300 млн т угля)","t":"Один из крупнейших угольных разрезов Кузнецкого бассейна."},
    {"n":"Корбалихинское","lat":51.1500,"lng":82.1833,"c":"полиметаллы","l":"Алтайский край, Змеиногорский район","r":"полиметаллы (медь, цинк, свинец, золото)","d":"1964","s":"2015","a":"Да, разрабатывается","v":"Крупное (крупнейшее месторождение полиметаллических руд в РФ)","t":"Богатое месторождение колчеданно-полиметаллических руд на Рудном Алтае."}
  ).forEach(d => {
    if (depositsData.some(x => x.n === d.n)) return;
    depositsData.push(d);
    const col = (categoryStyles[d.c] && categoryStyles[d.c].color) || '#38bdf8';
    const dot = document.createElement('div');
    dot.style.cssText = d.c === 'нерудные'
      ? 'width:15px;height:15px;border-radius:4px;transform:rotate(45deg);background:' + col + ';border:2px solid #fff;box-shadow:0 0 8px #38bdf8;'
      : 'width:15px;height:15px;border-radius:50%;background:' + col + ';border:2px solid #fff;box-shadow:0 0 8px ' + col + ';';
    const marker = L.marker(P(d.lat, d.lng), { icon: L.divIcon({ className: 'custom-marker', html: dot.outerHTML, iconSize: P(15, 15), iconAnchor: P(7, 7) }) });
    const card = document.createElement('div'); card.className = 'popup-card';
    const hd = document.createElement('div'); hd.className = 'popup-header'; hd.style.background = col; hd.textContent = d.n;
    const bd = document.createElement('div'); bd.className = 'popup-body';
    P(P('Ресурс: ', d.r), P('Расположение: ', d.l), P('Открыто: ', d.d + ' | Разработка: ' + d.s), P('Статус: ', d.a), P('Запасы: ', d.v)).forEach(([k, v]) => {
      const r = document.createElement('div'); r.className = 'popup-row';
      const st = document.createElement('strong'); st.textContent = k;
      r.append(st, document.createTextNode(v)); bd.appendChild(r);
    });
    const desc = document.createElement('div'); desc.className = 'popup-desc'; desc.textContent = d.t; bd.appendChild(desc);
    card.append(hd, bd); marker.bindPopup(card.outerHTML);
    allMarkers.push({ data: d, marker });
  });

  const siberiaContour = P(P(73.8,65.5),P(74.2,74.0),P(72.8,84.5),P(69.5,89.5),P(64.5,93.5),P(58.5,97.5),P(52.5,96.0),P(49.8,82.0),P(53.5,76.0),P(54.5,70.0),P(54.8,62.5),P(58.5,59.5),P(63.5,60.5),P(68.5,62.5),P(71.5,64.5));
  L.polygon(P(P(P(90,-180),P(90,180),P(-90,180),P(-90,-180)), siberiaContour), { color: '#38bdf8', weight: 2, fillColor: '#090e1c', fillOpacity: 0.72, interactive: false }).addTo(map);

  const zones = L.layerGroup().addTo(map);
  depositsData.forEach((d, i) => {
    const big = (d.v || '').toLowerCase().includes('крупн') || (d.v || '').toLowerCase().includes('уникал');
    const km = big ? 14 : 7, pts = P();
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2, h = Math.sin(i * 13 + k * 78) * 43758.5, j = 0.65 + (h - Math.floor(h)) * 0.65;
      pts.push(P(d.lat + Math.sin(a) * (km * j) / 111, d.lng + Math.cos(a) * (km * j) / (111 * Math.cos(d.lat * Math.PI / 180))));
    }
    const col = (categoryStyles[d.c] && categoryStyles[d.c].color) || '#38bdf8';
    const p = L.polygon(pts, { color: col, weight: 1.5, dashArray: '5,4', fillColor: col, fillOpacity: 0.16 });
    p.on('mouseover', () => p.setStyle({ fillOpacity: 0.38, weight: 2.5 }));
    p.on('mouseout', () => p.setStyle({ fillOpacity: 0.16, weight: 1.5 }));
    p.on('click', () => { const f = allMarkers.find(x => x.data.n === d.n); if (f) f.marker.openPopup(); });
    p.addTo(zones);
  });

  const m = document.createElement('div'); m.id = 'm3d';
  const mBox = document.createElement('div'); mBox.id = 'm3d-box';
  const t3d = document.createElement('div'); t3d.id = 't3d';
  const c3d = document.createElement('button'); c3d.id = 'c3d'; c3d.textContent = '✕ Закрыть 3D';
  const map3d = document.createElement('div'); map3d.id = 'map3d';
  mBox.append(t3d, c3d, map3d); m.appendChild(mBox); document.body.appendChild(m);
  const cnv = document.createElement('canvas'); cnv.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;';
  map3d.appendChild(cnv);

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
      faces.forEach(f => { ctx.beginPath(); f.forEach((idx, i) => i ? ctx.lineTo(...pts.at(idx)) : ctx.moveTo(...pts.at(idx))); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    };
    const sz = 76;
    drawBox(-sz, sz, 35, 68, -sz, sz, 'rgba(30,41,59,0.55)', '#475569');
    drawBox(-sz, sz, 5, 35, -sz, sz, curCol + '55', curCol);
    drawBox(-sz, sz, -42, 5, -sz, sz, 'rgba(100,116,139,0.28)', '#64748b');
    drawBox(-sz, sz, -64, -42, -sz, sz, 'rgba(34,197,94,0.24)', '#22c55e');
    drawBox(-26, 26, -69, -64, -22, 22, 'rgba(56,189,248,0.28)', '#38bdf8', 1.2);
    const legs = P(P(-12,-69,-12),P(12,-69,-12),P(12,-69,12),P(-12,-69,12)), tops = P(P(-3.5,-138,-3.5),P(3.5,-138,-3.5),P(3.5,-138,3.5),P(-3.5,-138,3.5));
    for (let i = 0; i < 4; i++) {
      const ni = (i + 1) % 4, p1 = proj(...legs.at(i)), p2 = proj(...tops.at(i)), p3 = proj(...tops.at(ni));
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(...p1); ctx.lineTo(...p2); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(...p2); ctx.lineTo(...p3); ctx.stroke();
    }
    const pTop = proj(0, -138, 0), pPipe = proj(0, 20, 0);
    ctx.strokeStyle = curCol; ctx.lineWidth = 2.5; ctx.setLineDash(P(4, 3)); ctx.beginPath(); ctx.moveTo(...pTop); ctx.lineTo(...pPipe); ctx.stroke(); ctx.setLineDash(P());
    P(P(-53,'Почва / тайга','#22c55e'),P(-19,'Осадочные породы','#94a3b8'),P(20,'Пласт: ' + curType,curCol),P(52,'Фундамент','#64748b')).forEach(([my, txt, col]) => {
      const rp = P(P(-sz,my,-sz),P(sz,my,-sz),P(sz,my,sz),P(-sz,my,sz)).map(p => proj(...p)).reduce((a, b) => b.at(0) > a.at(0) ? b : a);
      const rx = rp.at(0), ry = rp.at(1), lx2 = Math.min(w - 115, rx + 18);
      ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(lx2, ry); ctx.stroke();
      ctx.fillStyle = 'rgba(9,14,28,0.85)'; ctx.fillRect(lx2 + 3, ry - 9, 110, 16);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif'; ctx.fillText(txt.slice(0, 17), lx2 + 6, ry + 3);
    });
    anim3d = requestAnimationFrame(draw3DBlock);
  }
  c3d.onclick = () => { m.style.display = 'none'; cancelAnimationFrame(anim3d); };

  function createCardBanner(cat) {
    const c = (categoryStyles[cat] && categoryStyles[cat].color) || '#38bdf8';
    const cv = document.createElement('canvas'); cv.className = 'popup-img'; cv.width = 300; cv.height = 95;
    cv.style.cssText = 'width:100%;height:95px;border-radius:6px;margin-bottom:8px;border:1px solid rgba(56,189,248,0.35);display:block;background:#090e1c;';
    const g = cv.getContext('2d');
    g.strokeStyle = 'rgba(56,189,248,0.14)'; g.lineWidth = 1;
    for (let x = 30; x < 300; x += 45) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 95); g.stroke(); }
    for (let y = 24; y < 95; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(300, y); g.stroke(); }
    g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(134, 74); g.lineTo(150, 26); g.lineTo(166, 74); g.moveTo(139, 58); g.lineTo(161, 58); g.moveTo(144, 42); g.lineTo(156, 42); g.stroke();
    g.beginPath(); g.arc(150, 52, 24, 0, Math.PI * 2); g.globalAlpha = 0.18; g.fill(); g.globalAlpha = 1;
    g.font = 'bold 10px monospace'; g.fillText('// ' + cat.toUpperCase(), 10, 16);
    g.fillStyle = '#94a3b8'; g.font = '9px monospace'; g.fillText('СЕКТОР: ЗАПАДНАЯ СИБИРЬ', 10, 87);
    return cv;
  }

  let cmpList = P();
  const cmpModal = document.createElement('div');
  cmpModal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(5,9,20,0.92);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:14px;';
  const cmpCard = document.createElement('div');
  cmpCard.style.cssText = 'width:min(540px,95vw);background:#090e1c;border:1px solid #38bdf8;border-radius:12px;padding:16px;color:#e2e8f0;';
  const cmpHead = document.createElement('div');
  cmpHead.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:1px solid rgba(56,189,248,0.3);padding-bottom:8px;';
  const cmpTitle = document.createElement('span'); cmpTitle.style.cssText = 'color:#38bdf8;font-weight:700;font-size:13px;'; cmpTitle.textContent = '⚖️ СРАВНЕНИЕ ОБЪЕКТОВ';
  const closeCmp = document.createElement('button'); closeCmp.textContent = '✕';
  closeCmp.style.cssText = 'background:none;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:700;';
  const cmpBody = document.createElement('div'); cmpBody.style.cssText = 'font-size:12px;overflow-x:auto;';
  cmpHead.append(cmpTitle, closeCmp); cmpCard.append(cmpHead, cmpBody); cmpModal.appendChild(cmpCard); document.body.appendChild(cmpModal);
  closeCmp.onclick = () => { cmpModal.style.display = 'none'; cmpList = P(); };

  function showCompare(a, b) {
    const dist = Math.round(map.distance(P(a.lat, a.lng), P(b.lat, b.lng)) / 1000);
    cmpBody.innerHTML = '';
    const tbl = document.createElement('table'); tbl.style.cssText = 'width:100%;border-collapse:collapse;text-align:left;';
    P(P('Параметр', a.n, b.n), P('Ресурс', a.c, b.c), P('Район', a.l, b.l), P('Открыто', a.d + ' г.', b.d + ' г.'), P('Добыча с', a.s + ' г.', b.s + ' г.'), P('Статус', a.a, b.a), P('Запасы', a.v, b.v)).forEach(([k, v1, v2], idx) => {
      const tr = document.createElement('tr');
      if (idx > 0) tr.style.borderTop = '1px solid rgba(56,189,248,0.18)';
      P(k, v1, v2).forEach((txt, ci) => {
        const cell = document.createElement(idx === 0 ? 'th' : 'td');
        cell.style.padding = '7px 6px';
        cell.style.color = ci === 0 ? '#94a3b8' : (idx === 0 ? (ci === 1 ? '#38bdf8' : '#10b981') : '#e2e8f0');
        cell.textContent = txt; tr.appendChild(cell);
      });
      tbl.appendChild(tr);
    });
    const distDiv = document.createElement('div');
    distDiv.style.cssText = 'margin-top:12px;padding:8px;background:rgba(56,189,248,0.12);border-radius:6px;text-align:center;color:#38bdf8;font-family:monospace;';
    distDiv.textContent = 'РАССТОЯНИЕ МЕЖДУ ОБЪЕКТАМИ: ~' + dist + ' КМ';
    cmpBody.append(tbl, distDiv); cmpModal.style.display = 'flex';
  }

  map.on('popupopen', e => {
    const body = e.popup.getElement().querySelector('.popup-body'), title = e.popup.getElement().querySelector('.popup-header');
    if (!body) return;
    const name = title ? title.textContent.trim() : 'Месторождение', d = depositsData.find(x => x.n === name);
    if (!body.querySelector('.popup-img')) body.insertBefore(createCardBanner(d ? d.c : 'ресурс'), body.firstChild);
    if (!body.querySelector('.btn-3d')) {
      const btn = document.createElement('button'); btn.className = 'btn-3d'; btn.textContent = '🧊 3D-разрез пласта';
      btn.onclick = () => { curName = name; curType = d ? d.c : 'порода'; curCol = (d && categoryStyles[d.c] && categoryStyles[d.c].color) || '#38bdf8'; t3d.textContent = 'Гео-разрез 3D: ' + curName; m.style.display = 'flex'; cancelAnimationFrame(anim3d); draw3DBlock(); };
      body.appendChild(btn);
    }
    if (d && !body.querySelector('.btn-cmp')) {
      const cBtn = document.createElement('button'); cBtn.className = 'btn-cmp';
      cBtn.textContent = cmpList.length ? '⚖️ Сравнить с: ' + cmpList.at(0).n : '⚖️ Выбрать для сравнения';
      cBtn.style.cssText = 'display:block;width:100%;margin-top:6px;padding:7px;background:rgba(15,23,42,0.95);color:#38bdf8;border:1px solid #38bdf8;border-radius:6px;font-weight:600;font-size:11px;cursor:pointer;';
      cBtn.onclick = () => {
        if (cmpList.some(x => x.n === d.n)) return;
        cmpList.push(d);
        if (cmpList.length === 1) cBtn.textContent = '✓ Выбрано! Откройте 2-й объект';
        else { showCompare(cmpList.at(0), cmpList.at(1)); map.closePopup(); }
      };
      body.appendChild(cBtn);
    }
  });

  function enhancedUpdate() {
    const q = searchInput.value.trim().toLowerCase();
    clearSearchBtn.style.display = q ? 'block' : 'none';
    markersLayer.clearLayers(); objList.innerHTML = '';
    let total = 0, act = 0, res = 0; const catCounts = {};

    allMarkers.forEach(({ data, marker }) => {
      const isAct = data.a.toLowerCase().startsWith('да'), yr = parseInt(data.d, 10) || 1960;
      if (yr > maxYear || !activeCategories.has(data.c)) return;
      if (q && !(data.n + data.l + data.r + data.t).toLowerCase().includes(q)) return;

      markersLayer.addLayer(marker); total++; if (isAct) act++; else res++;
      catCounts[data.c] = (catCounts[data.c] || 0) + 1;

      const row = document.createElement('div'); row.className = 'obj-item';
      const sp1 = document.createElement('span'); sp1.textContent = data.n;
      const sp2 = document.createElement('span'); sp2.style.cssText = 'font-size:10px;opacity:0.7'; sp2.textContent = data.d;
      row.append(sp1, sp2);
      row.onclick = () => { map.flyTo(P(data.lat, data.lng), 8, { duration: 1.2 }); setTimeout(() => marker.openPopup(), 1250); };
      objList.appendChild(row);
    });

    statsText.textContent = 'АКТИВНО: ' + total + ' // ИЗ ' + depositsData.length;
    document.getElementById('kpiTotal').textContent = total;
    document.getElementById('kpiAct').textContent = act;
    document.getElementById('kpiRes').textContent = res;

    const ctx = resCv.getContext('2d'), w = resCv.width = 230, h = resCv.height = 140;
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
  enhancedUpdate();
})();
