// Cultural translator: behaviour, not language

const WORK_CONTEXTS = [
  'Escritório / corporativo',
  'Tecnologia / startup',
  'Saúde / clínico',
  'Hotelaria / atendimento',
  'Varejo',
  'Construção / manutenção',
  'Acadêmico / pesquisa',
  'Remoto / time distribuído',
];

function CulturalForm({ direction, onSubmit, isLoading, initialValues }) {
  const [form, setForm] = React.useState(initialValues || {
    targetCountry: window.AdM_CITIES.countryForCity(window.AdM_CITIES.getPreferred()),
    workContext: 'Escritório / corporativo',
    yearsBR: '',
    industry: '',
    concern: '',
  });
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const dirA = direction === 'a';

  const submit = (e) => {
    e.preventDefault();
    if (!isLoading) onSubmit(form);
  };

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="form-grid-2col">
        <div>
          <label className="field-label" htmlFor="field-cultural-country">País de destino</label>
          <select id="field-cultural-country" className="field-select" name="targetCountry" value={form.targetCountry} onChange={update('targetCountry')}>
            {TARGET_COUNTRIES.map((c) => <option key={c} value={c}>{COUNTRY_LABELS[c]}</option>)}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="field-cultural-context">Contexto de trabalho</label>
          <select id="field-cultural-context" className="field-select" name="workContext" value={form.workContext} onChange={update('workContext')}>
            {WORK_CONTEXTS.map((c) => <option key={c} value={c}>{COUNTRY_LABELS[c]}</option>)}
          </select>
        </div>
      </div>

      <div className="form-grid-2col">
        <div>
          <label className="field-label" htmlFor="field-cultural-years">Anos de carreira no Brasil</label>
          <input id="field-cultural-years" className="field-input" name="yearsBR" type="number" min="0" inputMode="numeric" placeholder="5" value={form.yearsBR} onChange={update('yearsBR')} />
        </div>
        <div>
          <label className="field-label" htmlFor="field-cultural-industry">Setor</label>
          <select id="field-cultural-industry" className="field-select" name="industry" value={form.industry} onChange={update('industry')}>
            <option value="">Selecione...</option>
            {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="field-cultural-concern">O que mais te preocupa? (opcional)</label>
        <textarea
          id="field-cultural-concern"
          className="field-textarea"
          name="concern"
          placeholder="Ex: tenho medo de parecer rude se for muito direto. Não sei como dar feedback negativo. Não entendo a hora certa de ir embora do trabalho. Não sei se posso discordar do meu chefe..."
          value={form.concern}
          onChange={update('concern')}
        />
        <div className="field-hint">Quanto mais específico, mais útil a resposta.</div>
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={isLoading}
        style={{ alignSelf: 'flex-start', opacity: isLoading ? 0.5 : 1 }}
      >
        {isLoading ? <><span className="spinner" /> Analisando...</> : <>Gerar guia cultural</>}
      </button>
    </form>
  );
}

function CulturalSection({ direction, eyebrow, title, children }) {
  const dirA = direction === 'a';
  return (
    <section className="card" style={{ marginBottom: 20 }}>

      <h3 style={{
        margin: '0 0 18px',
        fontFamily: 'var(--font-display)',
        fontSize: 24, fontWeight: 500, letterSpacing: '-0.01em',
      }}>{title}</h3>
      {children}
    </section>
  );
}

