(function() {
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % 9000 + 100;
  }

  if (typeof depositsData !== 'undefined') {
    depositsData.forEach(d => {
      const cat = (d.c || '').toLowerCase();
      const lock = hash(d.n + d.lat);
      let tags = 'taiga,forest,siberia';

      if (d.lat > 65.5) {
        tags = 'tundra,snow,arctic';
      } else if (cat.includes('уголь') || cat.includes('руд') || cat.includes('металл') || cat.includes('золот') || cat.includes('неруд')) {
        tags = 'quarry,mining,excavator';
      } else if (cat.includes('нефть') || cat.includes('газ')) {
        tags = 'taiga,swamp,forest';
      }

          d.img = Array.of('https://loremflickr.com', '480', '220', tags + '?lock=' + lock).join('/');

    });
  }
})();

