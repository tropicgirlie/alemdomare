// Guia gratuito, lead magnet for "Carreira no exterior".
// Later: add the PDF at assets/carreira-no-exterior.pdf and set GUIDE_PDF_READY = true.

const GUIDE_INBOX_EMAIL = 'info@alemdomar.com';
const GUIDE_PDF_URL = 'assets/carreira-no-exterior.pdf';
const GUIDE_COVER_URL = 'assets/bookcoveralem.png';
const GUIDE_COVER_WIDTH = 1055;
const GUIDE_COVER_HEIGHT = 1491;
const GUIDE_PDF_READY = false;

function buildGuideMailto(email, stage) {
  const subject = 'Quero receber o guia gratuito Carreira no exterior';
  const body = [
    `E-mail: ${email}`,
    `Momento atual: ${stage || 'não informado'}`,
    '',
    'Quero receber o guia gratuito Carreira no exterior quando o PDF estiver disponível.',
    '',
    'Enviado pela página do guia gratuito do Além do Mar',
  ].join('\n');
  return `mailto:${GUIDE_INBOX_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function BookCoverPreview({ compact = false }) {
  const [imageFailed, setImageFailed] = React.useState(false);

  if (!imageFailed) {
    return (
      <figure className={compact ? 'book-cover-image book-cover-image-compact' : 'book-cover-image'}>
        <a
          className="book-cover-image-link"
          href={GUIDE_COVER_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir capa do guia em alta resolução"
        >
          <img
            src={GUIDE_COVER_URL}
            srcSet={`${GUIDE_COVER_URL} ${GUIDE_COVER_WIDTH}w`}
            sizes={compact ? '(max-width: 900px) 340px, 310px' : '(max-width: 900px) 340px, 420px'}
            width={GUIDE_COVER_WIDTH}
            height={GUIDE_COVER_HEIGHT}
            alt="Capa do guia gratuito Carreira no exterior, por Luana Pacheco"
            loading={compact ? 'lazy' : 'eager'}
            decoding="async"
            fetchPriority={compact ? 'auto' : 'high'}
            onError={() => setImageFailed(true)}
          />
        </a>
        {!compact && (
          <figcaption>
            <a href={GUIDE_COVER_URL} target="_blank" rel="noopener noreferrer">
              Ver capa em alta resolução
            </a>
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={compact ? 'book-cover book-cover-compact' : 'book-cover'} aria-label="Capa do guia Carreira no exterior">
      <div className="book-cover-top">
        <div className="book-cover-logo-mark" aria-hidden="true">
          <span />
        </div>
        <div>
          <div className="book-cover-brand">ALEM DO MAR</div>
          <div className="book-cover-club">BOOK CLUB</div>
        </div>
        <div className="book-cover-badge">Guia<br />gratuito</div>
      </div>

      <div className="book-cover-title">
        Carreira<br />
        <em>no exterior</em>
      </div>
      <div className="book-cover-subtitle">
        Como jogar o jogo das oportunidades quando você muda de país
      </div>
      <div className="book-cover-author">Por <strong>Luana Pacheco</strong></div>

      <div className="book-cover-wave" aria-hidden="true">
        <div className="book-cover-sun" />
      </div>
      <div className="book-cover-road" aria-hidden="true" />

      <div className="book-cover-steps" aria-hidden="true">
        <span>CV</span>
        <span>LinkedIn</span>
        <span>Entrevistas</span>
        <span>Networking</span>
        <span>Salário</span>
        <span>Mudança</span>
      </div>

      <figcaption className="book-cover-caption">
        Estratégia. Propósito. Novos horizontes.
      </figcaption>
    </figure>
  );
}

function GuideSignupForm({ direction }) {
  const [email, setEmail] = React.useState('');
  const [stage, setStage] = React.useState('planejando');
  const [submitted, setSubmitted] = React.useState(false);
  const muted = direction === 'a' ? 'var(--a-text-2)' : 'var(--b-text-2)';

  const submit = (e) => {
    e.preventDefault();
    if (window.AdM_TRACK) window.AdM_TRACK.track('guide_requested', { stage });
    window.location.href = buildGuideMailto(email, stage);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="guide-card guide-success" role="status">
        <div className="guide-success-icon">✉️</div>
        <h3>Quase lá. Confirme o envio no seu e-mail</h3>
        <p>Seu aplicativo de e-mail abriu com a mensagem preenchida. Envie para entrar na lista do guia gratuito.</p>
      </div>
    );
  }

  return (
    <form className="guide-card guide-form" onSubmit={submit}>


      <label className="guide-field">
        <span>E-mail</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="voce@email.com"
        />
      </label>

      <label className="guide-field">
        <span>Onde você está na jornada?</span>
        <select value={stage} onChange={(e) => setStage(e.target.value)}>
          <option value="planejando">Ainda no Brasil, planejando sair</option>
          <option value="mudando">Com mudança marcada</option>
          <option value="recem-cheguei">Já cheguei e estou procurando trabalho</option>
          <option value="morando-fora">Já moro fora e quero crescer</option>
        </select>
      </label>

      <button type="submit" className="btn btn-primary guide-submit">
        Quero receber o guia
      </button>
      <p className="guide-form-note" style={{ color: muted }}>
        O botão abre uma mensagem no seu aplicativo de e-mail. Confirme o envio para entrar na lista.
      </p>
    </form>
  );
}

function Guia({ direction, onBack, onStart }) {
  const muted = direction === 'a' ? 'var(--a-text-2)' : 'var(--b-text-2)';

  return (
    <>
      <SiteHeader label="Guia">
        <Brand direction="b" />
        <a href="/" className="adm-nav-link nav-text-btn" onClick={(e) => { e.preventDefault(); onBack(); }}>Voltar ao início</a>
      </SiteHeader>
      <div className="wrap guide-page">

      <section className="guide-hero">
        <div className="guide-hero-copy">
          <span className="pill"><span className="pill-dot" />Guia gratuito</span>
          <h1 className="hero-title guide-title">
            Carreira no exterior
          </h1>
          <p className="hero-sub guide-sub">
            Um guia gratuito para entender CV, LinkedIn, entrevistas, networking, negociação salarial e mudança de país sem precisar descobrir tudo no susto.
          </p>
          <div className="guide-actions">
            {GUIDE_PDF_READY ? (
              <a className="btn btn-primary" href={GUIDE_PDF_URL} download>
                Baixar PDF gratuito
              </a>
            ) : (
              <a className="btn btn-primary" href="#receber-guia">
                Receber quando sair
              </a>
            )}
            <a href="/ferramentas" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); onStart(); }}>
              Testar ferramenta de CV
            </a>
            <a className="btn btn-ghost" href={GUIDE_COVER_URL} target="_blank" rel="noopener noreferrer">
              Ver capa em alta resolução
            </a>
          </div>
          <p className="guide-availability" style={{ color: muted }}>
            O PDF está em preparação.
          </p>
        </div>
        <BookCoverPreview />
      </section>

      <section className="guide-topics" aria-label="O que tem no guia">
        <h2>O que você vai encontrar</h2>
        <dl className="guide-contents">
        {[
          ['CV', 'O que sai, o que fica e como transformar experiência brasileira em leitura internacional.'],
          ['LinkedIn', 'Headline, sobre e palavras-chave para ser encontrado fora do Brasil.'],
          ['Entrevistas', 'Como responder sem traduzir literalmente sua trajetória.'],
          ['Networking', 'Como pedir conversa, referência e informação sem soar perdido.'],
          ['Salário', 'Como pesquisar faixa, custo de vida e margem de negociação.'],
          ['Mudança de país', 'O que muda na cabeça, no ritmo e na forma de provar valor.'],
        ].map(([title, body]) => (
          <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
        ))}
        </dl>
      </section>

      <section id="receber-guia" className="guide-form-section">
        <div>
          <h2 className="landing-h2">
            Receba o guia por e-mail
          </h2>
          <p className="landing-lead">
            Deixe seu contato para receber o link quando o PDF estiver disponível.
          </p>
        </div>
        <GuideSignupForm direction={direction} />
      </section>
    </div>
    </>
  );
}

window.BookCoverPreview = BookCoverPreview;
window.Guia = Guia;