function CulturalResult({ direction, result, form, onBack, onRegen, isRegen }) {
  const dirA = direction === 'a';
  const accent = dirA ? 'var(--a-teal)' : 'var(--b-teal)';
  const gold = dirA ? 'var(--a-gold)' : 'var(--b-gold)';
  const text2 = dirA ? 'var(--a-text-2)' : 'var(--b-text-2)';
  const rule = dirA ? 'var(--a-rule)' : 'var(--b-rule)';

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <button onClick={onBack} style={{ fontSize: 14, color: 'inherit', opacity: 0.7 }}>← Voltar</button>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 5vw, 56px)',
            fontWeight: 550, letterSpacing: '-0.02em',
            margin: '12px 0 4px', lineHeight: 1.05,
          }}>
            Guia cultural: Brasil <span style={{ color: gold }}>↔</span> {form.targetCountry}
          </h1>

        </div>
        <button className="btn btn-ghost" onClick={onRegen} disabled={isRegen} style={{ padding: '10px 16px', fontSize: 14 }}>
          {isRegen ? '↻ ...' : 'Gerar de novo · 1 crédito'}
        </button>
      </div>

      {/* 1. Differences */}
      <CulturalSection direction={direction} title="No trabalho, na prática">
        <div style={{ display: 'grid', gap: 14 }}>
          {result.differences.map((d, i) => (
            <div key={i} className="reading-section">
              <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>{d.title}</div>
              <div className="work-comparison">
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: text2, marginBottom: 4 }}>No Brasil</div>
                  <div style={{ color: text2 }}>{d.br}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 4 }}>Em {form.targetCountry}</div>
                  <div>{d.target}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CulturalSection>

      {/* 2. Communication examples */}
      <CulturalSection direction={direction} title="Conversas no trabalho">
        <div style={{ display: 'grid', gap: 14 }}>
          {result.communicationExamples.map((c, i) => (
            <div key={i} style={{ padding: '14px 0', borderBottom: i < result.communicationExamples.length - 1 ? `1px solid ${rule}` : 'none' }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: text2, marginBottom: 8 }}>
                {c.situation}
              </div>
              <div className="work-comparison">
                <div><strong>Frase inicial</strong><p lang="en">{c.instead}</p></div>
                <div><strong>Uma alternativa</strong><p lang="en">{c.tryThis}</p></div>
              </div>
            </div>
          ))}
        </div>
      </CulturalSection>

      {/* 3. Scripts */}
      <CulturalSection direction={direction} title="Frases para usar">
        <div style={{ display: 'grid', gap: 12 }}>
          {result.scripts.map((s, i) => (
            <div key={i} className="reading-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: gold, marginBottom: 8 }}>
                  {s.title}
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(s.script)}
                  style={{ fontSize: 12, color: text2, padding: '4px 10px', borderRadius: 999, border: `1px solid ${rule}` }}
                >Copiar</button>
              </div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 17, lineHeight: 1.55 }}>
                "{s.script}"
              </div>
            </div>
          ))}
        </div>
      </CulturalSection>

      {/* 4. Mistakes */}
      <CulturalSection direction={direction} title="Possíveis mal-entendidos">
        <div style={{ display: 'grid', gap: 14 }}>
          {result.mistakes.map((m, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 14, padding: '12px 0', borderBottom: i < result.mistakes.length - 1 ? `1px solid ${rule}` : 'none' }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 24, color: '#dc2626', lineHeight: 1, paddingTop: 2, minWidth: 32 }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{m.mistake}</div>
                <div style={{ fontSize: 14, color: text2, lineHeight: 1.55, marginBottom: 6 }}>{m.why}</div>
                <div style={{ fontSize: 14, lineHeight: 1.55 }}>
                  <span style={{ fontWeight: 600, color: accent }}>Em vez disso: </span>{m.fix}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CulturalSection>

      {/* 5. Uncomfortable but normal */}
      <CulturalSection direction={direction} title="Hábitos que podem surpreender">
        <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
          {result.uncomfortableButNormal.map((u, i) => (
            <li key={i} style={{ display: 'flex', gap: 12, padding: '8px 0', fontSize: 15, lineHeight: 1.55 }}>
              <span style={{ color: gold, fontSize: 18 }}>✦</span>
              <span>{u}</span>
            </li>
          ))}
        </ul>
      </CulturalSection>
    </div>
  );
}

window.CulturalForm = CulturalForm;
window.CulturalResult = CulturalResult;
