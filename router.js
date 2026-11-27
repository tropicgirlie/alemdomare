// Client-side pathname router for the SPA.

(function () {
  const PATH_TO_PAGE = {
    '/': 'landing',
    '/sobre': 'sobre',
    '/guia': 'guia',
    '/bolsas': 'bolsas',
    '/revisores': 'reviewers',
    '/ferramentas': 'translator',
  };

  const PAGE_TO_PATH = {
    landing: '/',
    sobre: '/sobre',
    guia: '/guia',
    bolsas: '/bolsas',
    reviewers: '/revisores',
    translator: '/ferramentas',
  };

  const LEGACY_HASH = {
    '#sobre': 'sobre',
    '#reviewers': 'reviewers',
    '#guia': 'guia',
  };

  const VALID_TOOLS = new Set([
    'career', 'cultural',
    'hiring_reality', 'ats_check', 'salary_reality', 'interview_sim',
    'say_it_better', 'rejection_decoder', 'identity_reframe', 'social_scripts',
  ]);

  function normalizePath(pathname) {
    const p = (pathname || '/').replace(/\/+$/, '');
    return p || '/';
  }

  function pageFromLocation() {
    if (new URLSearchParams(window.location.search).has('share')) return 'translator';
    const path = normalizePath(window.location.pathname);
    if (path.startsWith('/ferramentas')) return 'translator';
    return PATH_TO_PAGE[path] || 'landing';
  }

  function toolFromLocation() {
    const parts = normalizePath(window.location.pathname).split('/').filter(Boolean);
    if (parts[0] !== 'ferramentas') return 'career';
    const tool = parts[1] || 'career';
    return VALID_TOOLS.has(tool) ? tool : 'career';
  }

  function pathForPage(page, toolId) {
    if (page === 'translator') {
      const tool = toolId || 'career';
      return tool === 'career' ? '/ferramentas' : '/ferramentas/' + tool;
    }
    return PAGE_TO_PATH[page] || '/';
  }

  function navigateTo(page, toolId, opts) {
    const replace = opts && opts.replace;
    const search = window.location.search;
    const path = pathForPage(page, toolId);
    const url = path + search;
    const current = window.location.pathname + search;
    if (current === url) {
      if (window.AdM_SEO) window.AdM_SEO.apply(page, toolId);
      return;
    }
    if (replace) history.replaceState(null, '', url);
    else history.pushState(null, '', url);
    if (window.AdM_SEO) window.AdM_SEO.apply(page, toolId);
  }

  function migrateLegacyHash() {
    const hash = window.location.hash;
    if (!LEGACY_HASH[hash]) return false;
    const page = LEGACY_HASH[hash];
    navigateTo(page, 'career', { replace: true });
    window.location.hash = '';
    return true;
  }

  window.AdM_ROUTER = {
    pageFromLocation,
    toolFromLocation,
    pathForPage,
    navigateTo,
    migrateLegacyHash,
    LEGACY_HASH,
    VALID_TOOLS,
  };
})();
