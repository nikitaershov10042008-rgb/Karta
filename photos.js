(function() {
  window.renderArchivePhoto = function(g, d) {
    if (!g || !d) return;
    const box = g.canvas && g.canvas.parentElement;
    if (box) box.querySelectorAll('div').forEach(el => el.remove());
    const bg = g.createLinearGradient(0, 0, 0, 115);
    bg.addColorStop(0, '#292524'); bg.addColorStop(0.65, '#1c1917'); bg.addColorStop(1, '#0c0a09');
    g.fillStyle = bg; g.fillRect(0, 0, 300, 115);
    g.fillStyle = '#fbbf24'; g.font = 'bold 10px monospace';
    g.fillText('АРХИВ ЭКСПЕДИЦИИ // ' + (d.d || '1965') + ' Г.', 14, 21);

    let h = 2166136261;
    const key = d.n + d.lat + d.lng;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const seed = (h >>> 0);
    const rnd = n => ((Math.sin(seed + n * 97.13) * 43758.5453) % 1 + 1) % 1;

    const isArctic = d.lat > 65.5;
    const isMountain = d.lat < 56.5 && d.lng > 82;
    const cat = (d.c || '').toLowerCase();

    g.fillStyle = isArctic ? '#334155' : (isMountain ? '#292524' : '#1c1917');
    g.beginPath(); g.moveTo(0, 115); g.lineTo(0, 66);
    for (let x = 0; x <= 300; x += 15) {
      const amp = isMountain ? 20 : (isArctic ? 4 : 8);
      g.lineTo(x, 64 - Math.sin(x * 0.03 + rnd(3) * 6) * amp - rnd(x) * (isMountain ? 10 : 3));
    }
    g.lineTo(300, 115); g.closePath(); g.fill();

    if (!isArctic) {
      g.strokeStyle = '#15803d'; g.lineWidth = 1.6;
      for (let t = 0; t < (isMountain ? 14 : 28); t++) {
        const tx = rnd(t + 50) * 290, ty = 70 + rnd(t + 80) * 18, th = 7 + rnd(t + 90) * 9;
        g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx, ty - th); g.stroke();
      }
    }

    const mx = 85 + rnd(5) * 130;
    g.strokeStyle = '#e7e5e4'; g.fillStyle = '#d6d3d1'; g.lineWidth = 1.8;
    if (cat.includes('газ')) {
      g.beginPath(); g.moveTo(18, 84); g.lineTo(282, 84); g.stroke();
      for (let px = 30; px < 275; px += 30) { g.beginPath(); g.moveTo(px, 84); g.lineTo(px, 93); g.stroke(); }
      g.strokeRect(mx - 20, 66, 40, 18);
      g.beginPath(); g.moveTo(mx + 32, 84); g.lineTo(mx + 32, 44); g.stroke();
      g.fillStyle = '#fbbf24'; g.beginPath(); g.arc(mx + 32, 40, 4 + rnd(6) * 3, 0, Math.PI * 2); g.fill();
    } else if (cat.includes('уголь') || cat.includes('руд') || cat.includes('металл') || cat.includes('золот') || cat.includes('неруд')) {
      g.fillStyle = '#44403c';
      g.beginPath(); g.moveTo(mx - 70, 92); g.lineTo(mx - 25, 48); g.lineTo(mx + 25, 92); g.fill();
      g.strokeStyle = '#e7e5e4';
      g.beginPath(); g.moveTo(mx + 18, 92); g.lineTo(mx + 30, 42); g.lineTo(mx + 42, 92); g.stroke();
      g.beginPath(); g.arc(mx + 30, 42, 6, 0, Math.PI * 2); g.stroke();
    } else {
      g.beginPath(); g.moveTo(mx - 12, 90); g.lineTo(mx, 28); g.lineTo(mx + 12, 90);
      g.moveTo(mx - 8, 70); g.lineTo(mx + 8, 70); g.moveTo(mx - 5, 50); g.lineTo(mx + 5, 50); g.stroke();
      const px = mx + (rnd(7) > 0.5 ? 40 : -44);
      g.beginPath(); g.moveTo(px, 90); g.lineTo(px, 72); g.moveTo(px - 14, 66); g.lineTo(px + 14, 76); g.stroke();
    }

    g.fillStyle = 'rgba(12,10,9,0.82)'; g.fillRect(10, 93, 280, 16);
    g.fillStyle = '#fbbf24'; g.font = 'bold 9px monospace';
    g.fillText('АРХИВ №' + (seed % 8999 + 1000) + ' // ' + d.lat.toFixed(2) + '° С.Ш. ' + d.lng.toFixed(2) + '° В.Д.', 15, 104);
  };
})();
