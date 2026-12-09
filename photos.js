(function() {
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % 9000 + 100;
  }

  function getPhotoUrl(d) {
    const cat = (d.c || '').toLowerCase();
    const lock = hash(d.n + d.lat);
    let tags = 'taiga,forest,siberia';
    if (d.lat > 65.5) tags = 'tundra,snow,arctic';
    else if (cat.includes('уголь') || cat.includes('руд') || cat.includes('металл') || cat.includes('золот') || cat.includes('неруд')) tags = 'quarry,mining,excavator';
    else if (cat.includes('нефть') || cat.includes('газ')) tags = 'taiga,swamp,forest';
    return Array.of('https://loremflickr.com', '480', '220', tags + '?lock=' + lock).join('/');
  }

  if (typeof depositsData !== 'undefined') {
    depositsData.forEach(d => { d.img = getPhotoUrl(d); });
  }

  if (typeof map !== 'undefined') {
    map.on('popupopen', e => {
      const box = e.popup.getElement().querySelector('.popup-img');
      const title = e.popup.getElement().querySelector('.popup-header');
      if (!box || !title) return;
      const d = depositsData.find(x => x.n === title.textContent.trim());
      if (!d) return;

      let img = box.querySelector('img');
      if (!img) {
        img = document.createElement('img');
        img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:sepia(35%) contrast(110%) brightness(90%);z-index:1;';
        box.appendChild(img);
      }
      img.src = getPhotoUrl(d);
    });
  }
})();
