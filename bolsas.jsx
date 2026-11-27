const bolsaDate = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
});

function formatBolsaDate(iso) {
  return bolsaDate.format(new Date(iso + 'T12:00:00Z'));
}

function scholarshipRound(program, now) {
  if (!program.windows) return { group: 'other', label: program.status };
  const day = new Intl.DateTimeFormat('en-CA', {
    timeZone: program.timeZone, year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(now);
  for (const round of program.windows) {
    if (day < round.start) return { group: 'next', label: 'Abre em ' + formatBolsaDate(round.start) };
    if (day > round.end || (round.cutoff && now >= new Date(round.cutoff))) continue;
    if (day === round.end && !round.cutoff) return { group: 'today', label: 'Prazo hoje · confirme o horário' };
    return { group: 'open', end: round.end, label: 'Até ' + formatBolsaDate(round.end) };
  }
  return { group: 'past', label: 'Rodada encerrada' };
}

function scholarshipText(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
}

function useScholarshipClock() {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

function OpenScholarshipsBanner() {
  const now = useScholarshipClock();
  const count = window.AdM_BOLSAS.programs.filter(program => scholarshipRound(program, now).group === 'open').length;
  if (!count) return null;
  return <aside aria-label="Bolsas com inscrições abertas" className="open-scholarships-banner">
    <a href="/bolsas?abertas=1" className="wrap">
      <strong>Bolsas no exterior com inscrições abertas para brasileiros</strong>
      <span>Ver {count === 1 ? '1 programa' : count + ' programas'} <span aria-hidden="true">→</span></span>
    </a>
  </aside>;
}

const scholarshipLevels = ['Graduação', 'Intercâmbio', 'Especialização', 'Mestrado', 'Doutorado', 'Pesquisa'];

function scholarshipDestinations(programs) {
  return [...new Set(programs.flatMap(program => [program.destination, ...(program.partners || [])]))].sort((a,b) => a.localeCompare(b, 'pt-BR'));
}

function Bolsas() {
  const { programs, reviewed } = window.AdM_BOLSAS;
  const destinations = scholarshipDestinations(programs);
  const [destination, setDestination] = React.useState(() => {
    const requested = new URLSearchParams(window.location.search).get('destino');
    return destinations.includes(requested) ? requested : '';
  });
  function setFilterParam(key, value) {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    window.history.replaceState(window.history.state, '', url);
  }
  function chooseDestination(value) {
    setFilterParam('destino', value);
    setDestination(value);
  }
  const [level, setLevel] = React.useState(() => {
    const requested = new URLSearchParams(window.location.search).get('nivel');
    return scholarshipLevels.includes(requested) ? requested : '';
  });
  function chooseLevel(value) {
    setFilterParam('nivel', value);
    setLevel(value);
  }
  const [query, setQuery] = React.useState('');
  const [onlyOpen, setOnlyOpen] = React.useState(() => new URLSearchParams(window.location.search).get('abertas') === '1');
  function chooseOnlyOpen(value) {
    setFilterParam('abertas', value ? '1' : '');
    setOnlyOpen(value);
  }
  const now = useScholarshipClock();
  const term = scholarshipText(query.trim());
  const search = term === 'ireland' ? 'irlanda' : term;
  const results = programs.map(program => ({ program, round: scholarshipRound(program, now) })).filter(({ program, round }) =>
    (!destination || program.destination === destination || program.partners?.includes(destination)) && (!level || program.levels.includes(level)) &&
    (!onlyOpen || round.group === 'open') && scholarshipText([program.name, program.provider, program.destination, ...(program.partners || []), ...program.levels].join(' ')).includes(search)
  );
  const order = { today: 0, open: 1, next: 2, other: 3, past: 4 };
  results.sort((a, b) => order[a.round.group] - order[b.round.group]);
  const filtered = destination || level || query || onlyOpen;
  function clearFilters() {
    chooseDestination(''); chooseLevel(''); setQuery(''); chooseOnlyOpen(false);
  }

  return <>
    <SiteHeader label="Bolsas de estudo">
      <a href="/" className="brand-link" aria-label="Página inicial do Além do Mar"><Brand direction="b" size="lg" /></a>
      <a href="/" className="adm-nav-link">Voltar ao início</a>
    </SiteHeader>
    <div className="wrap scholarship-page">
      <header className="scholarship-heading">
        <h1>{destination === 'Irlanda' ? 'Bolsas de estudo na Irlanda' : 'Bolsas de estudo no exterior'}</h1>
        <p>Encontre bolsas que aceitam brasileiros. Compare o que cada uma cobre e veja se a candidatura é sua ou se precisa passar pela universidade.</p>
        {destination !== 'Irlanda' && <a className="irish-scholarships" href="/bolsas?destino=Irlanda">Ver bolsas na Irlanda</a>}
        <small>Seleção de {programs.length} programas · Fontes consultadas em <time dateTime={reviewed}>{formatBolsaDate(reviewed)}</time></small>
      </header>

      <section aria-label="Encontrar uma bolsa">
        <div className="scholarship-filters">
          <div><label htmlFor="bolsa-buscar">Buscar programa ou instituição</label><input id="bolsa-buscar" type="search" placeholder="Ex. Fulbright" value={query} onChange={e => setQuery(e.target.value)} /></div>
          <div><label htmlFor="bolsa-destino">Destino</label><select id="bolsa-destino" value={destination} onChange={e => chooseDestination(e.target.value)}><option value="">Todos os destinos</option>{destinations.map(d => <option key={d}>{d}</option>)}</select></div>
          <div><label htmlFor="bolsa-nivel">Nível de estudo</label><select id="bolsa-nivel" value={level} onChange={e => chooseLevel(e.target.value)}><option value="">Todos os níveis</option>{scholarshipLevels.map(l => <option key={l}>{l}</option>)}</select></div>
        </div>
        <div className="scholarship-controls">
          <label><input type="checkbox" checked={onlyOpen} onChange={e => chooseOnlyOpen(e.target.checked)} /> Somente inscrições com prazo aberto confirmado</label>
          {filtered ? <button type="button" onClick={clearFilters}>Limpar filtros</button> : null}
        </div>
        <p className="scholarship-count" aria-live="polite">{results.length === 1 ? '1 programa encontrado' : results.length + ' programas encontrados'}</p>
        <div className="scholarship-list">
          {results.map(({ program, round }) => <details key={program.name}>
            <summary>
              <span className="scholarship-location">{[program.destination, ...(program.partners || [])].join(' · ')}<small>{program.levels.join(' · ')}</small></span>
              <span className="scholarship-name">{program.name}<small>{program.provider}</small></span>
              <span className={'scholarship-round ' + round.group}>{round.label}</span>
              <span className="scholarship-toggle" aria-hidden="true"></span>
            </summary>
            <div className="scholarship-detail">
              <dl>{[['Quem pode concorrer', program.who], ['O que cobre', program.funding], ['Como se candidatar', program.action]].map(([label, body]) =>
                <React.Fragment key={label}><dt>{label}</dt><dd>{body}</dd></React.Fragment>
              )}</dl>
              <div className="scholarship-links"><a href={program.url}>Página oficial do programa ↗</a>
              {program.calendar && <a href={program.calendar}>Calendário oficial ↗</a>}</div>
            </div>
          </details>)}
        </div>
        {!results.length && <p>Nenhum programa nesta seleção combina com os filtros. Tente outro destino ou consulte os portais abaixo.</p>}
      </section>

      <section className="scholarship-sources">
        <h2>Onde encontrar mais bolsas</h2>
        <p>Outras oportunidades aparecem ao longo do ano. Nesses catálogos, procure também pela sua área de estudo.</p>
        <ul>
          <li><a href="https://www.gov.br/capes/pt-br/acesso-a-informacao/acoes-e-programas/bolsas/bolsas-e-auxilios-internacionais">CAPES · programas por país e editais abertos ↗</a></li>
          <li><a href="https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters">Erasmus Mundus · catálogo de mestrados conjuntos ↗</a></li>
          <li><a href="https://www.daad.de/en/studying-in-germany/scholarships/daad-scholarships/">DAAD · bolsas para estudar e pesquisar na Alemanha ↗</a></li>
          <li><a href="https://www.educanada.ca/brazil-bresil/scholarships-bourses/index.aspx?lang=eng">EduCanada · oportunidades para brasileiros no Canadá ↗</a></li>
        </ul>
      </section>
    </div>
  </>;
}

Object.assign(window, { Bolsas, OpenScholarshipsBanner, useScholarshipClock, scholarshipRound, scholarshipDestinations, scholarshipLevels, formatBolsaDate });
