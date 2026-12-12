(function() {
  const ph = document.createElement('script'); ph.src = 'photos.js?v=' + Date.now(); document.head.appendChild(ph);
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

  const pipesLayer = L.layerGroup().addTo(map);
  P(
    { name: 'Газопровод Уренгой — Помары — Ужгород', col: '#38bdf8', pts: P(P(66.25,76.75),P(65.9,74.2),P(65.53,72.51),P(65.1,69.0),P(64.4,66.2),P(63.8,63.5),P(63.3,60.2)) },
    { name: 'Нефтепровод Самотлор — Омск — Анжеро-Судженск', col: '#f59e0b', pts: P(P(61.13,76.75),P(60.95,76.55),P(61.25,73.4),P(60.5,71.2),P(58.2,68.26),P(57.15,65.53),P(56.1,69.5),P(55.0,73.37)) },
    { name: 'Транссибирская ж/д магистраль', col: '#a855f7', pts: P(P(56.84,60.6),P(57.15,65.53),P(56.12,69.48),P(55.0,73.37),P(55.35,78.36),P(55.03,82.92),P(56.08,86.03),P(56.2,90.5)) }
  ).forEach(r => {
    L.polyline(r.pts, { color: r.col, weight: 6, opacity: 0.18, lineJoin: 'round' }).addTo(pipesLayer);
    L.polyline(r.pts, { color: r.col, weight: 2.4, opacity: 0.95, dashArray: '8, 6', lineJoin: 'round', className: 'neon-pipe' }).bindTooltip(r.name, { sticky: true }).addTo(pipesLayer);
  });


  let pipesOn = true ;
  const btnPipes = document.createElement('button'); btnPipes.className = 'pro-btn'; btnPipes.textContent = '🛢️ Магистрали';
  btnPipes.onclick = () => { pipesOn = !pipesOn; pipesOn ? map.addLayer(pipesLayer) : map.removeLayer(pipesLayer); btnPipes.style.opacity = pipesOn ? '1' : '0.45'; };
  bar.appendChild(btnPipes);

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
  for (let i = depositsData.length - 1; i >= 0; i--) {
    if ((depositsData[i].l || '').toLowerCase().includes('красноярск')) depositsData.splice(i, 1);
  }
  for (let i = allMarkers.length - 1; i >= 0; i--) {
    if ((allMarkers[i].data.l || '').toLowerCase().includes('красноярск')) {
      markersLayer.removeLayer(allMarkers[i].marker);
      allMarkers.splice(i, 1);
    }
  }

     const siberiaContour = P(
    P(73.8,65.5), P(74.2,74.0), P(72.5,82.5), P(68.5,86.0),
    P(63.5,88.5), P(58.5,90.5), P(53.0,91.2), P(49.2,89.5),
    P(49.5,81.5), P(53.5,76.0), P(54.5,70.0), P(54.8,62.5),
    P(58.5,59.5), P(63.5,60.5), P(68.5,62.5), P(71.5,64.5)
  );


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

  let rotY = 0.65, rotX = 0.42, drag = false, lx = 0, ly = 0, anim3d = null, curCol = '#38bdf8', curType = '', curName = '', is3dPlant = false;
  cnv.onpointerdown = e => { drag = true; lx = e.clientX; ly = e.clientY; };
  window.onpointerup = () => drag = false;
  cnv.onpointermove = e => { if (!drag) return; rotY += (e.clientX - lx) * 0.01; rotX = Math.max(0.15, Math.min(1.1, rotX + (e.clientY - ly) * 0.01)); lx = e.clientX; ly = e.clientY; };

   function 
     draw3DBlock() {
         if (is3dPlant) {
      const faces = P(P(4,5,6,7), P(0,1,5,4), P(1,2,6,5), P(2,3,7,6), P(3,0,4,7), P(0,1,2,3));
      const box3d = (x1, x2, y1, y2, z1, z2, fill, stroke, lw = 1.2) => {
        const pts = P(P(x1,y1,z1),P(x2,y1,z1),P(x2,y1,z2),P(x1,y1,z2),P(x1,y2,z1),P(x2,y2,z1),P(x2,y2,z2),P(x1,y2,z2)).map(p => proj(...p));
        ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = lw;
        faces.forEach(f => {
          ctx.beginPath();
          f.forEach((idx, i) => i ? ctx.lineTo(...pts.at(idx)) : ctx.moveTo(...pts.at(idx)));
          ctx.closePath(); ctx.fill(); ctx.stroke();
        });
      };

      box3d(-95, 95, 18, 32, -75, 75, 'rgba(30,41,59,0.75)', '#475569');
      box3d(-82, -15, -24, 18, -48, 38, 'rgba(217,119,6,0.32)', '#f59e0b', 1.4);
      box3d(-2, 24, -74, 18, -32, -8, 'rgba(245,158,11,0.38)', '#fbbf24', 1.4);
      box3d(-2, 20, -62, 18, 12, 34, 'rgba(245,158,11,0.34)', '#fbbf24', 1.4);
      box3d(42, 74, -22, 18, -45, -15, 'rgba(56,189,248,0.28)', '#38bdf8');
      box3d(42, 74, -22, 18, 10, 40, 'rgba(56,189,248,0.28)', '#38bdf8');
      box3d(-45, 55, -36, -30, -2, 6, 'rgba(226,232,240,0.4)', '#e2e8f0');

      const labels = P(
        P(-48, -4, 0, 'Главный цех переработки', '#f59e0b'),
        P(11, -55, -20, 'Колонны / печи плавки', '#fbbf24'),
        P(58, -4, 25, 'Резервуарный / складской блок', '#38bdf8'),
        P(0, 25, 0, 'Промплощадка и эстакады', '#94a3b8')
      );
      let prevY = -999;
      labels.forEach(([lx, ly, lz, txt, col]) => {
        const pt = proj(lx, ly, lz);
        const cy = Math.max(pt.at(1), prevY + 36);
        prevY = cy;
        const ex = Math.min(w - 235, pt.at(0) + 75);
        ctx.strokeStyle = col; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(pt.at(0), pt.at(1)); ctx.lineTo(ex, cy); ctx.stroke();
        ctx.fillStyle = 'rgba(9,14,28,0.92)'; ctx.fillRect(ex + 4, cy - 13, 222, 26);
        ctx.strokeStyle = col; ctx.strokeRect(ex + 4, cy - 13, 222, 26);
        ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText(txt, ex + 10, cy + 4);
      });

      anim3d = requestAnimationFrame(draw3DBlock);
      return;
    }

    if (m.style.display !== 'flex') return;
    const w = cnv.width = cnv.offsetWidth, h = cnv.height = cnv.offsetHeight, ctx = cnv.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    if (!drag) rotY += 0.0035;

    const isDeep = /нефть|газ/i.test(curType);
    const layers = isDeep ? P(
      P(-72, -58, 'rgba(34,197,94,0.32)', '#22c55e', 'Почва и торфяники', '0 – 45 м', 'dots'),
      P(-58, -28, 'rgba(217,119,6,0.24)', '#d97706', 'Четвертичные пески', '45 – 650 м', 'sand'),
      P(-28, 12, 'rgba(100,116,139,0.34)', '#94a3b8', 'Глины и аргиллиты', '650 – 2150 м', 'lines'),
      P(12, 42, curCol + '66', curCol, 'Пласт: ' + curType, '2150 – 2680 м', 'ore'),
      P(42, 74, 'rgba(30,41,59,0.72)', '#475569', 'Палеозойский фундамент', 'глубже 2680 м', 'crack')
    ) : P(
      P(-72, -56, 'rgba(34,197,94,0.32)', '#22c55e', 'Почвенный покров', '0 – 25 м', 'dots'),
      P(-56, -24, 'rgba(217,119,6,0.24)', '#d97706', 'Суглинки и галечник', '25 – 140 м', 'sand'),
      P(-24, 10, 'rgba(100,116,139,0.34)', '#94a3b8', 'Осадочные песчаники', '140 – 310 м', 'lines'),
      P(10, 44, curCol + '66', curCol, 'Залежь: ' + curType, '310 – 480 м', 'ore'),
      P(44, 74, 'rgba(30,41,59,0.72)', '#475569', 'Кристаллический щит', 'глубже 480 м', 'crack')
    );

    const proj = (x, y, z) => {
      const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
      const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
      const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
      const s = 460 / (460 + z2);
      return P(w * 0.35 + x1 * s, h * 0.55 + y2 * s);
    };

    const sz = 78;
    const faces = P(P(4,5,6,7), P(0,1,5,4), P(1,2,6,5), P(2,3,7,6), P(3,0,4,7), P(0,1,2,3));

    layers.forEach(([y1, y2, fill, stroke, title, depth, tex], li) => {
      const pts = P(P(-sz,y1,-sz),P(sz,y1,-sz),P(sz,y1,sz),P(-sz,y1,sz),P(-sz,y2,-sz),P(sz,y2,-sz),P(sz,y2,sz),P(-sz,y2,sz)).map(p => proj(...p));
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = li === 3 ? 1.8 : 1.1;
      faces.forEach((f, fi) => {
        if (fi === 5 && li > 0) return;
        ctx.beginPath();
        f.forEach((idx, i) => i ? ctx.lineTo(...pts.at(idx)) : ctx.moveTo(...pts.at(idx)));
        ctx.closePath(); ctx.fill(); ctx.stroke();
      });

      const ym = (y1 + y2) / 2;
      ctx.strokeStyle = stroke; ctx.lineWidth = 0.8; ctx.globalAlpha = 0.45;
      for (let t = -55; t <= 55; t += 22) {
        const pA = proj(t, ym, sz), pB = proj(t + 8, ym + (tex === 'crack' ? 5 : 0), sz);
        ctx.beginPath(); ctx.moveTo(pA.at(0), pA.at(1)); ctx.lineTo(pB.at(0), pB.at(1)); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    });

    P(P(-55,-48),P(-48,52),P(52,-45),P(46,56),P(-35,44)).forEach(([tx, tz]) => {
      const b = proj(tx, -72, tz), top = proj(tx, -85, tz);
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(b.at(0), b.at(1)); ctx.lineTo(top.at(0), top.at(1)); ctx.stroke();
    });

    const p1 = proj(-26,-76,-22), p2 = proj(26,-76,-22), p3 = proj(26,-76,22), p4 = proj(-26,-76,22);
    ctx.fillStyle = 'rgba(56,189,248,0.35)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(p1.at(0),p1.at(1)); ctx.lineTo(p2.at(0),p2.at(1)); ctx.lineTo(p3.at(0),p3.at(1)); ctx.lineTo(p4.at(0),p4.at(1)); ctx.closePath(); ctx.fill(); ctx.stroke();

    const legs = P(P(-12,-76,-12),P(12,-76,-12),P(12,-76,12),P(-12,-76,12)), tops = P(P(-3.5,-144,-3.5),P(3.5,-144,-3.5),P(3.5,-144,3.5),P(-3.5,-144,3.5));
    for (let i = 0; i < 4; i++) {
      const ni = (i + 1) % 4, a = proj(...legs.at(i)), b = proj(...tops.at(i)), c = proj(...tops.at(ni));
      const m1 = proj(legs.at(i).at(0)*0.65, -110, legs.at(i).at(2)*0.65), m2 = proj(legs.at(ni).at(0)*0.65, -110, legs.at(ni).at(2)*0.65);
      ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(a.at(0),a.at(1)); ctx.lineTo(b.at(0),b.at(1)); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(b.at(0),b.at(1)); ctx.lineTo(c.at(0),c.at(1)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(m1.at(0),m1.at(1)); ctx.lineTo(m2.at(0),m2.at(1)); ctx.stroke();
    }

    const pTop = proj(0, -144, 0), pPipe = proj(0, 26, 0);
    ctx.strokeStyle = curCol; ctx.lineWidth = 2.8; ctx.setLineDash(P(5, 3));
    ctx.beginPath(); ctx.moveTo(pTop.at(0), pTop.at(1)); ctx.lineTo(pPipe.at(0), pPipe.at(1)); ctx.stroke(); ctx.setLineDash(P());
    ctx.fillStyle = curCol; ctx.beginPath(); ctx.arc(pPipe.at(0), pPipe.at(1), 4.5, 0, Math.PI * 2); ctx.fill();

      let prevY = -999;
    layers.forEach(([y1, y2, fill, stroke, title, depth]) => {
      const ym = (y1 + y2) / 2;
      const rp = P(P(-sz,ym,-sz),P(sz,ym,-sz),P(sz,ym,sz),P(-sz,ym,sz)).map(p => proj(...p)).reduce((a, b) => b.at(0) > a.at(0) ? b : a);
      const rx = rp.at(0), ry = rp.at(1);
      const cy = Math.max(ry, prevY + 44);
      prevY = cy;
      const lx2 = Math.min(w - 250, rx + 26);

      ctx.strokeStyle = stroke; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(lx2, cy); ctx.stroke();
      ctx.fillStyle = stroke; ctx.beginPath(); ctx.arc(rx, ry, 3.5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = 'rgba(9,14,28,0.92)'; ctx.fillRect(lx2 + 4, cy - 19, 238, 38);
      ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.strokeRect(lx2 + 4, cy - 19, 238, 38);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px sans-serif'; ctx.fillText(title.slice(0, 26), lx2 + 12, cy - 3);
      ctx.fillStyle = stroke; ctx.font = 'bold 12px monospace'; ctx.fillText('Глубина: ' + depth, lx2 + 12, cy + 13);
    });

    anim3d = requestAnimationFrame(draw3DBlock);
  }

  c3d.onclick = () => { m.style.display = 'none'; cancelAnimationFrame(anim3d); };
  const wikiBase = 'https://upload.' + 'wikimedia.org/wikipedia/commons/thumb/';
  const histPhotos = {
    'Самотлорское': wikiBase + 'a/a7/%D0%A4%D0%BE%D1%82%D0%BE_%D0%A1%D0%B0%D0%BC%D0%BE%D1%82%D0%BB%D0%BE%D1%80%D0%B0_%D1%81_%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85%D0%B0.jpg/640px-%D0%A4%D0%BE%D1%82%D0%BE_%D0%A1%D0%B0%D0%BC%D0%BE%D1%82%D0%BB%D0%BE%D1%80%D0%B0_%D1%81_%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85%D0%B0.jpg',
    'Уренгойское': wikiBase + '6/6b/%D0%A3%D1%80%D0%B5%D0%BD%D0%B3%D0%BE%D0%B9%D1%81%D0%BA%D0%B0%D1%8F_%D0%93%D0%A0%D0%AD%D0%A1.jpg/640px-%D0%A3%D1%80%D0%B5%D0%BD%D0%B3%D0%BE%D0%B9%D1%81%D0%BA%D0%B0%D1%8F_%D0%93%D0%A0%D0%AD%D0%A1.jpg',
    'Ямбургское': wikiBase + '4/4c/Jamburg_Ansicht.JPG/640px-Jamburg_Ansicht.JPG',
    'Бачатское': wikiBase + 'c/c5/BelAZ_75600.JPG/640px-BelAZ_75600.JPG',
    'Распадское': wikiBase + '8/87/Mining_in_Mezhdurechensk.jpg/640px-Mining_in_Mezhdurechensk.jpg'
  };

  function createCardBanner(d) {
    const cat = d ? d.c : 'ресурс';
    const yr = d ? d.d : '1960';
    const name = d ? d.n : '';
    const wrap = document.createElement('div');
    wrap.className = 'popup-img';
    wrap.style.cssText = 'position:relative;width:100%;height:115px;border-radius:6px;margin-bottom:8px;border:1px solid rgba(217,119,6,0.45);overflow:hidden;background:#1c1917;';

    const cv = document.createElement('canvas');
    cv.width = 300; cv.height = 115;
    cv.style.cssText = 'width:100%;height:100%;display:block;';
    const g = cv.getContext('2d');

    const grad = g.createLinearGradient(0, 0, 0, 115);
    grad.addColorStop(0, '#292524'); grad.addColorStop(0.65, '#1c1917'); grad.addColorStop(1, '#0c0a09');
    g.fillStyle = grad; g.fillRect(0, 0, 300, 115);

    g.fillStyle = 'rgba(217,119,6,0.12)';
    for (let i = 0; i < 180; i++) {
      g.fillRect((i * 73) % 300, (i * 41) % 115, 1.5, 1.5);
    }

    g.strokeStyle = '#d6d3d1'; g.fillStyle = '#a8a29e'; g.lineWidth = 1.8;
    if (/уголь|руд|металл|золот|неруд/i.test(cat)) {
      g.beginPath(); g.moveTo(45, 92); g.lineTo(105, 42); g.lineTo(155, 76); g.lineTo(205, 38); g.lineTo(265, 92); g.closePath();
      g.globalAlpha = 0.25; g.fill(); g.globalAlpha = 0.85; g.stroke();
      g.strokeRect(138, 66, 24, 14);
    } else if (/газ/i.test(cat)) {
      g.beginPath(); g.moveTo(50, 88); g.lineTo(250, 88); g.moveTo(85, 88); g.lineTo(85, 62); g.lineTo(215, 62); g.lineTo(215, 88); g.stroke();
      g.beginPath(); g.arc(150, 42, 12, 0, Math.PI * 2); g.globalAlpha = 0.4; g.fill(); g.globalAlpha = 1;
    } else {
      g.beginPath(); g.moveTo(132, 92); g.lineTo(150, 26); g.lineTo(168, 92); g.moveTo(138, 70); g.lineTo(162, 70); g.moveTo(143, 48); g.lineTo(157, 48); g.stroke();
      g.beginPath(); g.moveTo(65, 92); g.lineTo(65, 65); g.lineTo(95, 75); g.stroke();
    }

    g.strokeStyle = 'rgba(217,119,6,0.45)'; g.lineWidth = 1;
    g.strokeRect(6, 6, 288, 103);

    g.fillStyle = '#fbbf24'; g.font = 'bold 10px monospace';
    g.fillText('АРХИВ ЭКСПЕДИЦИИ // ' + yr + ' Г.', 14, 21);
    g.fillStyle = '#d6d3d1'; g.font = '9px monospace';
    g.fillText('ОБЪЕКТ: ' + name.toUpperCase().slice(0, 26), 14, 102);

    wrap.appendChild(cv);

    return wrap;
  }

  map.on('popupopen', e => {
    const body = e.popup.getElement().querySelector('.popup-body'), title = e.popup.getElement().querySelector('.popup-header');
    if (!body) return;
    const name = title ? title.textContent.trim() : 'Месторождение', d = depositsData.find(x => x.n === name);
    if (!body.querySelector('.popup-img')) body.insertBefore(createCardBanner(d), body.firstChild);
    if (!body.querySelector('.btn-3d')) {
      const btn = document.createElement('button'); btn.className = 'btn-3d'; btn.textContent = '🧊 3D-разрез пласта';
      btn.onclick = () => { curName = name; curType = d ? d.c : 'порода'; curCol = (d && categoryStyles[d.c] && categoryStyles[d.c].color) || '#38bdf8'; t3d.textContent = 'Гео-разрез 3D: ' + curName; m.style.display = 'flex'; cancelAnimationFrame(anim3d); draw3DBlock(); };
      body.appendChild(btn);
    }
    if (d && window.renderArchivePhoto) {
      const box = body.querySelector('.popup-img');
      const cv = box && box.querySelector('canvas');
      if (cv) window.renderArchivePhoto(cv.getContext('2d'), d);
    }

  });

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
   if (!body.querySelector('.popup-img')) body.insertBefore(createCardBanner(d), body.firstChild);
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
    const groupRules = {
    all: () => true,
    fuel: c => /нефть|газ|уголь|торф/i.test(c),
    metal: c => /руд|металл|золот|ртуть|желез|марган|нефелин/i.test(c),
    nonmetal: c => /неруд|известняк|мрамор|доломит|пес|соль|глина/i.test(c)
  };

  const grpWrap = document.createElement('div');
  grpWrap.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:8px 14px 4px;';

  P(
    P('all', 'Все классы'),
    P('fuel', '🔥 Горючие'),
    P('metal', '⚙️ Металлические'),
    P('nonmetal', '💎 Неметаллические')
  ).forEach(([key, label]) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'padding:5px 4px;font-size:10px;font-weight:700;border-radius:6px;cursor:pointer;background:rgba(15,23,42,0.94);color:#e2e8f0;border:1px solid rgba(56,189,248,0.3);transition:0.2s;';
    if (key === 'all') { b.style.borderColor = '#38bdf8'; b.style.color = '#38bdf8'; }

    b.onclick = () => {
      grpWrap.querySelectorAll('button').forEach(x => { x.style.borderColor = 'rgba(56,189,248,0.3)'; x.style.color = '#e2e8f0'; });
      b.style.borderColor = '#38bdf8'; b.style.color = '#38bdf8';

      activeCategories.clear();
      document.querySelectorAll('#filtersList input').forEach(cb => {
        const ok = groupRules[key](cb.value);
        cb.checked = ok;
        if (ok) activeCategories.add(cb.value);
      });
      enhancedUpdate();
    };
    grpWrap.appendChild(b);
  });

  const fa = document.querySelector('.filter-actions');
  if (fa) cp.insertBefore(grpWrap, fa);
    const geoModal = document.createElement('div');
  geoModal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(5,9,20,0.92);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:14px;';
  const geoCard = document.createElement('div');
  geoCard.style.cssText = 'width:min(580px,96vw);background:#090e1c;border:1px solid #10b981;border-radius:12px;padding:16px;color:#e2e8f0;box-shadow:0 0 35px rgba(16,185,129,0.25);';
  const geoHead = document.createElement('div');
  geoHead.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px solid rgba(16,185,129,0.3);padding-bottom:8px;';
  const geoTitle = document.createElement('span');
  geoTitle.style.cssText = 'color:#10b981;font-weight:700;font-size:13px;';
  const closeGeo = document.createElement('button');
  closeGeo.textContent = '✕';
  closeGeo.style.cssText = 'background:none;border:1px solid #10b981;color:#10b981;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:700;';
  closeGeo.onclick = () => { geoModal.style.display = 'none'; };

  const geoBody = document.createElement('div');
  geoBody.style.cssText = 'display:grid;grid-template-columns:1.1fr 1fr;gap:12px;align-items:center;';
  const logCv = document.createElement('canvas');
  logCv.width = 270; logCv.height = 240;
  logCv.style.cssText = 'width:100%;height:240px;background:#050914;border:1px solid rgba(16,185,129,0.3);border-radius:8px;';
  const geoSpecs = document.createElement('div');
  geoSpecs.style.cssText = 'font-size:12px;line-height:1.5;';

  geoHead.append(geoTitle, closeGeo);
  geoBody.append(logCv, geoSpecs);
  geoCard.append(geoHead, geoBody);
  geoModal.appendChild(geoCard);
  document.body.appendChild(geoModal);

  function openGeoPassport(d) {
    geoTitle.textContent = '🔬 КАРОТАЖ И ПАСПОРТ КЕРНА: ' + d.n.toUpperCase();
    const cat = (d.c || '').toLowerCase();
    const isHydro = /нефть|газ/i.test(cat);
    const seed = d.n.split('').reduce((a, c) => a + c.charCodeAt(0), 0);

    const topD = isHydro ? 2100 + (seed % 450) : 140 + (seed % 210);
    const botD = topD + (isHydro ? 45 + (seed % 40) : 25 + (seed % 35));
    const press = isHydro ? (topD * 0.0102).toFixed(1) + ' МПа' : (topD * 0.024).toFixed(1) + ' МПа';
    const temp = isHydro ? Math.round(28 + topD * 0.031) + ' °C' : Math.round(8 + topD * 0.022) + ' °C';

    let params = P(
      P('Свита / горизонт', isHydro ? 'Юрско-меловой комплекс (J-K)' : 'Палеозойский складчатый пояс'),
      P('Кровля – подошва', topD + ' – ' + botD + ' м'),
      P('Пластовое давление', press),
      P('Температура пласта', temp)
    );

    if (cat.includes('газ') && !cat.includes('нефть')) {
      params.push(P('Содержание метана (CH₄)', (94.5 + (seed % 45) / 10).toFixed(1) + ' %'));
      params.push(P('Пористость коллектора', (18 + (seed % 8)) + ' %'));
    } else if (cat.includes('нефть')) {
      params.push(P('Плотность нефти', (835 + (seed % 45)) + ' кг/м³'));
      params.push(P('Проницаемость керна', (120 + (seed % 240)) + ' мД'));
    } else if (cat.includes('уголь')) {
      params.push(P('Калорийность (Q)', (5800 + (seed % 1100)) + ' ккал/кг'));
      params.push(P('Зольность пласта', (11 + (seed % 9)) + ' %'));
    } else {
      params.push(P('Содержание полезн. комп.', (38 + (seed % 26)) + ' %'));
      params.push(P('Крепость по Протодьяконову', 'f = ' + (8 + (seed % 7))));
    }

    geoSpecs.innerHTML = '';
    params.forEach(([k, v]) => {
      const row = document.createElement('div');
      row.style.cssText = 'padding:5px 0;border-bottom:1px solid rgba(56,189,248,0.16);';
      const lbl = document.createElement('div');
      lbl.style.cssText = 'color:#94a3b8;font-size:10px;';
      lbl.textContent = k;
      const val = document.createElement('div');
      val.style.cssText = 'color:#f8fafc;font-weight:700;font-family:monospace;';
      val.textContent = v;
      row.append(lbl, val);
      geoSpecs.appendChild(row);
    });

    const ctx = logCv.getContext('2d'), w = 270, h = 240;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(56,189,248,0.12)'; ctx.lineWidth = 1;
    for (let x = 35; x < w; x += 45) { ctx.beginPath(); ctx.moveTo(x, 22); ctx.lineTo(x, h - 10); ctx.stroke(); }
    for (let y = 30; y < h; y += 30) { ctx.beginPath(); ctx.moveTo(35, y); ctx.lineTo(w - 10, y); ctx.stroke(); }

    ctx.fillStyle = 'rgba(16,185,129,0.22)';
    ctx.fillRect(35, 115, w - 45, 42);
    ctx.strokeStyle = '#10b981'; ctx.strokeRect(35, 115, w - 45, 42);

    ctx.font = 'bold 9px monospace';
    ctx.fillStyle = '#38bdf8'; ctx.fillText('ГК (гамма)', 42, 14);
    ctx.fillStyle = '#f59e0b'; ctx.fillText('КС (сопр.)', 118, 14);
    ctx.fillStyle = '#10b981'; ctx.fillText('Пористость', 194, 14);

    ctx.fillStyle = '#94a3b8';
    ctx.fillText(topD + 'м', 4, 120);
    ctx.fillText(botD + 'м', 4, 156);

    const drawCurve = (baseX, amp, col, inZoneShift) => {
      ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let y = 24; y <= h - 12; y += 4) {
        const inZone = y >= 115 && y <= 157;
        const shift = inZone ? inZoneShift : 0;
        const x = baseX + shift + Math.sin(y * 0.14 + seed) * amp + Math.cos(y * 0.31) * (amp * 0.45);
        y === 24 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    drawCurve(72, 12, '#38bdf8', -16);
    drawCurve(148, 14, '#f59e0b', 28);
    drawCurve(218, 10, '#10b981', 18);

    geoModal.style.display = 'flex';
  }

  map.on('popupopen', e => {
    const body = e.popup.getElement().querySelector('.popup-body');
    const title = e.popup.getElement().querySelector('.popup-header');
    if (!body || body.querySelector('.btn-geo')) return;
    const name = title ? title.textContent.trim() : '';
    const d = depositsData.find(x => x.n === name);
    if (!d) return;

    const gBtn = document.createElement('button');
    gBtn.className = 'btn-geo';
    gBtn.textContent = '🔬 Гео-паспорт и каротаж';
    gBtn.style.cssText = 'display:block;width:100%;margin-top:6px;padding:7px;background:rgba(16,185,129,0.16);color:#10b981;border:1px solid #10b981;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;';
    gBtn.onclick = () => openGeoPassport(d);
    body.appendChild(gBtn);
  });
  const cryoModal = document.createElement('div');
  cryoModal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(5,9,20,0.92);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:14px;';
  const cryoCard = document.createElement('div');
  cryoCard.style.cssText = 'width:min(580px,96vw);background:#090e1c;border:1px solid #38bdf8;border-radius:12px;padding:16px;color:#e2e8f0;box-shadow:0 0 35px rgba(56,189,248,0.25);';

  const cryoHead = document.createElement('div');
  cryoHead.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:1px solid rgba(56,189,248,0.3);padding-bottom:8px;';
  const cryoTitle = document.createElement('span');
  cryoTitle.style.cssText = 'color:#38bdf8;font-weight:700;font-size:13px;';
  const closeCryo = document.createElement('button');
  closeCryo.textContent = '✕';
  closeCryo.style.cssText = 'background:none;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:700;';
  closeCryo.onclick = () => { cryoModal.style.display = 'none'; };

  const cryoBody = document.createElement('div');
  cryoBody.style.cssText = 'display:grid;grid-template-columns:1.15fr 1fr;gap:12px;align-items:center;';
  const cryoCv = document.createElement('canvas');
  cryoCv.width = 280; cryoCv.height = 230;
  cryoCv.style.cssText = 'width:100%;height:230px;background:#050914;border:1px solid rgba(56,189,248,0.3);border-radius:8px;display:block;';
  const cryoSpecs = document.createElement('div');
  cryoSpecs.style.cssText = 'font-size:12px;line-height:1.45;';

  cryoHead.append(cryoTitle, closeCryo);
  cryoBody.append(cryoCv, cryoSpecs);
  cryoCard.append(cryoHead, cryoBody);
  cryoModal.appendChild(cryoCard);
  document.body.appendChild(cryoModal);

  function openCurrentCryo(d) {
    cryoTitle.textContent = '🧊 ВЕЧНАЯ МЕРЗЛОТА (ТЕКУЩЕЕ СОСТОЯНИЕ): ' + d.n.toUpperCase();
    const seed = d.n.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const isCont = d.lat >= 65.1;
    const isDisc = d.lat >= 62.2 && d.lat < 65.1;

    let zoneName = 'Сезонное промерзание (мерзлота отсутствует)';
    let thick = '0 м (талые грунты)';
    let groundTemp = '+' + (1.2 + (seed % 25) / 10).toFixed(1) + ' °C';
    let activeLayer = '1.8 – 2.5 м (зимой)';
    let iceContent = 'Отсутствует';
    let tech = 'Стандартные свайные фундаменты';

    if (isCont) {
      const m = Math.round(310 + (d.lat - 65.1) * 35 + (seed % 30));
      zoneName = 'Сплошная вечная мерзлота';
      thick = m + ' м';
      groundTemp = '-' + (4.2 + (d.lat - 65) * 0.65).toFixed(1) + ' °C';
      activeLayer = (0.7 + (seed % 5) / 10).toFixed(1) + ' м (летом)';
      iceContent = (35 + (seed % 20)) + ' % (высокольдистая)';
      tech = 'Термостабилизаторы СОУ + теплоизоляция НКТ';
    } else if (isDisc) {
      const m = Math.round(65 + (d.lat - 62.2) * 45 + (seed % 25));
      zoneName = 'Прерывистая / островная мерзлота';
      thick = m + ' м (с таликами)';
      groundTemp = '-' + (0.6 + (d.lat - 62.2) * 0.8).toFixed(1) + ' °C';
      activeLayer = (1.4 + (seed % 7) / 10).toFixed(1) + ' м (летом)';
      iceContent = (18 + (seed % 15)) + ' % (среднельдистая)';
      tech = 'Свайное поле с охлаждающими установками';
    }

    const rows = P(
      P('Криологическая зона', zoneName),
      P('Мощность мерзлоты (ММП)', thick),
      P('Температура грунта', groundTemp),
      P('Сезонный слой (СТС)', activeLayer),
      P('Льдистость породы', iceContent),
      P('Инженерная защита', tech)
    );

    cryoSpecs.innerHTML = '';
    rows.forEach(([k, v]) => {
      const row = document.createElement('div');
      row.style.cssText = 'padding:5px 0;border-bottom:1px solid rgba(56,189,248,0.16);';
      const lbl = document.createElement('div');
      lbl.style.cssText = 'color:#94a3b8;font-size:10px;';
      lbl.textContent = k;
      const val = document.createElement('div');
      val.style.cssText = 'color:#f8fafc;font-weight:700;font-family:monospace;font-size:11px;';
      val.textContent = v;
      row.append(lbl, val);
      cryoSpecs.appendChild(row);
    });

    const ctx = cryoCv.getContext('2d'), w = 280, h = 230;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, 46);

    if (isCont || isDisc) {
      ctx.fillStyle = '#451a03';
      ctx.fillRect(0, 46, w, 24);

      const iceGrad = ctx.createLinearGradient(0, 70, 0, h - 28);
      iceGrad.addColorStop(0, isCont ? '#0284c7' : '#0369a1');
      iceGrad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = iceGrad;
      ctx.fillRect(0, 70, w, h - 98);

      ctx.fillStyle = 'rgba(224,242,254,0.35)';
      P(65, 195, 240).forEach(wx => {
        ctx.beginPath();
        ctx.moveTo(wx - 10, 70); ctx.lineTo(wx + 10, 70); ctx.lineTo(wx, 118);
        ctx.closePath(); ctx.fill();
      });

      if (isDisc) {
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.ellipse(215, 125, 38, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fbbf24'; ctx.font = '9px monospace';
        ctx.fillText('Талик', 201, 128);
      }

      ctx.fillStyle = '#292524';
      ctx.fillRect(0, h - 28, w, 28);
    } else {
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(0, 46, w, 26);
      ctx.fillStyle = '#292524';
      ctx.fillRect(0, 72, w, h - 72);
    }

    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(134, 22, 12, h - 22);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
    ctx.strokeRect(131, 22, 18, h - 48);

    if (isCont || isDisc) {
      P(92, 188).forEach(sx => {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(sx - 4, 32, 8, 145);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(sx + 7, 16); ctx.lineTo(sx + 7, 175); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(sx + 3, 12, 8, 7);
      });
    }

    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(75, 28, 130, 6);

    ctx.font = 'bold 9px monospace';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(isCont || isDisc ? 'СТС (талый): ' + activeLayer : 'Промерзание: ' + activeLayer, 8, 61);

    ctx.fillStyle = '#e0f2fe';
    ctx.fillText(isCont || isDisc ? 'ММП: ' + thick + ' (' + groundTemp + ')' : 'Талый грунт (' + groundTemp + ')', 8, 92);

    if (isCont || isDisc) {
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('СОУ (охлаждение)', 16, 22);
    }

    cryoModal.style.display = 'flex';
  }

  map.on('popupopen', e => {
    const body = e.popup.getElement().querySelector('.popup-body');
    const title = e.popup.getElement().querySelector('.popup-header');
    if (!body || body.querySelector('.btn-cryo')) return;
    const name = title ? title.textContent.trim() : '';
    const d = depositsData.find(x => x.n === name);
    if (!d) return;

    const cBtn = document.createElement('button');
    cBtn.className = 'btn-cryo';
    cBtn.textContent = '🧊 Вечная мерзлота';
    cBtn.style.cssText = 'display:block;width:100%;margin-top:6px;padding:7px;background:rgba(56,189,248,0.14);color:#38bdf8;border:1px solid #38bdf8;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;';
    cBtn.onclick = () => openCurrentCryo(d);
    body.appendChild(cBtn);
  });
  const plantsLayer = L.layerGroup().addTo(map);

  const plantsData = P(
    { n: 'Омский НПЗ', lat: 55.065, lng: 73.245, t: 'Нефтепереработка', r: 'Нефть (Приобье, Самотлор)', cap: '22,2 млн т/год', d: 'Один из самых современных и крупных нефтеперерабатывающих заводов России.' },
    { n: 'ЗапСибНефтехим (Тобольск)', lat: 58.265, lng: 68.485, t: 'Нефтегазохимия', r: 'ШФЛУ, попутный нефтяной газ', cap: '2,5 млн т полимеров/год', d: 'Крупнейший нефтехимический комплекс России по переработке побочных продуктов нефтегазодобычи.' },
    { n: 'Сургутский ЗСК', lat: 61.265, lng: 73.120, t: 'Газопереработка', r: 'Газовый конденсат (ЯНАО, ХМАО)', cap: '12 млн т/год', d: 'Завод по стабилизации газового конденсата с месторождений Надым-Пур-Тазовского региона.' },
    { n: 'Антипинский НПЗ (Тюмень)', lat: 57.115, lng: 65.745, t: 'Нефтепереработка', r: 'Нефть Западной Сибири', cap: '7,5 млн т/год', d: 'Крупный промышленный нефтеперерабатывающий комплекс на юге Тюменской области.' },
    { n: 'Томскнефтехим', lat: 56.555, lng: 85.125, t: 'Нефтехимия', r: 'Этан, пропан-бутан, ПНГ', cap: '700 тыс. т полимеров/год', d: 'Ведущее предприятие по производству полипропилена и полиэтилена в Сибири.' },
    { n: 'ЕВРАЗ ЗСМК (Новокузнецк)', lat: 53.885, lng: 87.245, t: 'Чёрная металлургия', r: 'Коксующийся уголь, железная руда', cap: '7,7 млн т стали/год', d: 'Крупнейший металлургический комбинат Сибири, работающий на сырье Кузбасса и Горной Шории.' },
    { n: 'Кузнецкие ферросплавы', lat: 53.795, lng: 87.215, t: 'Ферросплавы', r: 'Марганцевые и железные руды', cap: '600 тыс. т/год', d: 'Один из главных производителей ферросилиция для металлургии России.' },
    { n: 'Беловский цинковый завод', lat: 54.415, lng: 86.295, t: 'Цветная металлургия', r: 'Полиметаллические руды (цинк, свинец)', cap: 'Переработка руд Алтая', d: 'Старейшее предприятие цветной металлургии Кузбасса по переработке полиметаллов.' },
    { n: 'Новосибирский аффинажный завод', lat: 55.015, lng: 82.965, t: 'Цветные и драгметаллы', r: 'Золото, серебро, платиноиды', cap: 'Аффинаж драгметаллов', d: 'Специализированный завод по очистке и выпуску слитков драгоценных металлов Сибири.' },
    { n: 'Яшкинский цементный завод', lat: 55.875, lng: 85.415, t: 'Стройматериалы', r: 'Известняк, глина, доломит', cap: '1,1 млн т цемента/год', d: 'Крупный завод по переработке нерудного карбонатного сырья Кузбасса.' }
  );

  plantsData.forEach(p => {
    const badge = document.createElement('div');
    badge.style.cssText = 'width:22px;height:22px;border-radius:5px;background:#0f172a;border:2px solid #f59e0b;box-shadow:0 0 10px rgba(245,158,11,0.7);display:flex;align-items:center;justify-content:center;font-size:12px;';
    badge.textContent = '🏭';

    const marker = L.marker(P(p.lat, p.lng), {
      icon: L.divIcon({ className: '', html: badge.outerHTML, iconSize: P(22, 22), iconAnchor: P(11, 11) })
    });

    const card = document.createElement('div'); card.className = 'popup-card';
    const hd = document.createElement('div'); hd.className = 'popup-header'; hd.style.background = '#d97706'; hd.textContent = '🏭 ' + p.n;
    const bd = document.createElement('div'); bd.className = 'popup-body';

    P(
      P('Отрасль: ', p.t),
      P('Перерабатываемое сырьё: ', p.r),
      P('Мощность: ', p.cap),
      P('Координаты: ', p.lat.toFixed(2) + '° с.ш., ' + p.lng.toFixed(2) + '° в.д.')
    ).forEach(([k, v]) => {
      const row = document.createElement('div'); row.className = 'popup-row';
      const st = document.createElement('strong'); st.style.color = '#fbbf24'; st.textContent = k;
      row.append(st, document.createTextNode(v));
      bd.appendChild(row);
    });

    const desc = document.createElement('div'); desc.className = 'popup-desc'; desc.textContent = p.d;
    bd.appendChild(desc); card.append(hd, bd);
    marker.bindPopup(card.outerHTML);
    marker.addTo(plantsLayer);
  });

  let plantsOn = true;
  const btnPlants = document.createElement('button');
  btnPlants.className = 'pro-btn';
  btnPlants.textContent = '🏭 Заводы';
  btnPlants.onclick = () => {
    plantsOn = !plantsOn;
    plantsOn ? map.addLayer(plantsLayer) : map.removeLayer(plantsLayer);
    btnPlants.style.opacity = plantsOn ? '1' : '0.45';
  };
  bar.appendChild(btnPlants);

  const info3d = document.createElement('div');
  info3d.id = 'info3d';
  info3d.style.cssText = 'position:absolute;bottom:14px;left:14px;z-index:20;width:min(310px,85vw);background:rgba(9,14,28,0.92);border:1px solid rgba(56,189,248,0.45);border-left:3px solid #38bdf8;border-radius:8px;padding:10px 12px;color:#e2e8f0;font-size:11px;line-height:1.45;backdrop-filter:blur(8px);';
  document.getElementById('m3d-box').appendChild(info3d);

  function fill3DInfo(obj) {
    if (!obj) return;
    if (obj.isPlant) {
      info3d.style.borderLeftColor = '#f59e0b';
      info3d.innerHTML =
        '<div style="color:#fbbf24;font-weight:700;margin-bottom:4px;">🏭 ПАСПОРТ ПЕРЕРАБОТКИ</div>' +
        '<div><strong>Отрасль:</strong> ' + obj.t + '</div>' +
        '<div><strong>Сырьё:</strong> ' + obj.r + '</div>' +
        '<div><strong>Мощность:</strong> ' + obj.cap + '</div>' +
        '<div><strong>Технология:</strong> Глубокая переработка и выпуск товарной продукции</div>';
      return;
    }
    const cat = (obj.c || '').toLowerCase();
    const isHydro = /нефть|газ/i.test(cat);
    const seed = obj.n.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const age = isHydro ? 'Юрско-меловой (145–66 млн лет)' : 'Палеозойский (350–250 млн лет)';
    const rock = cat.includes('газ') ? 'Песчаники и алевролиты (сеноман)' : (cat.includes('нефть') ? 'Аргиллиты и песчаники (баженовская/тюменская свита)' : (cat.includes('уголь') ? 'Угленосные алевролиты и аргиллиты' : 'Скарновые и магматические породы'));
    const method = isHydro ? 'Кустовое наклонно-направленное бурение' : (cat.includes('уголь') ? 'Открытый карьерный / шахтный способ' : 'Карьерная и подземная выемка');
    const kin = isHydro ? (32 + (seed % 18)) + ' %' : (78 + (seed % 14)) + ' %';

    info3d.style.borderLeftColor = curCol;
    info3d.innerHTML =
      '<div style="color:#38bdf8;font-weight:700;margin-bottom:4px;">📋 ГЕОЛОГО-ПРОМЫСЛОВАЯ СВОДКА</div>' +
      '<div><strong>Возраст пород:</strong> ' + age + '</div>' +
      '<div><strong>Коллектор / руда:</strong> ' + rock + '</div>' +
      '<div><strong>Способ добычи:</strong> ' + method + '</div>' +
      '<div><strong>Коэф. извлечения:</strong> ' + kin + ' | <strong>Район:</strong> ' + (obj.l || '').split(',')[0] + '</div>';
  }

  map.on('popupopen', e => {
    const popupEl = e.popup.getElement();
    const body = popupEl.querySelector('.popup-body');
    const title = popupEl.querySelector('.popup-header');
    if (!body || !title) return;

    const rawTitle = title.textContent.replace('🏭', '').trim();
    const plant = plantsData.find(x => x.n === rawTitle);

    if (plant) {
      const box = body.querySelector('.popup-img');
      const cv = box && box.querySelector('canvas');
      if (cv && window.renderArchivePhoto) {
        window.renderArchivePhoto(cv.getContext('2d'), Object.assign({ isPlant: true }, plant));
      }
      const oldBtn = body.querySelector('.btn-3d');
      if (oldBtn) {
        oldBtn.textContent = '🏭 3D-схема промкомплекса';
        oldBtn.style.background = 'linear-gradient(90deg, #b45309, #f59e0b)';
        oldBtn.onclick = () => {
          curName = plant.n; curType = plant.t; curCol = '#f59e0b'; is3dPlant = true;
          t3d.textContent = 'Промкомплекс 3D: ' + plant.n;
          fill3DInfo(Object.assign({ isPlant: true }, plant));
          m.style.display = 'flex'; cancelAnimationFrame(anim3d); draw3DBlock();
        };
      }
      return;
    }

    const dep = depositsData.find(x => x.n === rawTitle);
    const btn3d = body.querySelector('.btn-3d');
    if (dep && btn3d) {
      btn3d.onclick = () => {
       curName = dep.n; curType = dep.c; is3dPlant = false;
        curCol = (categoryStyles[dep.c] && categoryStyles[dep.c].color) || '#38bdf8';
        t3d.textContent = 'Гео-разрез 3D: ' + dep.n;
        fill3DInfo(dep);
        m.style.display = 'flex'; cancelAnimationFrame(anim3d); draw3DBlock();
      };
    }
  });
  const depUpd = document.createElement('script');
  depUpd.src = 'deposits_update.js?v=' + Date.now();
  document.head.appendChild(depUpd);
  const bigModStyle = document.createElement('style');
  bigModStyle.textContent = '#m3d-box ~ div > div { width: min(820px, 96vw) !important; padding: 20px !important; }';
  document.head.appendChild(bigModStyle);
  if (typeof logCv !== 'undefined') { logCv.style.height = '340px'; }
  if (typeof cryoCv !== 'undefined') { cryoCv.style.height = '330px'; }
  if (typeof tlBox !== 'undefined') {
    tlBox.style.display = 'none';
    maxYear = 2026;
    if (window.updateMap) window.updateMap();
  }

})();
