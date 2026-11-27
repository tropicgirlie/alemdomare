// Landing page — copy from content.js (editable via Modo edição)

function buildToolCategories(content) {
  const t = content.landing.tools;
  const defs = [
    ['essentials', ['career', 'ats_check', 'salary_reality']],
    ['diagnosis', ['hiring_reality', 'rejection_decoder']],
    ['preparation', ['interview_sim']],
    ['cultural', ['cultural', 'social_scripts']],
    ['advanced', ['say_it_better', 'identity_reframe']],
  ];
  return Object.fromEntries(defs.map(([key, ids]) => [
    key,
    {
      title: t[key].title,
      subtitle: t[key].subtitle,
      tools: ids.map((id) => ({ id, ...t.items[id] })),
    },
  ]));
}

function Landing({ direction, onStart, onStartTool, onShowReviewers, onShowSobre, onShowGuide }) {
  const { content, get } = useContent();
  const [activeCategory, setActiveCategory] = React.useState('essentials');
  const [preferredCity, setPreferredCity] = React.useState(
    () => (window.AdM_CITIES && window.AdM_CITIES.getPreferred()) || 'dublin'
  );

  const pickCity = (cityId) => {
    setPreferredCity(cityId);
    if (window.AdM_CITIES) window.AdM_CITIES.setPreferred(cityId);
  };

  const cityMeta = window.AdM_CITIES && window.AdM_CITIES.byId[preferredCity];
  const toolCategories = buildToolCategories(content);
  const [exampleIndex, setExampleIndex] = React.useState(0);
  const examples = content.landing.preview.roles;
  const exampleKey = 'landing.preview.roles.' + exampleIndex;
  const contactEmail = get('meta.contactEmail');

  const Header = window.SiteHeader;

  const spaNav = (href, onNavigate) => (e) => {
    e.preventDefault();
    onNavigate && onNavigate();
  };

  return (
    <div className="landing-page">
      {Header ? (
        <Header>
          <a href="/" className="brand-link" aria-label="Além do Mar — início">
            <Brand direction="b" size="lg" />
          </a>
          <div className="nav-links">
            <a className="adm-nav-link" href="/#caixa"><T k="landing.nav.ferramentas" /></a>
            <a className="adm-nav-link" href="/#cv-por-cidade">Destinos</a>
            <a className="adm-nav-link" href="/guia" onClick={spaNav('/guia', onShowGuide)}><T k="landing.nav.guia" /></a>
          </div>
        </Header>
      ) : null}

      <div className="opening-band">
        <section className="wrap landing-hero" aria-labelledby="landing-hero-title">
          <div className="career-intro">
            <h1 id="landing-hero-title" className="hero-title">
              <T k="landing.hero.title1" /> <T k="landing.hero.title2em" />
            </h1>
            <p className="hero-sub"><T k="landing.hero.sub" /></p>
            <div className="hero-destino-label" id="hero-city"><T k="landing.hero.destinoLabel" /></div>
            <CityChips direction={direction} value={preferredCity} onChange={pickCity} ariaLabelledBy="hero-city" />
            <div className="career-start">
              <button type="button" className="btn btn-primary" onClick={onStart}><T k="landing.hero.ctaPrimary" /><span aria-hidden="true">→</span></button>
              <span><T k="landing.hero.trust1" /></span>
            </div>
          </div>
          <div className="opening-wave" aria-hidden="true" />
        </section>
      </div>

      <div className="wrap">
          <section className="career-example" id="como-funciona" aria-labelledby="example-heading">
            <div className="example-bar">
              <h2 id="example-heading"><T k="landing.preview.title" /></h2>
              <select aria-label={get('landing.preview.roleLabel')} value={exampleIndex} onChange={(e) => setExampleIndex(Number(e.target.value))}>
                {examples.map((example, i) => <option key={i} value={i}>{example.name}</option>)}
              </select>
            </div>
            <div className="example-spread" aria-live="polite">
              <div className="example-input">
                <div className="example-label"><T k="landing.preview.source" /></div>
                <p>“<T k={exampleKey + '.before'} />”</p>
              </div>
              <div className="example-paper">
                <div className="example-label"><T k="landing.preview.output" /></div>
                <h3 lang="en"><T k={exampleKey + '.title'} /></h3>
                <ul lang="en"><li><T k={exampleKey + '.after'} /></li></ul>
              </div>
            </div>
          </section>

      <section id="caixa" className="section-pad">
        <h2 className="landing-h2"><T k="landing.toolkit.titleA" /></h2>
        <div className="tool-directory">

          <div className="adm-tablist" role="group" aria-label="Categorias de ferramentas">
            {Object.entries(toolCategories).map(([key, category]) => {
              const isActive = activeCategory === key;
              const tabId = `tool-tab-${key}`;
              return (
                <button
                  key={key}
                  id={tabId}
                  type="button"
                  className="adm-tab"
                  aria-pressed={isActive}
                  aria-controls="tool-tabpanel"
                  onClick={() => setActiveCategory(key)}
                >
                  <T k={`landing.tools.${key}.title`} />
                </button>
              );
            })}
          </div>

          <div id="tool-tabpanel" role="region" aria-labelledby={`tool-tab-${activeCategory}`}>
            <div className="tool-directory-list">
              {toolCategories[activeCategory].tools.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="directory-entry"
                  onClick={() => onStartTool && onStartTool(t.id)}
                >
                  <span className="directory-arrow" aria-hidden="true">↗</span>
                  <div className="directory-title"><T k={`landing.tools.items.${t.id}.title`} /></div>
                  <div className="directory-description"><T k={`landing.tools.items.${t.id}.body`} /></div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="cv-por-cidade" className="section-pad">
        <h2 className="landing-h2"><T k="landing.city.titleA" /></h2>
        <p className="landing-lead"><T k="landing.city.body" /></p>
        <CityChips value={preferredCity} onChange={pickCity} />
        <CityNotes city={preferredCity} />
        <button type="button" className="btn btn-primary city-start" onClick={onStart}>
          <T k="landing.city.cta" vars={{ city: cityMeta.label }} />
        </button>
      </section>

      <section id="guia-gratuito" className="book-promo section-pad" aria-labelledby="book-promo-title">
        <div className="book-promo-copy">
          <span className="landing-pill-inline"><T k="landing.guide.pill" /></span>
          <h2 id="book-promo-title" className="landing-h2">
            <T k="landing.guide.titleA" as="span" /> <T k="landing.guide.titleEm" />
          </h2>
          <p className="landing-lead" style={{ fontSize: 17, marginBottom: 24 }}><T k="landing.guide.body" /></p>
          <div className="book-promo-actions">
            <button type="button" className="btn btn-primary" onClick={onShowGuide}><T k="landing.guide.button" /></button>
            <span className="book-promo-note"><T k="landing.guide.note" /></span>
          </div>
        </div>
        {window.BookCoverPreview && <BookCoverPreview compact />}
      </section>

      <section className="section-pad" style={{ paddingTop: 56, paddingBottom: 24 }}>
        <span className="landing-pill-inline"><T k="landing.reviewers.pill" /></span>
        <h2 className="landing-h2">
          <T k="landing.reviewers.titleA" as="span" /> <T k="landing.reviewers.titleEm" /><T k="landing.reviewers.titleB" as="span" />
        </h2>
        <p className="landing-lead" style={{ fontSize: 17, marginBottom: 28 }}><T k="landing.reviewers.body" /></p>
        <button type="button" className="btn btn-primary" onClick={onShowReviewers}><T k="landing.reviewers.button" /></button>
      </section>

      <footer className="landing-footer">
        <div><T k="meta.footerCopyright" /></div>
        <nav aria-label="Rodapé" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a className="landing-footer-link" href="/sobre" onClick={spaNav('/sobre', onShowSobre)}><T k="landing.nav.sobre" /></a>
          <a className="landing-footer-link" href={`mailto:${contactEmail}?subject=Contato%20Al%C3%A9m%20do%20Mar`}><T k="landing.footer.contato" /></a>
          <button type="button" className="landing-footer-link" onClick={() => window.dispatchEvent(new CustomEvent('adm_open_privacy'))}><T k="landing.footer.privacidade" /></button>
        </nav>
      </footer>
      </div>
    </div>
  );
}

window.Landing = Landing;
