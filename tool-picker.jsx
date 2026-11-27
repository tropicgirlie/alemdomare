const TOOL_GROUPS = [
  {
    label: 'Candidatura',
    items: [
      ['career', 'Currículo em inglês'],
      ['ats_check', 'Comparar currículo e vaga'],
      ['salary_reality', 'Preparação salarial'],
      ['hiring_reality', 'Revisar candidaturas'],
      ['interview_sim', 'Treinar entrevista'],
      ['rejection_decoder', 'Interpretar um retorno'],
    ],
  },
  {
    label: 'Trabalho e comunicação',
    items: [
      ['cultural', 'Cultura de trabalho'],
      ['social_scripts', 'Conversas no trabalho'],
      ['say_it_better', 'Reescrever em inglês'],
      ['identity_reframe', 'Transição de carreira'],
    ],
  },
];

function ToolPicker({ mode, onChange, disabled }) {
  return (
    <div className="career-tool-picker">
      <label htmlFor="active-tool">Ferramenta</label>
      <select id="active-tool" value={mode} onChange={(e) => onChange(e.target.value)} disabled={disabled}>
        {TOOL_GROUPS.map(group => (
          <optgroup key={group.label} label={group.label}>
            {group.items.map(([id, label]) => <option value={id} key={id}>{label}</option>)}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

window.ToolPicker = ToolPicker;
