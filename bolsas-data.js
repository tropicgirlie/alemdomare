// Each window describes one published funding round. Undated programs stay out of the open filter.
globalThis.AdM_BOLSAS = {
  reviewed: '2026-11-27',
  programs: [
    {
      name: 'International Scholars Program', provider: 'University of British Columbia', destination: 'Canadá', levels: ['Graduação'],
      who: 'Para quem busca a primeira graduação, tem ótimo histórico escolar, atuação na comunidade e precisa de apoio financeiro significativo.',
      funding: 'O valor depende da necessidade financeira demonstrada.',
      action: 'Peça a indicação e a recomendação de um professor com antecedência. Envie os pedidos de admissão e de bolsa até o meio-dia de Vancouver.',
      timeZone: 'America/Vancouver', windows: [{ start: '2026-11-27', end: '2026-12-02', cutoff: '2026-12-02T12:00:00-08:00' }],
      url: 'https://you.ubc.ca/financial-planning/scholarships-awards-international-students/international-scholars/'
    },
    {
      name: 'KAUST Fellowship', provider: 'King Abdullah University of Science and Technology', destination: 'Arábia Saudita', levels: ['Mestrado', 'Doutorado'],
      who: 'Para candidatos a cursos de ciência e engenharia. Quem já recebe patrocínio externo deve verificar as condições.',
      funding: 'Taxas acadêmicas, auxílio mensal, moradia básica, seguro-saúde e apoio à mudança.',
      action: 'Candidate-se à pós-graduação. A segunda rodada é para ingresso no segundo semestre de 2027.',
      timeZone: 'Asia/Riyadh', windows: [{ start: '2026-09-28', end: '2027-01-03' }],
      url: 'https://admissions.kaust.edu.sa/fees-funding', calendar: 'https://admissions.kaust.edu.sa/how-to-apply/admission-timelines'
    },
    {
      name: 'GrEnFIn (energia e finanças)', provider: 'Erasmus Mundus · Università di Bologna', destination: 'Itália', partners: ['Alemanha', 'França'], levels: ['Mestrado'],
      who: 'Para graduados ou concluintes de matemática, física, economia, estatística, informática ou engenharia com inglês B2.',
      funding: 'Bolsas integrais Erasmus Mundus para os candidatos mais bem classificados.',
      action: 'Envie a documentação pelo Studenti Online, da Universidade de Bolonha, até as 11h da Itália.',
      timeZone: 'Europe/Rome', windows: [{ start: '2026-10-14', end: '2027-01-07', cutoff: '2027-01-07T11:00:00+01:00' }],
      url: 'https://corsi.unibo.it/2cycle/GreeningEnergyMarketFinance/the-opportunities-offered-by-the-erasmus-mundus-joint-master',
      calendar: 'https://greening-energy-market-finance-emjm.eu/application?term=2025'
    },
    {
      name: 'European Forestry', provider: 'Erasmus Mundus · University of Eastern Finland', destination: 'Finlândia', levels: ['Mestrado'],
      who: 'Para graduados em ciências florestais ou área relacionada que comprovem domínio do inglês.',
      funding: 'Bolsas Erasmus Mundus e possibilidade de isenção das taxas do curso.',
      action: 'Acesse o Studyinfo pela página do mestrado. A mesma candidatura concorre à admissão e ao financiamento.',
      timeZone: 'Europe/Helsinki', windows: [{ start: '2026-12-02', end: '2027-01-13' }],
      url: 'https://sites.uef.fi/europeanforestry/how-to-apply/'
    },
    {
      name: 'Emerging Global Leader Scholarship', provider: 'American University', destination: 'Estados Unidos', levels: ['Graduação'],
      who: 'Para quem precisa de visto de estudante, concluiu ou concluirá o ensino médio a partir de 2024 e ainda não começou a faculdade. Há restrições para quem tem cidadania ou residência permanente nos EUA.',
      funding: 'Duas bolsas cobrem curso, moradia e alimentação. Há também bolsas parciais. Passagens, livros e seguro ficam por conta do estudante.',
      action: 'Envie primeiro a candidatura à universidade. Depois, entregue a redação e o formulário da bolsa no portal.',
      timeZone: 'America/New_York', windows: [{ start: '2026-11-27', end: '2027-01-15' }],
      url: 'https://www.american.edu/admissions/international/au-egls-apply.cfm'
    },
    {
      name: 'International Graduate Fellowships', provider: 'American University in Cairo', destination: 'Egito', levels: ['Mestrado'],
      who: 'Para estudantes internacionais de mestrado em tempo integral com necessidade financeira. A bolsa exige 12 horas semanais de trabalho acadêmico.',
      funding: 'Até nove créditos por semestre, auxílio financeiro, assistência médica e apoio para moradia.',
      action: 'Envie a candidatura ao mestrado pelo menos duas semanas antes do prazo da bolsa. A bolsa tem formulário próprio.',
      timeZone: 'Africa/Cairo', windows: [{ start: '2026-12-22', end: '2027-01-17' }, { start: '2027-04-06', end: '2027-05-06' }],
      url: 'https://www.aucegypt.edu/admissions/fellowships/listings/international-graduate', calendar: 'https://www.aucegypt.edu/admissions/fellowships/deadlines'
    },
    {
      name: 'France Excellence Eiffel', provider: 'Campus France', destination: 'França', levels: ['Mestrado', 'Doutorado'],
      who: 'Para estudantes estrangeiros nas áreas prioritárias do programa. Os limites de idade variam conforme o nível.',
      funding: 'Auxílio mensal e benefícios como transporte e seguro, conforme a modalidade.',
      action: 'Procure a instituição francesa agora. Ela define o prazo interno e indica o candidato. Na edição 2027, o prazo da instituição junto à Campus France é 6 de janeiro de 2027.',
      status: 'Prazo institucional', url: 'https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program'
    },
    {
      name: 'Clarendon', provider: 'University of Oxford', destination: 'Reino Unido', levels: ['Mestrado', 'Doutorado'],
      who: 'Para candidatos de qualquer nacionalidade a um novo mestrado ou doutorado em Oxford, em qualquer área.',
      funding: 'Taxas do curso e auxílio para despesas de vida.',
      action: 'Candidate-se ao curso até o prazo de financiamento dele, em dezembro ou janeiro. A avaliação para a bolsa é automática.',
      status: 'Prazo por curso', url: 'https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon'
    },
    {
      name: 'Graduate Research Scholarships', provider: 'University of Melbourne', destination: 'Austrália', levels: ['Mestrado', 'Doutorado'],
      who: 'Para candidatos internacionais a mestrado de pesquisa ou doutorado. A seleção considera desempenho acadêmico e potencial de pesquisa.',
      funding: 'Isenção de taxas. Algumas modalidades também incluem auxílio de manutenção, mudança e seguro-saúde.',
      action: 'Quem está ingressando concorre ao enviar a candidatura dentro do prazo do curso. Alunos já matriculados devem consultar a faculdade.',
      status: 'Prazo por curso', url: 'https://scholarships.unimelb.edu.au/awards/graduate-research-scholarships'
    },
    {
      name: 'University of Auckland Doctoral Scholarship', provider: 'University of Auckland', destination: 'Nova Zelândia', levels: ['Doutorado'],
      who: 'Para candidatos ao doutorado, inclusive internacionais. As faculdades publicam as vagas de pesquisa.',
      funding: 'Taxas acadêmicas e auxílio de manutenção.',
      action: 'Escolha uma vaga de pesquisa e indique, na candidatura ao doutorado, que deseja concorrer à bolsa. Há quatro rodadas por ano.',
      status: 'Prazo por rodada', url: 'https://www.auckland.ac.nz/en/study/scholarships-and-awards/scholarship-types/scholarships-for-international-students/doctoral-scholarships-for-international-students.html'
    },
    {
      name: 'Erasmus Mundus Joint Masters', provider: 'União Europeia', destination: 'Vários países', levels: ['Mestrado'],
      who: 'Para graduados de qualquer nacionalidade e estudantes que concluirão a graduação antes do início do mestrado.',
      funding: 'Os cursos com bolsas podem cobrir os custos de participação e contribuir para viagem, visto e manutenção.',
      action: 'Pesquise no catálogo e abra a página do mestrado. Confira se a turma oferece bolsa e qual é o prazo para concorrer.',
      status: 'Prazo por curso', url: 'https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters'
    },
    {
      name: 'Presidential Scholarship', provider: 'Boston University', destination: 'Estados Unidos', levels: ['Graduação'],
      who: 'Para ingressantes de qualquer nacionalidade com destaque acadêmico e participação na escola ou na comunidade.',
      funding: 'Metade do valor anual das taxas de ensino.',
      action: 'Envie a candidatura à graduação até 1º de dezembro, conforme o calendário da universidade. A bolsa usa a mesma candidatura.',
      status: 'Prazo de admissão', url: 'https://www.bu.edu/admissions/tuition-aid/scholarships-financial-aid/first-year-merit/'
    },
    {
      name: 'Lady Vi Aitken Scholarship', provider: 'University of New Brunswick', destination: 'Canadá', levels: ['Graduação'],
      who: 'Para estudante internacional de destaque que ingressa na graduação após o ensino médio.',
      funding: '40 mil dólares canadenses distribuídos em quatro anos.',
      action: 'Após receber a admissão, envie o formulário de bolsas de ingresso até 1º de março, conforme o calendário da universidade.',
      status: 'Prazo de admissão', url: 'https://www.unb.ca/moneymatters/scholarships/international.html'
    },
    {
      name: 'Becas República de Chile', provider: 'Agencia Chilena de Cooperación Internacional para el Desarrollo', destination: 'Chile', levels: ['Mestrado'],
      who: 'Para profissionais brasileiros com experiência na área do mestrado. O programa prioriza setor público, ensino superior e organizações da sociedade civil.',
      funding: 'Na modalidade de mestrado, o apoio inclui taxas acadêmicas, manutenção, passagens e seguro no Chile.',
      action: 'Consulte a lista de mestrados aceitos e entregue a candidatura ao ponto focal brasileiro indicado no edital.',
      status: 'Consultar edital', url: 'https://www.agcid.gob.cl/index.php/becas/becas-para-extranjeros'
    },
    {
      name: 'Türkiye Scholarships', provider: 'Governo da Turquia', destination: 'Turquia', levels: ['Graduação', 'Mestrado', 'Doutorado'],
      who: 'Para candidatos internacionais. Confira a idade máxima e o desempenho mínimo exigidos para o seu nível e área.',
      funding: 'Curso, auxílio mensal, moradia, seguro-saúde, curso de turco e passagens previstas pelo programa.',
      action: 'Prepare o histórico para a seleção anual, normalmente entre 10 de janeiro e 20 de fevereiro. Confira a edição no portal.',
      status: 'Consultar edital', url: 'https://turkiyeburslari.gov.tr/scholarshipsprograms', calendar: 'https://cdnweb.turkiyeburslari.gov.tr/fulltimeprograms'
    },
    {
      name: 'Global Excellence Scholarship', provider: 'University College Dublin (UCD)', destination: 'Irlanda', levels: ['Graduação', 'Mestrado'],
      who: 'Para quem recebeu uma oferta de graduação ou pós-graduação em um curso elegível da UCD e paga a tarifa de estudante de fora da União Europeia. A oferta pode ser condicional. Na pós, a bolsa vale para cursos com disciplinas, chamados de taught programmes no edital.',
      funding: 'Desconto de 50% ou 100% nas taxas de ensino.',
      action: 'Primeiro obtenha a oferta do curso. Depois solicite a bolsa no SISWeb. O prazo indicado vale para a região do Brasil. Se concorrer por outra região, consulte o calendário da UCD.',
      timeZone: 'Europe/Dublin', windows: [{ start: '2026-11-27', end: '2027-03-31' }],
      terms: 'https://www.ucd.ie/global/t4media/GE%20Scholarship%20Terms%20&%20Conditions%202027%2028%20.pdf',
      url: 'https://www.ucd.ie/global/study-at-ucd/scholarshipsfinances/scholarships/globalexcellencescholarships/'
    },
    {
      name: 'Bolsa do governo irlandês (GOI-IES)', provider: 'Higher Education Authority', destination: 'Irlanda', levels: ['Mestrado', 'Doutorado', 'Especialização'],
      who: 'Para estudantes internacionais em cursos irlandeses de nível 9 ou 10. Verifique os critérios de domicílio e as instituições participantes na edição desejada.',
      funding: 'Bolsa do governo irlandês em parceria com a instituição de ensino. Consulte a cobertura da edição 2027.',
      action: 'Acompanhe a publicação das regras e datas de 2027 na página da HEA.',
      status: 'Acompanhar edital', url: 'https://hea.ie/policy/internationalisation/goi-ies/'
    },
    {
      name: 'MEXT para graduação', provider: 'Governo do Japão', destination: 'Japão', levels: ['Graduação'],
      who: 'Para brasileiros que concluíram ou estão concluindo o ensino médio. Confira idade, residência e jurisdição consular.',
      funding: 'Mensalidade de manutenção, isenção de taxas acadêmicas e passagens conforme o regulamento.',
      action: 'A seleção para ingresso em 2027 terminou. Acompanhe a próxima chamada no consulado que atende seu endereço.',
      status: 'Edição encerrada', url: 'https://www.br.emb-japan.go.jp/itpr_pt/graduacao.html'
    },
    {
      name: 'MEXT para pesquisa', provider: 'Governo do Japão', destination: 'Japão', levels: ['Pesquisa', 'Mestrado', 'Doutorado'],
      who: 'Para brasileiros com graduação em área relacionada ao projeto. O ingresso posterior em mestrado ou doutorado depende de aprovação na universidade.',
      funding: 'Auxílio mensal, isenção de taxas e passagem aérea conforme o regulamento.',
      action: 'Consulte o consulado responsável pela sua região para apresentar o projeto e participar da seleção.',
      status: 'Consultar edital', url: 'https://www.br.emb-japan.go.jp/itpr_pt/pesquisa.html'
    },
    {
      name: 'Doutorado sanduíche nos EUA', provider: 'Fulbright Brasil e CAPES', destination: 'Estados Unidos', levels: ['Doutorado', 'Intercâmbio'],
      who: 'Para brasileiros matriculados no doutorado no Brasil que residem no país durante a seleção e comprovam proficiência em inglês.',
      funding: 'Bolsa mensal, passagem internacional, auxílio de instalação e cobertura limitada para acidentes e doenças.',
      action: 'Prepare o teste de inglês e confira as áreas elegíveis. A Fulbright prevê nova abertura para junho de 2027.',
      status: 'Acompanhar edital', url: 'https://fulbright.org.br/bolsas-para-brasileiros/doutorado-sanduiche-nos-estados-unidos/'
    },
    {
      name: 'Emerging Leaders in the Americas Program', provider: 'EduCanada · ELAP', destination: 'Canadá', levels: ['Intercâmbio'],
      who: 'Para brasileiros matriculados em tempo integral em instituição de ensino superior de país elegível, com vínculo mantido durante o intercâmbio.',
      funding: 'Apoio para um período curto de estudos ou pesquisa no Canadá, com isenção das taxas de ensino na instituição anfitriã.',
      action: 'Procure o setor de relações internacionais. A instituição canadense seleciona os participantes e apresenta a candidatura.',
      status: 'Prazo institucional', url: 'https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng'
    },
    {
      name: 'Líderes Estudar', provider: 'Fundação Estudar', destination: 'Vários países', levels: ['Graduação', 'Intercâmbio', 'Mestrado', 'Doutorado'],
      who: 'Para brasileiros natos ou naturalizados em processo de admissão ou já matriculados. Confira o limite de idade da edição.',
      funding: 'Bolsa parcial definida conforme a necessidade, o curso e os recursos disponíveis.',
      action: 'A Fundação recebe manifestações de interesse para 2027. A inscrição na seleção é uma etapa posterior.',
      status: 'Acompanhar edital', url: 'https://www.estudar.org.br/lideres/'
    },
    {
      name: 'Bolsas de pós-graduação na Espanha', provider: 'Fundación Carolina', destination: 'Espanha', levels: ['Mestrado', 'Especialização'],
      who: 'Brasileiros com graduação que residem no Brasil podem concorrer. Se você já mora no exterior, confira os países de residência aceitos pelo curso.',
      funding: 'A parcela do curso e das despesas coberta pela fundação e pelas instituições parceiras varia por programa.',
      action: 'Escolha o curso no catálogo para consultar os requisitos e a contribuição financeira do bolsista.',
      status: 'Prazo por curso', url: 'https://www.fundacioncarolina.es/formacion/postgrado/'
    },
    {
      name: 'Mestrado em integração de energias renováveis', provider: 'Fundación Carolina e Fundación Iberdrola', destination: 'Espanha', levels: ['Mestrado'],
      who: 'A edição de 2026/2027 aceitou brasileiros e portugueses residentes em países da Comunidade Ibero-Americana. Exigiu formação compatível e espanhol de nível B2.',
      funding: 'A bolsa cobriu parte da matrícula em Bilbao, auxílio mensal de 900 euros, passagem conforme o país de residência e seguro médico.',
      action: 'As inscrições terminaram em 2 de março de 2026. Consulte o edital anterior para conhecer os documentos e o catálogo da fundação para acompanhar novas chamadas.',
      status: 'Edição encerrada', url: 'https://gestion.fundacioncarolina.es/programas/6380'
    },
    {
      name: 'Bolsa de Mestrado CPLP', provider: 'Universidade de Coimbra', destination: 'Portugal', levels: ['Mestrado'],
      who: 'Para brasileiros e outros estudantes da CPLP com estatuto de estudante internacional que ingressem em mestrado em tempo integral.',
      funding: 'Bolsa de mil euros, mantida durante a duração normal do curso nas condições do regulamento.',
      action: 'Consulte o regulamento e confirme o enquadramento ao fazer a matrícula anual em tempo integral.',
      status: 'Na matrícula', url: 'https://www.uc.pt/sga-academicos/premios-bolsas-uc/mestrado-cplp/'
    },
    {
      name: 'EPOS', provider: 'DAAD', destination: 'Alemanha', levels: ['Mestrado', 'Doutorado'],
      who: 'Para graduados com pelo menos dois anos de experiência profissional após a graduação. Os cursos têm foco em desenvolvimento e poucos oferecem doutorado.',
      funding: 'Bolsa mensal, apoio para seguros e auxílio de viagem conforme as condições do edital.',
      action: 'Na lista de cursos, consulte a coluna DAAD Scholarship para encontrar o prazo de financiamento da sua área.',
      status: 'Prazo por curso', url: 'https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=50076777',
      calendar: 'https://static.daad.de/media/daad_de/pdfs_nicht_barrierefrei/in-deutschland-studieren-forschen-lehren/daad_epos_deadlines.pdf'
    },
    {
      name: 'Chevening', provider: 'Governo do Reino Unido', destination: 'Reino Unido', levels: ['Mestrado'],
      who: 'Para brasileiros com graduação e experiência profissional que atendam ao compromisso de retorno após o curso.',
      funding: 'Financiamento de mestrado de um ano, com taxas acadêmicas, manutenção e viagem conforme o edital.',
      action: 'As inscrições para o ano letivo de 2027/2028 foram encerradas. Acompanhe a próxima seleção na página brasileira.',
      status: 'Edição encerrada', url: 'https://www.chevening.org/scholarship/brazil/'
    }
  ]
};
