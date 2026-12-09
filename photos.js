(function() {
  window.renderArchivePhoto = function(g, d) {
      if (d.isPlant) {
      const skyP = g.createLinearGradient(0, 0, 0, 75);
      skyP.addColorStop(0, '#0f172a'); skyP.addColorStop(1, '#451a03');
      g.fillStyle = skyP; g.fillRect(0, 0, 300, 115);

      g.fillStyle = '#1c1917'; g.fillRect(0, 75, 300, 40);
      g.fillStyle = '#334155'; g.strokeStyle = '#f59e0b'; g.lineWidth = 1.4;
      g.fillRect(28, 56, 75, 22); g.strokeRect(28, 56, 75, 22);

     Array.of(125, 148, 172).forEach((cx, i) => {

        const ch = 46 - i * 6;
        g.fillStyle = '#475569'; g.fillRect(cx, 78 - ch, 12, ch);
        g.strokeStyle = '#fbbf24'; g.strokeRect(cx, 78 - ch, 12, ch);
      });

      Array.of(210, 242).forEach(rx => {

        g.fillStyle = '#64748b'; g.fillRect(rx, 62, 24, 16);
        g.strokeStyle = '#cbd5e1'; g.strokeRect(rx, 62, 24, 16);
      });

      g.strokeStyle = '#f59e0b'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(15, 64); g.lineTo(285, 64); g.stroke();

      g.fillStyle = 'rgba(12,10,9,0.85)'; g.fillRect(8, 8, 195, 16);
      g.fillStyle = '#fbbf24'; g.font = 'bold 9px monospace';
      g.fillText('ПРОМКОМПЛЕКС // ' + (d.t || '').toUpperCase(), 13, 19);

      g.fillStyle = 'rgba(12,10,9,0.85)'; g.fillRect(8, 93, 284, 16);
      g.fillStyle = '#e7e5e4'; g.font = '9px monospace';
      g.fillText('МОЩНОСТЬ: ' + (d.cap || '—') + ' // ' + d.lat.toFixed(2) + '° С.Ш.', 13, 104);
      return;
    }

    if (!g || !d) return;
    const box = g.canvas && g.canvas.parentElement;
    if (box) box.querySelectorAll('img, .photo-stamp').forEach(el => el.remove());

    let h = 2166136261;
    const key = d.n + d.lat + d.lng;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const seed = (h >>> 0);
    const rnd = n => ((Math.sin(seed + n * 97.13) * 43758.5453) % 1 + 1) % 1;

    const w = 300, ht = 115;
    const isArctic = d.lat > 65.5;
    const isMountain = d.lat < 56.5 && d.lng > 82;
    const cat = (d.c || '').toLowerCase();

    const sky = g.createLinearGradient(0, 0, 0, 72);
    if (isArctic) {
      sky.addColorStop(0, '#0f172a');
      sky.addColorStop(0.5, '#1e3a5f');
      sky.addColorStop(1, '#64748b');
    } else if (isMountain) {
      sky.addColorStop(0, '#1c1917');
      sky.addColorStop(0.6, '#44403c');
      sky.addColorStop(1, '#78716c');
    } else {
      sky.addColorStop(0, '#18181b');
      sky.addColorStop(0.55, '#3f3f46');
      sky.addColorStop(1, '#71717a');
    }
    g.fillStyle = sky;
    g.fillRect(0, 0, w, ht);

    const sunX = 45 + rnd(1) * 210, sunY = 26 + rnd(2) * 18;
    const glow = g.createRadialGradient(sunX, sunY, 2, sunX, sunY, 38);
    glow.addColorStop(0, isArctic ? 'rgba(186,230,253,0.45)' : 'rgba(253,224,71,0.35)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, w, 75);

    if (isArctic) {
      g.strokeStyle = 'rgba(52,211,153,0.22)';
      g.lineWidth = 3;
      g.beginPath();
      for (let x = 10; x < 290; x += 10) {
        const y = 22 + Math.sin(x * 0.04 + rnd(9) * 5) * 8;
        x === 10 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
    }

    g.fillStyle = isArctic ? '#334155' : (isMountain ? '#292524' : '#27272a');
    g.beginPath(); g.moveTo(0, 75);
    for (let x = 0; x <= w; x += 10) {
      const amp = isMountain ? 24 : (isArctic ? 5 : 10);
      const y = 64 - Math.sin(x * 0.025 + rnd(3) * 6) * amp - rnd(x) * (isMountain ? 12 : 3);
      g.lineTo(x, y);
    }
    g.lineTo(w, 75); g.closePath(); g.fill();

    if (isMountain) {
      g.strokeStyle = 'rgba(214,211,209,0.25)';
      g.lineWidth = 1;
      for (let m = 20; m < 280; m += 45) {
        g.beginPath(); g.moveTo(m, 50); g.lineTo(m + 14, 65); g.stroke();
      }
    }

    const ground = g.createLinearGradient(0, 68, 0, ht);
    if (isArctic) {
      ground.addColorStop(0, '#94a3b8'); ground.addColorStop(1, '#475569');
    } else if (isMountain) {
      ground.addColorStop(0, '#44403c'); ground.addColorStop(1, '#1c1917');
    } else {
      ground.addColorStop(0, '#365314'); ground.addColorStop(0.5, '#1c1917'); ground.addColorStop(1, '#0c0a09');
    }
    g.fillStyle = ground;
    g.fillRect(0, 68, w, 47);

    if (!isArctic && !isMountain) {
      const lakeY = 78 + rnd(4) * 10;
      g.fillStyle = 'rgba(56,189,248,0.16)';
      g.beginPath();
      g.ellipse(150 + (rnd(5) - 0.5) * 90, lakeY, 65 + rnd(6) * 40, 6, 0, 0, Math.PI * 2);
      g.fill();
    }

    if (!isArctic) {
      const count = isMountain ? 16 : 34;
      for (let t = 0; t < count; t++) {
        const tx = rnd(t + 40) * 294, ty = 69 + rnd(t + 70) * 16, th = 8 + rnd(t + 90) * 10;
        g.fillStyle = t % 2 === 0 ? '#14532d' : '#166534';
        g.beginPath();
        g.moveTo(tx, ty - th); g.lineTo(tx - 3.5, ty); g.lineTo(tx + 3.5, ty);
        g.closePath(); g.fill();
      }
    }

    const mx = 80 + rnd(8) * 140;
    g.lineJoin = 'round';

    if (cat.includes('газ')) {
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(12, 84); g.lineTo(110, 84); g.lineTo(110, 74); g.lineTo(132, 74); g.lineTo(132, 84); g.lineTo(288, 84);
      g.stroke();
      g.lineWidth = 1.2;
      for (let px = 22; px < 285; px += 22) {
        g.beginPath(); g.moveTo(px, 84); g.lineTo(px, 92); g.stroke();
      }
      g.fillStyle = '#334155'; g.strokeStyle = '#94a3b8';
      g.fillRect(mx - 24, 66, 48, 17); g.strokeRect(mx - 24, 66, 48, 17);
      for (let wx = mx - 18; wx <= mx + 12; wx += 10) {
        g.fillStyle = '#fef08a'; g.fillRect(wx, 70, 5, 4);
      }
      const fx = mx + 36;
      g.strokeStyle = '#e2e8f0'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(fx, 84); g.lineTo(fx, 40); g.moveTo(fx - 6, 84); g.lineTo(fx, 62); g.lineTo(fx + 6, 84); g.stroke();
      const fl = g.createRadialGradient(fx, 35, 1, fx, 35, 11);
      fl.addColorStop(0, '#fffbeb'); fl.addColorStop(0.5, '#f59e0b'); fl.addColorStop(1, 'rgba(234,88,12,0)');
      g.fillStyle = fl; g.beginPath(); g.arc(fx, 35, 11, 0, Math.PI * 2); g.fill();

    } else if (cat.includes('уголь') || cat.includes('руд') || cat.includes('металл') || cat.includes('золот') || cat.includes('неруд')) {
      for (let step = 0; step < 3; step++) {
        const sy = 64 + step * 10;
        g.fillStyle = step === 0 ? '#57534e' : (step === 1 ? '#44403c' : '#292524');
        g.beginPath();
        g.moveTo(mx - 85 + step * 12, 95);
        g.lineTo(mx - 55 + step * 12, sy);
        g.lineTo(mx + 45 - step * 10, sy);
        g.lineTo(mx + 75 - step * 10, 95);
        g.closePath(); g.fill();
      }
      const kx = mx + 28;
      g.strokeStyle = '#e7e5e4'; g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(kx - 10, 92); g.lineTo(kx - 3, 38); g.lineTo(kx + 3, 38); g.lineTo(kx + 10, 92);
      g.moveTo(kx + 3, 44); g.lineTo(kx + 18, 92);
      g.stroke();
      g.beginPath(); g.arc(kx, 38, 5, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#d97706'; g.fillRect(mx - 42, 82, 16, 8);
      g.strokeStyle = '#fbbf24'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(mx - 28, 84); g.lineTo(mx - 14, 70); g.lineTo(mx - 10, 76); g.stroke();

    } else {
      g.strokeStyle = '#f8fafc'; g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(mx - 13, 90); g.lineTo(mx - 3, 24); g.lineTo(mx + 3, 24); g.lineTo(mx + 13, 90);
      g.stroke();
      g.lineWidth = 1;
      for (let y = 36; y <= 78; y += 14) {
        const hw = 3 + (y - 24) * 0.15;
        g.beginPath(); g.moveTo(mx - hw, y); g.lineTo(mx + hw, y); g.lineTo(mx - hw * 1.15, y + 14); g.stroke();
      }
      g.fillStyle = '#334155'; g.fillRect(mx - 26, 80, 14, 10);
      const px = mx + (rnd(7) > 0.5 ? 36 : -44);
      g.strokeStyle = '#fbbf24'; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(px, 90); g.lineTo(px, 72); g.moveTo(px - 12, 67); g.lineTo(px + 12, 76); g.stroke();
      g.fillStyle = '#94a3b8'; g.strokeStyle = '#cbd5e1'; g.lineWidth = 1;
      [0, 18].forEach(dx => {
        const tx = px + 22 + dx;
        if (tx < 275) {
          g.fillRect(tx, 77, 14, 13); g.strokeRect(tx, 77, 14, 13);
        }
      });
    }

    g.fillStyle = 'rgba(251,191,36,0.07)';
    for (let i = 0; i < 320; i++) {
      g.fillRect(rnd(i + 200) * w, rnd(i + 500) * ht, 1.2, 1.2);
    }

    g.strokeStyle = 'rgba(217,119,6,0.55)'; g.lineWidth = 1.2;
    g.strokeRect(4, 4, w - 8, ht - 8);

    g.fillStyle = 'rgba(12,10,9,0.82)'; g.fillRect(8, 8, 172, 16);
    g.fillStyle = '#fbbf24'; g.font = 'bold 9px monospace';
    g.fillText('АРХИВ №' + (seed % 8999 + 1000) + ' // ' + (d.d || '1965') + ' Г.', 13, 19);

    g.fillStyle = 'rgba(12,10,9,0.82)'; g.fillRect(8, 93, w - 16, 16);
    g.fillStyle = '#e7e5e4'; g.font = '9px monospace';
    g.fillText(d.lat.toFixed(2) + '° С.Ш. ' + d.lng.toFixed(2) + '° В.Д. // ' + (d.c || '').toUpperCase(), 13, 104);
  };
})();
