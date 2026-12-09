(function() {
  const fp = 'https://commons.' + 'wikimedia.org/wiki/Special:FilePath/';

  const pools = {
    gas: [
      fp + 'Yamal_tundra.jpg?width=640',
      fp + 'Tundra_in_Yamalo-Nenets_Autonomous_Okrug.jpg?width=640',
      fp + 'Gas_pipeline_in_Siberia.jpg?width=640',
      fp + 'Yamal_Peninsula.jpg?width=640',
      fp + 'Nadym_River.jpg?width=640'
    ],
    oil: [
      fp + 'Фото_Самотлора_с_воздуха.jpg?width=640',
      fp + 'Vasyugan_Swamp.jpg?width=640',
      fp + 'Ob_River_near_Surgut.jpg?width=640',
      fp + 'Taiga_in_Siberia.jpg?width=640'
    ],
    coal: [
      fp + 'BelAZ_75600.JPG?width=640',
      fp + 'Mining_in_Mezhdurechensk.jpg?width=640',
      fp + 'Coal_mine_in_Kuzbass.jpg?width=640'
    ],
    ore: [
      fp + 'Mining_in_Mezhdurechensk.jpg?width=640',
      fp + 'Belukha_Mountain.jpg?width=640',
      fp + 'Teleckoye_Lake.jpg?width=640',
      fp + 'Altai_Mountains.jpg?width=640'
    ]
  };

  const strictlySafe = {
    gas: fp + 'Yamal_tundra.jpg?width=640',
    oil: fp + 'Фото_Самотлора_с_воздуха.jpg?width=640',
    coal: fp + 'BelAZ_75600.JPG?width=640',
    ore: fp + 'Mining_in_Mezhdurechensk.jpg?width=640'
  };

  window.renderArchivePhoto = function(g, d) {
    if (!g || !d) return;
    const box = g.canvas && g.canvas.parentElement;
    if (!box) return;

    box.querySelectorAll('img, .photo-stamp').forEach(el => el.remove());

    const cat = (d.c || '').toLowerCase();
    let type = 'ore';
    if (cat.includes('газ') && !cat.includes('нефть')) type = 'gas';
    else if (cat.includes('нефть')) type = 'oil';
    else if (cat.includes('уголь')) type = 'coal';

    const list = pools[type];
    const idx = Math.max(0, depositsData.indexOf(d));
    const url = list[idx % list.length];

    const positions = ['center 60%', 'left 65%', 'right 65%', 'center 75%', 'left 55%', 'right 55%'];
    const pos = positions[idx % positions.length];
    const flip = (idx % 2 === 1) ? ' scaleX(-1)' : '';

    const img = document.createElement('img');
    img.src = url;
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:' + pos + ';transform:scale(1.16)' + flip + ';filter:sepia(24%) contrast(110%) brightness(92%);z-index:2;';

    img.onerror = () => {
      if (img.src !== strictlySafe[type]) {
        img.src = strictlySafe[type];
      } else {
        img.onerror = null;
        img.remove();
      }
    };
    box.appendChild(img);

    const stamp = document.createElement('div');
    stamp.className = 'photo-stamp';
    stamp.textContent = 'ФОТОАРХИВ // ' + (d.d || '1965') + ' Г.';
    stamp.style.cssText = 'position:absolute;bottom:6px;left:8px;background:rgba(12,10,9,0.82);color:#fbbf24;border:1px solid rgba(251,191,36,0.4);padding:2px 6px;border-radius:4px;font:bold 9px monospace;z-index:3;';
    box.appendChild(stamp);
  };
})();
