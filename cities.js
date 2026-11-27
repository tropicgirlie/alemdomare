// City-first UX: Dublin, Londres, Berlim — colors, country mapping, CV norms, education copy.

(function () {
  const LS_KEY = 'adm_preferred_city';

  const CITIES = [
    {
      id: 'dublin',
      label: 'Dublin',
      flag: '🇮🇪',
      country: 'Ireland',
      color: '#0f5c8f',
      colorB: '#4a9fd4',
    },
    {
      id: 'london',
      label: 'Londres',
      flag: '🇬🇧',
      country: 'United Kingdom',
      color: '#5e2d8c',
      colorB: '#a97ed4',
    },
    {
      id: 'berlin',
      label: 'Berlim',
      flag: '🇩🇪',
      country: 'Germany',
      color: '#c0392b',
      colorB: '#e87070',
    },
  ];

  const byId = Object.fromEntries(CITIES.map((c) => [c.id, c]));

  const cvDiffTips = {
    dublin: {
      title: 'Dublin (Irlanda)',
      source: { label: 'Dublin City University', url: 'https://www.dcu.ie/sites/default/files/inline-files/how-do-i-build-a-strong-cv_0.pdf' },
      tips: [
        'Abra com a experiência mais relevante para a vaga.',
        'Descreva uma entrega concreta e sua contribuição.',
        'Confira se o anúncio pede uma cover letter (carta de apresentação).',
      ],
    },
    london: {
      title: 'Londres (Reino Unido)',
      source: { label: 'National Careers Service', url: 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections' },
      tips: [
        'Use a grafia do inglês britânico ao escrever o CV.',
        'Relacione um exemplo do seu trabalho a um requisito do anúncio.',
        'Inclua um portfólio se ele ajudar a mostrar o trabalho que você fez.',
      ],
    },
    berlin: {
      title: 'Berlim (Alemanha)',
      source: { label: 'Make it in Germany', url: 'https://www.make-it-in-germany.com/en/working-in-germany/job-search-application/application' },
      tips: [
        'Confira se a vaga aceita o currículo em inglês ou pede alemão.',
        'Organize o Lebenslauf (currículo) com datas e experiência recente primeiro.',
        'A foto é opcional. Informe os idiomas que usa e seu nível real.',
      ],
    },
  };

  const promptNotes = {
    dublin: 'Prioritise relevant work and describe the candidate’s own contribution. Include numbers only when supplied.',
    london: 'Use British English and match the advertised responsibilities when given.',
    berlin: 'Suggest checking the application language. Use supplied language levels only. Do not request personal demographics, a signature or a photo.',

  };

  function getPreferred() {
    const id = localStorage.getItem(LS_KEY);
    return byId[id] ? id : 'dublin';
  }

  function setPreferred(id) {
    if (byId[id]) localStorage.setItem(LS_KEY, id);
  }

  function countryForCity(id) {
    return byId[id] ? byId[id].country : 'Ireland';
  }

  globalThis.AdM_CITIES = {
    list: CITIES,
    byId,
    cvDiffTips,
    promptNotes,
    getPreferred,
    setPreferred,
    countryForCity,
  };
})();
