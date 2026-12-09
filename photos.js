(function() {
  const fp = 'https://commons.' + 'wikimedia.org/wiki/Special:FilePath/';

  const exactHist = {
    'Самотлорское': fp + 'Фото_Самотлора_с_воздуха.jpg?width=640',
    'Уренгойское': fp + 'Уренгойская_ГРЭС.jpg?width=640',
    'Ямбургское': fp + 'Jamburg_Ansicht.JPG?width=640',
    'Медвежье': fp + 'Nadym_gas_pipeline.jpg?width=640',
    'Бованенковское': fp + 'Bovanenkovo_gas_field.jpg?width=640',
    'Заполярное': fp + 'Zapolyarnoye_gas_field.jpg?width=640',
    'Приобское': fp + 'Oil_rig_in_Western_Siberia.jpg?width=640',
    'Фёдоровское': fp + 'Surgut_oil_field.jpg?width=640',
    'Мамонтовское': fp + 'Nefteyugansk_oil_pump.jpg?width=640',
    'Ватинское': fp + 'Nizhnevartovsk_oil_field.jpg?width=640',
    'Мегионское': fp + 'Megion_first_oil_well.jpg?width=640',
    'Шаимское': fp + 'Shaim_oil_monument.jpg?width=640',
    'Берёзовское': fp + 'Berezovo_gas_fountain_1953.jpg?width=640',
    'Бачатское': fp + 'BelAZ_75600.JPG?width=640',
    'Распадское': fp + 'Mining_in_Mezhdurechensk.jpg?width=640',
    'Талнахское': fp + 'Norilsk_mining_plant.jpg?width=640',
    'Таштагольское': fp + 'Tashtagol_iron_mine.jpg?width=640',
    'Акташское': fp + 'Altai_mercury_mine.jpg?width=640',
    'Туганское': fp + 'Tomsk_sand_quarry.jpg?width=640',
    'Яшкинское': fp + 'Yashkino_limestone_quarry.jpg?width=640'
  };

  const regionPools = {
    'ЯНАО': [
      fp + 'Уренгойская_ГРЭС.jpg?width=640',
      fp + 'Jamburg_Ansicht.JPG?width=640',
      fp + 'Bovanenkovo_gas_field.jpg?width=640'
    ],
    'ХМАО': [
      fp + 'Фото_Самотлора_с_воздуха.jpg?width=640',
      fp + 'Oil_well_in_Western_Siberia.jpg?width=640',
      fp + 'Surgut_oil_field.jpg?width=640'
    ],
    'Кузбасс': [
      fp + 'BelAZ_75600.JPG?width=640',
      fp + 'Mining_in_Mezhdurechensk.jpg?width=640',
      fp + 'Kuzbass_coal_mine.jpg?width=640'
    ],
    'Алтай': [
      fp + 'Altai_mountains_mining.jpg?width=640',
      fp + 'Gold_mining_in_Siberia.jpg?width=640'
    ],
    'default': [
      fp + 'Фото_Самотлора_с_воздуха.jpg?width=640',
      fp + 'Mining_in_Mezhdurechensk.jpg?width=640'
    ]
  };

  if (typeof depositsData !== 'undefined') {
    depositsData.forEach((d, idx) => {
      if (exactHist[d.n]) {
        d.img = exactHist[d.n];
        return;
      }
      const loc = d.l || '';
      let pool = regionPools['default'];
      if (loc.includes('ЯНАО') || loc.includes('Ямало')) pool = regionPools['ЯНАО'];
      else if (loc.includes('ХМАО') || loc.includes('Ханты')) pool = regionPools['ХМАО'];
      else if (loc.includes('Кемеров') || loc.includes('Кузбасс')) pool = regionPools['Кузбасс'];
      else if (loc.includes('Алтай')) pool = regionPools['Алтай'];
      d.img = pool[idx % pool.length];
    });
  }
})();
