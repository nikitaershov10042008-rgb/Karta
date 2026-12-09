(function() {
  function getSatelliteUrl(lat, lng) {
    const z = 12;
    const n = Math.pow(2, z);
    const x = Math.floor((lng + 180) / 360 * n);
    const rad = lat * Math.PI / 180;
    const y = Math.floor((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n);
    return Array.of('https://arcgisonline.com', 'ArcGIS', 'rest', 'services', 'World_Imagery', 'MapServer', 'tile', z, y, x).join('/');
  }

  if (typeof depositsData !== 'undefined') {
    depositsData.forEach(d => {
      d.img = getSatelliteUrl(d.lat, d.lng);
    });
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
        img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:contrast(115%) saturate(85%) brightness(88%);z-index:1;';
        box.appendChild(img);
      }
      img.src = getSatelliteUrl(d.lat, d.lng);
    });
  }
})();
