import type { TopicLesson } from './consumidor';

export const PUBLICO_LESSONS: Record<string, TopicLesson> = {
  p1: {
    legalBasis: 'CF/88 arts. 5º–17 e ADCT art. 48',
    summaryBullets: [
      'Art. 5º, XXXII: o Estado promoverá, na forma da lei, a defesa do consumidor (direito fundamental de eficácia limitada que gerou o CDC).',
      'ADCT art. 48: determinou ao Congresso Nacional elaborar o Código de Defesa do Consumidor em 120 dias da promulgação da CF/88.',
      'Remédios constitucionais: HC (locomoção), MS individual/coletivo (direito líquido e certo — prazo 120 dias), MI (falta de norma regulamentadora), HD (dados pessoais), Ação Popular (cidadão — anular ato lesivo ao patrimônio público, moralidade, meio ambiente e patrimônio histórico — art. 5º, LXXIII).',
      'Direitos sociais (art. 6º): educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência, proteção à maternidade/infância e assistência aos desamparados.',
    ],
    examTrap: 'Ação Popular (CF art. 5º, LXXIII) só pode ser proposta por CIDADÃO (pessoa com título de eleitor), nunca por PJ, MP ou órgão público (IMASUL 2024 Q51!).',
  },
  p2: {
    legalBasis: 'CF/88 arts. 18–33',
    summaryBullets: [
      'Organização político-administrativa: União, Estados, DF e Municípios — todos autônomos (não há soberania estadual!).',
      'Competência legislativa PRIVATIVA da União (art. 22): direito civil, comercial, penal, processual, trabalho (delegável por LC em questões específicas).',
      'Competência legislativa CONCORRENTE — União, Estados e DF (art. 24): **produção e consumo (V)**, dano ao consumidor (VIII), direito econômico (I), meio ambiente (VI). Municípios NÃO entram no art. 24 (mas suplementam interesse local — art. 30, II!).',
      'Competência material COMUM (art. 23): fiscalização e proteção ambiental, saúde, patrimônio público etc. (inclui Municípios!).',
    ],
    examTrap: 'Município NÃO aparece no rol do art. 24 da CF/88 (competência concorrente é só União, Estados e DF — questão real IMASUL 2024 Q52!).',
  },
  p3: {
    legalBasis: 'CF/88 art. 37',
    summaryBullets: [
      'LIMPE — princípios expressos da Administração Direta e Indireta de qualquer Poder e ente: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (EC 19/1998).',
      'Vedação à promoção pessoal (art. 37, §1º): publicidade de atos/obras tem caráter educativo, informativo ou de orientação social (sem nomes, símbolos ou imagens pessoais).',
      'Acesso a cargos públicos: concurso público (prazo de validade até 2 anos, prorrogável 1 vez por igual período — III e IV).',
      'Atenção Cargo 404: estatuto estadual dos servidores (LC ES 46/1994) e LAI NÃO estão no programa específico de Direito — foque no texto constitucional.',
    ],
    examTrap: 'Legalidade administrativa ≠ legalidade privada: o particular pode fazer tudo o que a lei não proíbe; a Administração só pode fazer o que a lei autoriza.',
  },
  p4: {
    legalBasis: 'CF/88 art. 37 + Doutrina',
    summaryBullets: [
      'Pedras de toque do Regime Jurídico-Administrativo: (1) Supremacia do interesse público sobre o privado (prerrogativas) e (2) Indisponibilidade do interesse público (sujeições).',
      'Razoabilidade e proporcionalidade: adequação, necessidade e proporcionalidade em sentido estrito — impedem multas confiscatórias ou desproporcionais.',
      'Motivação: indicação dos pressupostos de fato e de direito (essencial em autos de infração e sanções!).',
      'Segurança jurídica: proteção à confiança legítima e vedação de aplicação retroativa de nova interpretação.',
      'Finalidade e autotutela: o ato deve atender ao fim legal; a Administração anula atos ilegais e revoga atos inconvenientes.',
    ],
    examTrap: 'O interesse público primário (interesse da coletividade) prevalece sobre o interesse público secundário (interesse meramente patrimonial do Estado).',
  },
  p5: {
    legalBasis: 'Doutrina + CDC art. 55–56',
    summaryBullets: [
      'Poderes: vinculado (sem margem), discricionário (mérito: conveniência e oportunidade), hierárquico (ordens, delegação, avocação interna), disciplinar (sanção a servidores/vinculados), regulamentar (fiel execução da lei) e de polícia.',
      'Poder de Polícia: limita direitos individuais em prol do interesse público. Sanção a fornecedor particular SEM vínculo contratual com o Estado = Poder de Polícia (não disciplinar!).',
      'Atributos do Poder de Polícia (DAC): Discricionariedade, Autoexecutoriedade (EXCEÇÃO: cobrança forçada de multa exige execução judicial!) e Coercibilidade.',
      'Ciclo de Polícia (4 fases): Ordem (indelegável), Consentimento, Fiscalização e Sanção (estas 3 delegáveis a PJ estatal de direito privado não concorrencial sob condições do STF).',
    ],
    examTrap: 'Não confunda poder disciplinar (vínculo específico: servidor ou contratado) com poder de polícia (sujeição geral: fiscalização do PROCON).',
  },
  p6: {
    legalBasis: 'Doutrina (Ato Administrativo)',
    summaryBullets: [
      'Elementos (CO-FI-FO-M-O): Competência, Finalidade e Forma (sempre vinculados); Motivo e Objeto (vinculados ou discricionários).',
      'Atributos (PATI): Presunção de legitimidade/veracidade (relativa!), Autoexecutoriedade (nem todo ato tem), Tipicidade e Imperatividade.',
      'Teoria dos Motivos Determinantes: mesmo quando dispensável motivar, o motivo declarado vincula a validade do ato.',
      'Anulação: ilegalidade (Adm. ou Judiciário), efeitos ex tunc (retroage).',
      'Revogação: conveniência/oportunidade sobre ato VÁLIDO (somente Administração!), efeitos ex nunc (não retroage).',
      'Convalidação: sana vício de Competência (não exclusiva) ou Forma (não essencial), efeito ex tunc, sem lesão ao interesse público nem prejuízo a terceiros.',
    ],
    keyTable: {
      caption: 'Anulação × Revogação × Convalidação',
      headers: ['Instituto', 'Motivo', 'Quem faz', 'Efeito'],
      rows: [
        ['Anulação', 'Ilegalidade', 'Administração ou Judiciário', 'ex tunc'],
        ['Revogação', 'Mérito (ato válido)', 'Só Administração', 'ex nunc'],
        ['Convalidação', 'Vício em CO ou FO sanável', 'Administração', 'ex tunc'],
      ],
    },
    examTrap: 'O Judiciário NÃO pode revogar ato administrativo válido do Executivo (violaria a separação de Poderes) — só pode anular ato ilegal!',
  },
  p7: {
    legalBasis: 'CF/88 art. 175 + Lei nº 8.987/1995',
    summaryBullets: [
      'Delegação de serviços públicos: concessão (contrato c/ licitação — concorrência ou diálogo competitivo na Lei 14.133) e permissão (contrato de adesão precário).',
      'Serviço adequado (art. 6º, §1º): regularidade, continuidade, eficiência, segurança, atualidade, generalidade, cortesia e modicidade das tarifas.',
      'Suspensão não caracteriza descontinuidade em emergência ou inadimplemento do usuário após aviso prévio (respeitando serviços essenciais).',
      'Extinção: advento do termo, encampação (interesse público + LEI autorizativa + indenização PRÉVIA), caducidade (inadimplemento da concessionária + processo adm.), rescisão, anulação e falência.',
    ],
    examTrap: 'Encampação exige lei autorizativa específica e pagamento prévio da indenização; caducidade decorre de culpa da concessionária e não exige lei específica.',
  },
  p8: {
    legalBasis: 'Lei nº 9.784/1999 (apoio subsidiário)',
    summaryBullets: [
      'Princípios expressos (art. 2º): legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência.',
      'Decadência administrativa para anular atos favoráveis com boa-fé (art. 54): 5 anos da prática do ato (salvo má-fé comprovada).',
      'Competência (arts. 11–15): irrenunciável. NÃO se delegam: atos de caráter normativo, decisão de recursos administrativos e matérias de competência exclusiva.',
      'Recurso administrativo (art. 59): 10 dias da ciência/divulgação (regra geral sem efeito suspensivo — DIFERENTE do Decreto 2.181 quando há multa!).',
    ],
    examTrap: 'As 3 matérias indelegáveis da Lei 9.784 (NO-R-EX): Normativos, decisão de Recursos e competência Exclusiva.',
  },
  p9: {
    legalBasis: 'CF/88 art. 37, § 6º',
    summaryBullets: [
      'Teoria do Risco Administrativo: PJ de direito público e PJ de direito privado prestadoras de serviço público respondem OBJETIVAMENTE pelos danos causados por seus agentes nessa qualidade.',
      'Excludentes do nexo causal: culpa exclusiva da vítima, fato exclusivo de terceiro, caso fortuito ou força maior.',
      'Atenuante: culpa concorrente da vítima (reduz o valor proporcionalmente).',
      'Omissão estatal: regra geral = subjetiva (falta do serviço), salvo dever específico de guarda/custódia.',
      'Direito de regresso contra o agente: responsabilidade SUBJETIVA (só se houver dolo ou culpa!).',
    ],
    examTrap: 'O Brasil adota o Risco Administrativo (admite excludentes), NÃO o Risco Integral como regra geral!',
  },
  p10: {
    legalBasis: 'CF/88 arts. 170–181',
    summaryBullets: [
      'Fundamentos da Ordem Econômica (art. 170): valorização do trabalho humano e livre iniciativa.',
      'Princípios destacados: livre concorrência (IV), **defesa do consumidor (V)**, defesa do meio ambiente (VI), redução das desigualdades (VII), busca do pleno emprego (VIII) e tratamento favorecido a ME/EPP (IX).',
      'Exploração direta de atividade econômica pelo Estado (art. 173): só por imperativos de segurança nacional ou relevante interesse coletivo.',
      'Atuação como agente normativo e regulador (art. 174): fiscalização, incentivo e planejamento (determinante p/ setor público e indicativo p/ setor privado).',
    ],
    examTrap: 'O planejamento econômico estatal (art. 174) é determinante para o setor público e meramente INDICATIVO para o setor privado!',
  },
  p11: {
    legalBasis: 'Lei nº 12.529/2011 (SBDC / CADE)',
    summaryBullets: [
      'Sistema Brasileiro de Defesa da Concorrência (SBDC): formado pelo CADE e pela SEAE (Ministério da Fazenda).',
      'Órgãos internos do CADE: Tribunal Administrativo de Defesa Econômica, Superintendência-Geral e Departamento de Estudos Econômicos (DEE).',
      'Infrações à ordem econômica (art. 36): independem de culpa (responsabilidade objetiva!) e abrangem acordos/cartéis, abuso de posição dominante, preços predatorios e exercício abusivo de posição.',
      'Atos de concentração (controle prévio): fusões, aquisições e incorporações acima dos limites de faturamento legal exigem aprovação prévia do CADE (veda-se gun jumping!).',
    ],
    examTrap: 'As infrações concorrenciais da Lei 12.529 independem de culpa — basta produzir ou poder produzir os efeitos anticompetitivos do art. 36!',
  },
  p12: {
    legalBasis: 'CF/88 arts. 44–126',
    summaryBullets: [
      'Legislativo bicameral federal (Câmara = representantes do povo; Senado = Estados/DF). Processo legislativo e espécies normativas (art. 59).',
      'Executivo: Presidente cumula funções de Chefe de Estado e Chefe de Governo; decretos regulamentares (art. 84, IV) e decretos autônomos (art. 84, VI — organização sem despesa e extinção de cargos vagos).',
      'Medida Provisória (art. 62): relevância e urgência, 60+60 dias (ex.: MP 1.393/2026 no CDC!). Vedada em direito penal, processual, nacionalidade, orçamento (salvo créditos extraordinários).',
      'Judiciário: STF (guarda da CF), STJ (guarda da lei federal — ex.: uniformiza CDC!), Justiça Federal/Estadual.',
    ],
    examTrap: 'Medida Provisória NÃO pode versar sobre matéria reservada a lei complementar, direito penal ou direito processual civil/penal.',
  },
  p13: {
    legalBasis: 'CF/88 arts. 127–135',
    summaryBullets: [
      'Ministério Público (art. 127): instituição permanente, essencial à jurisdição; princípios: unidade, indivisibilidade e independência funcional. Legitimado para ACP e defesa coletiva do consumidor.',
      'Advocacia Pública (arts. 131–132): AGU (União) e Procuradorias dos Estados/DF (ex.: PGE-ES representa judicialmente e presta consultoria jurídica).',
      'Advocacia privada (art. 133): indispensável à administração da Justiça.',
      'Defensoria Pública (art. 134): orientação jurídica e defesa dos necessitados — legitimada para ACP em favor de consumidores hipervulneráveis!',
    ],
    examTrap: 'A Defensoria Pública NÃO integra o Poder Judiciário nem o Ministério Público — é função essencial autônoma à Justiça.',
  },
  p14: {
    legalBasis: 'CF/88 arts. 97, 102 e 103 + Leis 9.868/99 e 9.882/99',
    summaryBullets: [
      'Controle difuso (incidental): qualquer juiz/tribunal; nos tribunais, respeitar cláusula de reserva de plenário (art. 97 CF — maioria absoluta).',
      'Controle concentrado (STF): ADI (contra lei/ato federal ou estadual), ADC (contra lei federal com controvérsia judicial relevante), ADO (contra omissão) e ADPF (subsidiária — preceito fundamental, leis pré-1988 e leis municipais!).',
      'Legitimados (art. 103): Universais (Presidente, Mesas Câmara/Senado, PGR, OAB, Partido c/ representação); Especiais — exigem pertinência temática (Governador, Mesa ALE/CLDF, Confederação sindical/Entidade de classe nacional).',
      'Efeitos no concentrado: erga omnes, vinculante e ex tunc (salvo modulação por maioria de 2/3 dos ministros — art. 27 Lei 9.868/99).',
    ],
    examTrap: 'Lei municipal ou anterior à CF/88 NÃO cabe ADI no STF — o instrumento adequado é a ADPF (caráter subsidiário!).',
  },
  p15: {
    legalBasis: 'CF/88 art. 37 + Doutrina',
    summaryBullets: [
      'Estado = pessoa jurídica soberana. Governo = cúpula política diretiva. Administração Pública = aparelhos/agentes (subjetivo) ou função administrativa (objetivo).',
      'Desconcentração (interna, mesma PJ → cria órgãos com hierarquia) × Descentralização (externa, nova PJ → cria entidades sem hierarquia, apenas tutela/supervisão).',
      'Autarquia (ex.: PROCON-ES): PJ de direito público, CRIADA por lei específica. EP, SEM e fundação privada: AUTORIZADAS por lei específica (+ registro).',
      'EP (100% capital público, qualquer forma societária) × SEM (maioria votante pública, obrigatoriamente S/A).',
    ],
    examTrap: 'Entre Administração Direta e Autarquia NÃO há hierarquia nem subordinação — há apenas vinculação / controle finalístico (tutela)!',
  },
  p16: {
    legalBasis: 'Lei nº 14.133/2021',
    summaryBullets: [
      '5 modalidades (art. 28): Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (extintas Tomada de Preços e Convite!).',
      'Ordem das fases (art. 17): preparatória → divulgação → propostas/lances → julgamento → habilitação → recursal → homologação.',
      'Critérios de julgamento (art. 33): menor preço, maior desconto, melhor técnica/conteúdo artístico, técnica e preço, maior lance e maior retorno econômico.',
      'Inexigibilidade (art. 74 — exemplificativa): inviabilidade de competição. Dispensa (art. 75 — taxativa): competição possível, mas dispensada em lei.',
      'Alterações unilaterais (art. 125): acréscimos/supressões até 25% (obras/serviços/compras) ou acréscimo até 50% (reforma de edifício ou equipamento).',
    ],
    examTrap: 'Na Lei 14.133/2021, a regra é julgamento ANTES da habilitação (inverteu a antiga Lei 8.666!).',
  },
  p17: {
    legalBasis: 'Lei nº 13.460/2017 + Lei nº 8.987/1995',
    summaryBullets: [
      'Usuários de serviços públicos (Lei 13.460/2017): aplica-se à Administração Direta e Indireta (inclusive prestadoras concessionárias!).',
      'Carta de Serviços ao Usuário (art. 7º): informa serviços, requisitos, prazos máximos e formas de atendimento.',
      'Ouvidorias — prazos (art. 16): decisão administrativa final ao usuário em até 30 dias (prorrogável 1 vez por igual período); agentes internos respondem à ouvidoria em até 20 dias (prorrogável 1 vez).',
      'Agências reguladoras: autarquias em regime especial, autonomia administrativa/orçamentária/decisória e mandato fixo não coincidente dos dirigentes.',
    ],
    examTrap: 'Na Lei 13.460/2017, não confunda o prazo da ouvidoria para o usuário (30 dias + 30) com o prazo do agente interno para a ouvidoria (20 dias + 20)!',
  },
  p18: {
    legalBasis: 'Decreto nº 2.181/1997 (red. Dec. 10.887/2021)',
    summaryBullets: [
      'Processo sancionador consumerista: assegura contraditório, ampla defesa e motivação em todas as fases.',
      'Fluxo básico: fiscalização / reclamação → auto de infração / ato instaurador → notificação p/ defesa em 20 dias (art. 42) → instrução probatória → decisão motivada (art. 46) → recurso em 10 dias (art. 49, efeito suspensivo se multa) → recolhimento em 10 dias ou inscrição em dívida ativa.',
      'Reclamação de consumidor pode ser decidida de forma individual ou gerar instauração de processo administrativo coletivo sancionador.',
      'Art. 42-B: previsão de amicus curiae (prazo de 15 dias).',
    ],
    examTrap: 'No Decreto 2.181/1997, quando houver condenação em MULTA, o recurso administrativo tem efeito SUSPENSIVO (art. 49, §1º)!',
  },
};
