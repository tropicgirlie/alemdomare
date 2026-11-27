// Per-page SEO metadata — updated on client-side route changes.

(function () {
  const SITE = 'https://alemdomar.com';
  const DEFAULT_OG = SITE + '/assets/onda-do-guia.jpg';

  const TOOL_META = {
    career: {
      title: 'Tradutor de Carreira · Além do Mar',
      description: 'Reescreva sua experiência brasileira em tópicos de currículo e headline de LinkedIn no formato que recrutadores em Dublin, Londres e Berlim esperam.',
    },
    cultural: {
      title: 'Tradutor Cultural · Além do Mar',
      description: 'Diferenças culturais reais no trabalho fora do Brasil: roteiros para reuniões, erros comuns e o que parece estranho mas é normal.',
    },
    ats_check: {
      title: 'Checagem ATS · Além do Mar',
      description: 'Cole a vaga e seus tópicos de currículo. Compare requisitos da vaga com exemplos da sua experiência.',
    },
    salary_reality: {
      title: 'Salário Real · Além do Mar',
      description: 'Explore estimativas e prepare perguntas para pesquisar a remuneração no destino.',
    },
    hiring_reality: {
      title: 'Por que sem resposta? · Além do Mar',
      description: 'Entenda como visto, triagem de currículos e experiência podem influenciar o retorno das suas candidaturas no exterior.',
    },
    interview_sim: {
      title: 'Simulador de Entrevista · Além do Mar',
      description: 'Perguntas que recrutadores europeus fazem para o seu cargo, com estrutura de resposta e tom cultural certo.',
    },
    rejection_decoder: {
      title: 'Decoder de Rejeição · Além do Mar',
      description: 'Entenda o retorno que a empresa enviou e prepare um pedido de feedback.',
    },
    say_it_better: {
      title: 'Diga Melhor · Além do Mar',
      description: 'Reescreva mensagens profissionais em inglês claro, no tom certo para o contexto de trabalho no exterior.',
    },
    identity_reframe: {
      title: 'Reframe de Identidade · Além do Mar',
      description: 'Reformule a sensação de estar perdido na transição de carreira para o mercado de trabalho europeu.',
    },
    social_scripts: {
      title: 'Scripts Sociais · Além do Mar',
      description: 'Roteiros para situações difíceis no trabalho fora: discordar do chefe, recusar convite, sair no horário.',
    },
  };

  const PAGES = {
    landing: {
      title: 'Além do Mar · Bolsas de estudo no exterior para brasileiros',
      description: 'Encontre bolsas no exterior que aceitam brasileiros. Compare destinos, níveis de estudo, cobertura e prazos de inscrição nos editais oficiais.',
      path: '/',
      robots: 'index, follow',
    },
    sobre: {
      title: 'Sobre · Além do Mar',
      description: 'Saiba como selecionamos bolsas de estudo no exterior e conferimos as condições para candidatos brasileiros.',
      path: '/sobre',
      robots: 'index, follow',
    },
    bolsas: {
      title: 'Bolsas de estudo no exterior para brasileiros · Além do Mar',
      description: 'Encontre bolsas de graduação, intercâmbio e pós-graduação no exterior. Consulte requisitos, cobertura, prazos e editais oficiais por destino.',
      path: '/bolsas',
      robots: 'index, follow',
    },
    guia: {
      title: 'Guia Gratuito · Carreira no exterior · Além do Mar',
      description: 'Guia gratuito para brasileiros: CV, LinkedIn, entrevistas, networking, salário e mudança de país em sequência simples.',
      path: '/guia',
      robots: 'noindex, follow',
    },
    reviewers: {
      title: 'Revisores Humanos · Além do Mar',
      description: 'Lista de espera para revisão humana do seu CV por recrutadores e coaches que já contrataram brasileiros no exterior.',
      path: '/revisores',
      robots: 'noindex, follow',
    },
    translator: {
      title: 'Ferramentas de Carreira · Além do Mar',
      description: 'Tradutor de carreira, checagem ATS, salário real, simulador de entrevista e outras ferramentas para brasileiros no exterior.',
      path: '/ferramentas',
      robots: 'noindex, follow',
    },
    share: {
      title: 'Resultado compartilhado · Além do Mar',
      description: 'Resultado gerado pelo Além do Mar.',
      path: '/',
      robots: 'noindex, nofollow',
    },
  };

  function setMeta(attr, key, value) {
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  }

  function setCanonical(href) {
    let el = document.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      document.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }

  function apply(page, toolId) {
    const isShare = new URLSearchParams(window.location.search).has('share');
    const base = isShare ? PAGES.share : (PAGES[page] || PAGES.landing);
    let title = base.title;
    let description = base.description;
    let path = base.path;
    let robots = base.robots;

    if (!isShare && page === 'translator' && toolId && TOOL_META[toolId]) {
      const tool = TOOL_META[toolId];
      title = tool.title;
      description = tool.description;
      path = toolId === 'career' ? '/ferramentas' : '/ferramentas/' + toolId;
    }

    const url = SITE + path;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', robots);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', DEFAULT_OG);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', DEFAULT_OG);
    setCanonical(url);
  }

  window.AdM_SEO = { apply, PAGES, TOOL_META };
})();
