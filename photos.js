(function() {
  const fp = 'https://commons.' + 'wikimedia.org/wiki/Special:FilePath/';

  const realPhotos = {
    oil: [
      fp + 'Фото_Самотлора_с_воздуха.jpg?width=640',
      fp + 'Oil_rig_in_Siberia.jpg?width=640',
      fp + 'Pumpjack_in_Russia.jpg?width=640',
      fp + 'Oil_field_in_Khanty-Mansi_Autonomous_Okrug.jpg?width=640'
    ],
    gas: [
      fp + 'Уренгойская_ГРЭС.jpg?width=640',
      fp + 'Jamburg_Ansicht.JPG?width=640',
      fp + 'Gas_pipeline_in_Siberia.jpg?width=640',
      fp + 'Yamal_tundra.jpg?width=640'
    ],
    coal: [
      fp + 'BelAZ_75600.JPG?width=640',
      fp + 'Mining_in_Mezhdurechensk.jpg?width=640',
      fp + 'Kuzbass_coal_mining.jpg?width=640',
      fp + 'Open-pit_coal_mine_in_Russia.jpg?width=640'
    ],
    ore: [
      fp + 'Mining_in_Mezhdurechensk.jpg?width=640',
      fp + 'Quarry_in_Siberia.jpg?width=640',
      fp + 'Altai_Mountains.jpg?width=640',
      fp + 'Taiga_in_Siberia.jpg?width=640'
    ]
  };

  window.renderArchivePhoto = function(g, d) {
    if (!g || !d) return;
    const box = g.canvas && g.canvas.parentElement;
    if (!box) return;

    box.querySelectorAll('img, .photo-stamp').forEach(el => el.remove());

    const cat = (d.c || '').toLowerCase();
    let list = realPhotos.ore;
    if (cat.includes('газ') && !cat.includes('нефть')) list = realPhotos.gas;
    else if (cat.includes('нефть')) list = realPhotos.oil;
    else if (cat.includes('уголь')) list = realPhotos.coal;

    const idx = Math.max(0, depositsData.indexOf(d));
    const url = list[idx % list.length];

    const img = document.createElement('img');
    img.src = url;
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:sepia(22%) contrast(110%) brightness(92%);z-index:2;';
    img.onerror = () => {
      img.src = fp + 'Фото_Самотлора_с_воздуха.jpg?width=640';
    };
    box.appendChild(img);

    const stamp = document.createElement('div');
    stamp.className = 'photo-stamp';
    stamp.textContent = 'ФОТОАРХИВ // ' + (d.d || '1965') + ' Г.';
    stamp.style.cssText = 'position:absolute;bottom:6px;left:8px;background:rgba(12,10,9,0.82);color:#fbbf24;border:1px solid rgba(251,191,36,0.4);padding:2px 6px;border-radius:4px;font:bold 9px monospace;z-index:3;';
    box.appendChild(stamp);
  };
})();
