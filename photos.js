(function() {
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0);
  }

  function makeUniqueArchive(d) {
    const cv = document.createElement('canvas');
    cv.width = 320; cv.height = 120;
    const g = cv.getContext('2d');
    const seed = hash(d.n + d.lat + d.lng);
    const rnd = n => ((Math.sin(seed + n * 97.13) * 43758.5453) % 1 + 1) % 1;

    const isArctic = d.lat > 65.5;
    const isMountain = d.lat < 56.5 && d.lng > 82;
    const cat = (d.c || '').toLowerCase();

    const sky = g.createLinearGradient(0, 0, 0, 72);
    if (isArctic) {
      sky.addColorStop(0, '#1e293b'); sky.addColorStop(1, '#475569');
    } else if (isMountain) {
      sky.addColorStop(0, '#292524'); sky.addColorStop(1, '#57534e');
    } else {
      sky.addColorStop(0, '#27272a'); sky.addColorStop(1, '#44403c');
    }
    g.fillStyle = sky; g.fillRect(0, 0, 320, 120);

    g.fillStyle = 'rgba(255,255,255,0.08)';
    for (let c = 0; c < 4; c++) {
      const cx = rnd(c) * 280, cy = 18 + rnd(c + 10) * 22, cw = 50 + rnd(c + 20) * 60;
      g.beginPath(); g.ellipse(cx, cy, cw, 7 + rnd(c) * 5, 0, 0, Math.PI * 2); g.fill();
    }

    g.fillStyle = isArctic ? '#334155' : (isMountain ? '#292524' : '#1c1917');
    g.beginPath(); g.moveTo(0, 120); g.lineTo(0, 70);
    for (let x = 0; x <= 320; x += 20) {
      const amp = isMountain ? 22 : (isArctic ? 4 : 9);
      const y = 68 - Math.sin(x * 0.025 + rnd(3) * 6) * amp - rnd(x) * (isMountain ? 12 : 4);
      g.lineTo(x, y);
    }
    g.lineTo(320, 120); g.closePath(); g.fill();

    g.fillStyle = isArctic ? '#cbd5e1' : '#292524';
    g.globalAlpha = isArctic ? 0.22 : 0.65;
    g.fillRect(0, 74, 320, 46);
    g.globalAlpha = 1;

    if (!isArctic) {
      g.strokeStyle = '#14532d'; g.lineWidth = 1.5;
      const treeCount = isMountain ? 12 : 24;
      for (let t = 0; t < treeCount; t++) {
        const tx = rnd(t + 50) * 310, ty = 74 + rnd(t + 80) * 16, th = 7 + rnd(t + 90) * 8;
        g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx, ty - th); g.stroke();
      }
    }

    const mainX = 95 + rnd(5) * 130;
    g.strokeStyle = '#e7e5e4'; g.fillStyle = '#d6d3d1'; g.lineWidth = 1.6;

    if (cat.includes('газ')) {
      g.beginPath(); g.moveTo(20, 86); g.lineTo(300, 86); g.stroke();
      for (let px = 35; px < 295; px += 32) {
        g.beginPath(); g.moveTo(px, 86); g.lineTo(px, 95); g.stroke();
      }
      g.strokeRect(mainX - 22, 68, 44, 18);
      g.beginPath(); g.moveTo(mainX + 35, 86); g.lineTo(mainX + 35, 46); g.stroke();
      g.fillStyle = '#fbbf24'; g.beginPath(); g.arc(mainX + 35, 42, 4 + rnd(6) * 3, 0, Math.PI * 2); g.fill();
    } else if (cat.includes('уголь') || cat.includes('руд') || cat.includes('металл') || cat.includes('золот') || cat.includes('неруд')) {
      g.fillStyle = '#44403c';
      g.beginPath(); g.moveTo(mainX - 75, 95); g.lineTo(mainX - 30, 52); g.lineTo(mainX + 25, 95); g.fill();
      g.strokeStyle = '#e7e5e4';
      g.beginPath(); g.moveTo(mainX + 20, 95); g.lineTo(mainX + 32, 44); g.lineTo(mainX + 44, 95); g.stroke();
      g.beginPath(); g.arc(mainX + 32, 44, 6, 0, Math.PI * 2); g.stroke();
    } else {
      g.beginPath(); g.moveTo(mainX - 12, 92); g.lineTo(mainX, 32); g.lineTo(mainX + 12, 92);
      g.moveTo(mainX - 8, 72); g.lineTo(mainX + 8, 72); g.moveTo(mainX - 5, 52); g.lineTo(mainX + 5, 52); g.stroke();
      const px = mainX + (rnd(7) > 0.5 ? 42 : -45);
      g.beginPath(); g.moveTo(px, 92); g.lineTo(px, 74); g.moveTo(px - 14, 68); g.lineTo(px + 14, 78); g.stroke();
      g.strokeRect(px + 22, 76, 22, 16);
    }

    g.fillStyle = 'rgba(251,191,36,0.08)';
    for (let i = 0; i < 260; i++) {
      g.fillRect(rnd(i + 200) * 320, rnd(i + 500) * 120, 1.3, 1.3);
    }

    g.strokeStyle = 'rgba(217,119,6,0.5)'; g.lineWidth = 1;
    g.strokeRect(5, 5, 310, 110);

    g.fillStyle = 'rgba(12,10,9,0.78)'; g.fillRect(8, 8, 178, 16);
    g.fillStyle = '#fbbf24'; g.font = 'bold 9px monospace';
    g.fillText('АРХИВ №' + (seed % 8999 + 1000) + ' // ' + (d.d || '1965') + ' Г.', 13, 19);

    g.fillStyle = 'rgba(12,10,9,0.78)'; g.fillRect(8, 96, 304, 16);
    g.fillStyle = '#e7e5e4'; g.font = '9px monospace';
    g.fillText(d.lat.toFixed(2) + '° С.Ш. ' + d.lng.toFixed(2) + '° В.Д. // ' + (d.c || '').toUpperCase(), 13, 107);

    return cv.toDataURL('image/png');
  }

  if (typeof depositsData !== 'undefined') {
    depositsData.forEach(d => {
      d.img = makeUniqueArchive(d);
    });
  }
})();
