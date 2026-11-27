function Sobre() {
  const { get } = useContent();
  return <>
    <SiteHeader label="Sobre o guia">
      <a href="/" className="brand-link" aria-label="Página inicial do Além do Mar"><Brand direction="b" size="lg" /></a>
      <a href="/bolsas" className="adm-nav-link">Consultar bolsas</a>
    </SiteHeader>
    <article className="wrap scholarship-page">
      <header className="scholarship-heading">
        <h1>Sobre o Além do Mar</h1>
        <p>Reunimos bolsas de estudo no exterior que aceitam brasileiros. Nosso trabalho é ajudar você a decidir em quais vale a pena investir tempo para se candidatar.</p>
      </header>
      <section className="reading-section"><h2>Como selecionamos as bolsas</h2>
        <p>Consultamos universidades, governos e fundações que oferecem financiamento. Cada ficha resume quem pode concorrer, o que a bolsa cobre e onde fazer a inscrição. Algumas exigem que você more no Brasil ou já tenha uma oferta de admissão.</p>
      </section>
      <section className="reading-section"><h2>Como o guia é atualizado</h2>
        <p>Conferimos cada novo edital no site da instituição antes de incluí-lo no guia. Quando o período de inscrição já está confirmado, o programa aparece automaticamente em “Inscrições abertas” na data prevista. A data de consulta mostra quando verificamos as fontes pela última vez.</p>
      </section>
      <section className="reading-section"><h2>Encontrou um novo edital?</h2>
        <p>Envie o link da instituição que oferece a bolsa. Também recebemos correções de prazos e requisitos.</p>
        <a href={'mailto:' + get('meta.contactEmail')}>{get('meta.contactEmail')}</a>
      </section>
    </article>
  </>;
}
window.Sobre = Sobre;
