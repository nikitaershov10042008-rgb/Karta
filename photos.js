(function() {
  const photoIds = [
    10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    25, 28, 29, 37, 43, 48, 54, 57, 62, 65,
    70, 71, 74, 76, 82, 84, 88, 90, 96, 101,
    103, 104, 110, 112, 116, 119, 120, 124, 128, 130,
    134, 136, 140, 142, 145, 149, 152, 155, 160, 164,
    167, 171, 175, 179, 180, 184, 188, 190, 193, 197,
    200, 203, 206, 210, 214, 218, 222, 227, 230, 234,
    238, 242, 247, 250, 255, 260, 265, 270, 275, 280
  ];

  function getUniquePhoto(idx) {
    const id = photoIds[idx % photoIds.length];
    return Array.of('https://picsum.photos', 'id', id, '480', '220').join('/');
  }

  if (typeof depositsData !== 'undefined') {
    depositsData.forEach((d, idx) => {
      d.img = getUniquePhoto(idx);
    });
  }
})();
