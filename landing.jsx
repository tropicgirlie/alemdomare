function Landing() {
  const { programs, reviewed } = window.AdM_BOLSAS;
  const { get } = useContent();
  const now = useScholarshipClock();
  const open = programs.map(program => ({ program, round: scholarshipRound(program, now) }))
    .filter(({ round }) => round.group === 'open')
    .sort((a, b) => a.round.end.localeCompare(b.round.end));

  return <div className="landing-page">
    <SiteHeader>
      <a href="/" className="brand-link" aria-label="Página inicial do Além do Mar"><Brand direction="b" size="lg" /></a>
      <div className="nav-links">
        <a className="adm-nav-link" href="/bolsas">Todas as bolsas</a>
        <a className="adm-nav-link" href="/sobre">Sobre</a>
      </div>
    </SiteHeader>
    <OpenScholarshipsBanner />
    <div className="opening-band">
      <section className="wrap landing-hero">
        <div className="career-intro">
          <h1 className="hero-title">Bolsas de estudo no exterior para brasileiros</h1>
          <p className="hero-sub">Compare o que cada bolsa cobre, veja os prazos e consulte o edital de quem oferece o programa.</p>
          <form action="/bolsas" className="scholarship-home-search">
            <div><label htmlFor="home-destino">Destino</label><select id="home-destino" name="destino"><option value="">Todos os destinos</option>{scholarshipDestinations(programs).map(d => <option key={d}>{d}</option>)}</select></div>
            <div><label htmlFor="home-nivel">Nível de estudo</label><select id="home-nivel" name="nivel"><option value="">Todos os níveis</option>{scholarshipLevels.map(l => <option key={l}>{l}</option>)}</select></div>
            <button className="btn btn-primary" type="submit">Buscar bolsas</button>
          </form>
        </div>
        <div className="opening-wave" aria-hidden="true" />
      </section>
    </div>
    <div className="wrap">
      <section className="scholarship-opportunities section-pad">
        <h2 className="landing-h2">Inscrições abertas</h2>
        <p>As bolsas aparecem aqui quando as inscrições começam. Última consulta aos editais em <time dateTime={reviewed}>{formatBolsaDate(reviewed)}</time>.</p>
        {open.length ? <ul>{open.map(({ program, round }) =>
          <li key={program.name}><a href={program.url}>
            <span>{program.destination}</span><strong>{program.name}</strong><span>{round.label} ↗</span>
          </a></li>
        )}</ul> : <p>Nenhum prazo aberto confirmado no momento. <a href="/bolsas">Consulte os próximos editais.</a></p>}
      </section>
      <section className="scholarship-intro section-pad" aria-labelledby="study-country">
        <div>
          <h2 className="landing-h2" id="study-country">Onde você quer estudar?</h2>
          <a href="/bolsas" className="btn btn-secondary">Ver os {programs.length} programas</a>
        </div>
        <div className="featured-destinations">
          <a href="/bolsas?destino=Irlanda"><strong>Bolsas na Irlanda</strong><span>University College Dublin e bolsas do governo irlandês.</span><b aria-hidden="true">→</b></a>
          <a href="/bolsas?destino=Espanha"><strong>Bolsas na Espanha</strong><span>Programas da Fundación Carolina para brasileiros com graduação.</span><b aria-hidden="true">→</b></a>
        </div>
      </section>
      <footer className="landing-footer"><span>© Além do Mar · <a className="landing-footer-link" href="https://luana.systems" lang="en">Made by Luana.systems</a></span><nav aria-label="Rodapé">
        <a className="landing-footer-link" href="/sobre">Sobre o guia</a>
        <a className="landing-footer-link" href={'mailto:' + get('meta.contactEmail')}>Contato</a>
        <button className="landing-footer-link" onClick={() => window.dispatchEvent(new CustomEvent('adm_open_privacy'))}>Privacidade</button>
      </nav></footer>
    </div>
  </div>;
}

window.Landing = Landing;
