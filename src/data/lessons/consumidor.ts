export interface TopicLesson {
  legalBasis: string;
  summaryBullets: string[];
  keyTable?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  examTrap: string;
}

export const CONSUMIDOR_LESSONS: Record<string, TopicLesson> = {
  c1: {
    legalBasis: 'CDC arts. 2º, 3º, 17 e 29',
    summaryBullets: [
      'Consumidor padrão (art. 2º): pessoa física ou jurídica que adquire ou utiliza produto ou serviço como destinatário final.',
      'Consumidor por equiparação — coletividade (art. 2º, par. único): coletividade de pessoas, ainda que indetermináveis, que haja intervindo nas relações de consumo.',
      'Consumidor bystander (art. 17): todas as vítimas do evento (acidente de consumo / fato do produto ou serviço).',
      'Equiparado às práticas/contratos (art. 29): todas as pessoas determináveis ou não expostas às práticas comerciais, publicidade e contratos (Cap. V e VI).',
      'Fornecedor (art. 3º): pessoa física ou jurídica, pública ou privada, nacional ou estrangeira, e entes despersonalizados que desenvolvam atividade de produção, montagem, criação, construção, transformação, importação, exportação, distribuição ou comercialização.',
      'Serviço (art. 3º, §2º): qualquer atividade fornecida mediante remuneração (inclusive bancária, financeira, de crédito e securitária), salvo decorrentes das relações de caráter trabalhista.',
    ],
    keyTable: {
      caption: 'As 4 figuras de consumidor no CDC',
      headers: ['Figura', 'Artigo', 'Alcance'],
      rows: [
        ['Padrão (stricto sensu)', 'art. 2º, caput', 'PF ou PJ destinatária final'],
        ['Coletividade', 'art. 2º, par. único', 'Pessoas indetermináveis que intervieram'],
        ['Vítima do evento (bystander)', 'art. 17', 'Todas as vítimas de fato/acidente'],
        ['Exposto às práticas', 'art. 29', 'Pessoas expostas à oferta/publicidade/contrato'],
      ],
    },
    examTrap: 'A banca troca "excluídas as relações de caráter trabalhista" por "incluídas" e afirma que PJ nunca pode ser consumidora (falso — art. 2º inclui expressamente pessoa jurídica).',
  },
  c2: {
    legalBasis: 'CDC arts. 4º e 5º',
    summaryBullets: [
      'Objetivo da Política Nacional das Relações de Consumo (art. 4º): atendimento das necessidades, respeito à dignidade, saúde e segurança, proteção de interesses econômicos, melhoria da qualidade de vida, transparência e harmonia.',
      'Princípio da vulnerabilidade (art. 4º, I): reconhecimento da vulnerabilidade de TODOS os consumidores no mercado de consumo (diferente da hipossuficiência, que é processual/caso a caso).',
      'Boa-fé objetiva e equilíbrio (art. 4º, III): harmonização dos interesses, compatibilizando proteção do consumidor com desenvolvimento econômico e tecnológico.',
      'Educação e informação (art. 4º, IV) e prevenção/repressão a abusos e concorrência desleal (art. 4º, VI).',
      'Instrumentos de execução (art. 5º): assistência jurídica integral e gratuita, Promotorias de Justiça, Delegacias especializadas, Juizados Especiais e associações de defesa do consumidor.',
    ],
    examTrap: 'Não confunda vulnerabilidade (material, presumida para todo consumidor — art. 4º, I) com hipossuficiência (requisito para inversão do ônus da prova — art. 6º, VIII).',
  },
  c3: {
    legalBasis: 'CDC art. 6º',
    summaryBullets: [
      'Proteção à vida, saúde e segurança (I), educação para o consumo (II) e informação adequada e clara com especificação de quantidade, características, composição, qualidade, tributos incidentes e preço (III).',
      'Proteção contra publicidade enganosa e abusiva, métodos comerciais coercitivos ou desleais e cláusulas abusivas (IV).',
      'Modificação de cláusulas desproporcionais ou revisão por fatos supervenientes que as tornem excessivamente onerosas — teoria da onerosidade excessiva objetiva (V).',
      'Efetiva prevenção e reparação de danos patrimoniais e morais, individuais, coletivos e difusos (VI).',
      'Inversão do ônus da prova (VIII): a critério do juiz, quando verossímil a alegação OU quando o consumidor for hipossuficiente (requisitos ALTERNATIVOS!).',
      'Direitos incluídos pela Lei 14.181/2021 (XI–XIII): garantia de práticas de crédito responsável, preservação do mínimo existencial e informação clara de preços por unidade de medida.',
    ],
    examTrap: 'Na inversão do ônus da prova (art. 6º, VIII), os requisitos são verossimilhança OU hipossuficiência — a banca costuma trocar por "e" (cumulativo).',
  },
  c4: {
    legalBasis: 'CDC arts. 12–17',
    summaryBullets: [
      'Fato do produto/serviço = acidente de consumo (defeito externo que coloca em risco a saúde/segurança do consumidor).',
      'Art. 12 (fato do produto): responsabilidade OBJETIVA do fabricante, produtor, construtor e importador. O comerciante só responde subsidiariamente (art. 13): se não identificar fabricante, se não conservou bem perecíveis ou se não há identificação clara.',
      'Art. 14 (fato do serviço): fornecedor responde objetivamente pela reparação dos danos. EXCEÇÃO (§4º): responsabilidade pessoal dos profissionais liberais apura-se mediante verificação de CULPA (subjetiva).',
      'Excludentes taxativas (art. 12, §3º e art. 14, §3º): (I) não colocou o produto no mercado / inexistência do defeito; (II) embora colocado, o defeito inexiste; (III) culpa EXCLUSIVA do consumidor ou de terceiro.',
      'Prescrição da pretensão reparatória por fato (art. 27): 5 anos a partir do conhecimento do dano e de sua autoria.',
    ],
    keyTable: {
      caption: 'Fato × Vício — diferença decisiva',
      headers: ['Critério', 'Fato (arts. 12–14)', 'Vício (arts. 18–20)'],
      rows: [
        ['Risco', 'Saúde/segurança (acidente)', 'Qualidade/quantidade (não funciona)'],
        ['Comerciante (produto)', 'Subsidiário (art. 13)', 'SOLIDÁRIO com fabricante (art. 18)'],
        ['Prazo', 'Prescrição: 5 anos (art. 27)', 'Decadência: 30d / 90d (art. 26)'],
        ['Profissional liberal', 'Subjetiva — culpa (art. 14, §4º)', 'Objetiva (regra geral)'],
      ],
    },
    examTrap: 'Culpa CONCORRENTE não exclui o dever de indenizar pelo fato do produto/serviço — apenas a culpa EXCLUSIVA do consumidor ou de terceiro!',
  },
  c5: {
    legalBasis: 'CDC arts. 18–25',
    summaryBullets: [
      'Vício do produto (art. 18): fornecedores respondem SOLIDARIAMENTE pelos vícios de qualidade ou quantidade.',
      'Prazo para sanar vício (art. 18, §1º): 30 dias (pode ser convencionado entre 7 e 180 dias em contrato — §2º). Não sanado, o consumidor escolhe: (I) substituição, (II) restituição corrigida ou (III) abatimento proporcional.',
      'Uso imediato das 3 opções SEM esperar 30 dias (§3º): produto essencial OU quando substituição das partes comprometer qualidade/características ou diminuir valor.',
      'Vício de quantidade (art. 19): abatimento, complementação de peso/medida, substituição ou restituição. Vício de serviço (art. 20): reexecução, restituição ou abatimento.',
      'Ignorância do fornecedor sobre vícios não o exime de responsabilidade (art. 23). Garantia legal independe de termo expresso (art. 24).',
      'Vedada estipulação contratual que impossibilite, exonere ou atenue obrigação de indenizar (art. 25).',
    ],
    examTrap: 'No vício de produto (art. 18), o prazo de 30 dias é para SANAR o problema; o consumidor NÃO precisa esperar 30 dias se o bem for essencial (ex.: geladeira, celular).',
  },
  c6: {
    legalBasis: 'CDC arts. 26–28',
    summaryBullets: [
      'Decadência para reclamar de vícios aparentes ou de fácil constatação (art. 26): 30 dias (não duráveis) e 90 dias (duráveis).',
      'Início da contagem (art. 26, §1º): entrega efetiva do produto ou término da execução dos serviços.',
      'Vício oculto (§3º): inicia-se no momento em que ficar evidenciado o defeito.',
      'Obstáculos à decadência (§2º): reclamação comprovadamente formulada ao fornecedor (até resposta negativa inequívoca) e instauração de inquérito civil (até encerramento).',
      'Prescrição por fato/acidente (art. 27): 5 anos contados do conhecimento do dano e de sua autoria.',
      'Desconsideração da personalidade jurídica (art. 28): abuso de direito, excesso de poder, infração da lei, fato/ato ilícito, violação do estatuto, falência/insolvência por má administração — e §5º (Teoria Menor): basta ser obstáculo ao ressarcimento!',
    ],
    examTrap: 'Atenção: não confundir art. 26 (DECADÊNCIA — 30/90 dias, vício) com art. 27 (PRESCRIÇÃO — 5 anos, fato).',
  },
  c7: {
    legalBasis: 'CDC arts. 30–38',
    summaryBullets: [
      'Princípio da vinculação da oferta (art. 30): toda informação/publicidade suficientemente precisa obriga o fornecedor e integra o contrato.',
      'Recusa no cumprimento da oferta (art. 35): consumidor pode exigir (I) cumprimento forçado, (II) produto/serviço equivalente ou (III) rescisão com restituição + perdas e danos.',
      'Princípio da identificação da publicidade (art. 36): deve ser veiculada de tal forma que o consumidor a identifique fácil e imediatamente como publicidade.',
      'Publicidade enganosa (art. 37, §1º): inteira ou parcialmente falsa, ou capaz de induzir em erro por omissão (§3º — dado essencial).',
      'Publicidade abusiva (art. 37, §2º): discriminatória, incita violência, explora medo/superstição, se aproveita da deficiência de julgamento da criança, desrespeita valores ambientais ou induz a comportamento prejudicial à saúde/segurança.',
      'Ônus da prova da veracidade e correção da informação/comunicação publicitária (art. 38): cabe a quem as PATROCINA!',
    ],
    examTrap: 'Publicidade enganosa por omissão (art. 37, §3º) ocorre quando deixa de informar dado essencial. A prova da veracidade é sempre do patrocinador (art. 38), mesmo sem inversão judicial.',
  },
  c8: {
    legalBasis: 'CDC arts. 39–44',
    summaryBullets: [
      'Práticas abusivas (art. 39, rol exemplificativo): venda casada (I), recusar atendimento havendo estoque (II), enviar produto/serviço sem solicitação prévia = amostra grátis (III e par. único), prevalecer-se de fraqueza/ignorância (IV), exigir vantagem manifestamente excessiva (V), executar serviço sem orçamento prévio (VI), elevar preço sem justa causa (X).',
      'Orçamento prévio (art. 40): validade padrão de 10 dias, salvo estipulação em contrário; consumidor não responde por ônus não previstos.',
      'Cobrança de dívidas (art. 42): consumidor inadimplente não será exposto ao ridículo nem submetido a constrangimento/ameaça. Cobrança indevida paga = repetição em DOBRO + correção e juros, salvo engano justificável (par. único).',
      'Bancos de dados / cadastros (art. 43): informações objetivas, claras, verdadeiras; prazo máximo de guarda de dados negativos = 5 anos (§1º); abertura de cadastro/ficha deve ser comunicada por escrito (§2º); retificação de inexatidão = 5 dias úteis (§3º).',
      'Cadastros públicos de reclamações fundamentadas (art. 44): divulgados anualmente pelos PROCONs (SINDEC / Consumidor.gov).',
    ],
    examTrap: 'Prazo de correção de dados inexatos (art. 43, §3º): 5 DIAS ÚTEIS (não corridos!). Produto enviado sem solicitação prévia equipara-se a amostra grátis (inexiste obrigação de pagamento).',
  },
  c9: {
    legalBasis: 'CDC arts. 46–54',
    summaryBullets: [
      'Conhecimento prévio (art. 46): contratos não obrigam se não for dada oportunidade de conhecer previamente seu conteúdo ou se redigidos de modo difícil.',
      'Interpretação mais favorável ao consumidor (art. 47) e direito de arrependimento (art. 49): 7 dias da assinatura ou do recebimento em contratação fora do estabelecimento (telefone, domicílio, internet) — devolução imediata e atualizada de TODOS os valores, inclusive frete!',
      'Cláusulas abusivas (art. 51 — nulidade de pleno direito!): impossibilitam/exoneram responsabilidade (I), subtraem reembolso (II), transferem responsabilidade a terceiros (III), invertem ônus em prejuízo do consumidor (VI), arbitragem compulsória (VII), alteração unilateral de preço (X) ou cancelamento unilateral (XI).',
      'Outorga de crédito/financiamento (art. 52): informar preço à vista, juros mensais/anuais, acréscimos, total parcelado; multa de mora máx. 2% (§1º); liquidação antecipada com redução proporcional de juros (§2º).',
      'Contrato de adesão (art. 54): letras claras e legíveis (mínimo corpo 12 — §3º); cláusulas limitativas de direito devem ser redigidas com DESTAQUE (§4º).',
    ],
    examTrap: 'Multa moratória no CDC (art. 52, §1º): teto de 2% do valor da prestação (não 10%!). Arrependimento (art. 49): 7 dias corridos e independe de defeito.',
  },
  c10: {
    legalBasis: 'Lei 14.181/2021 + CDC arts. 54-A a 54-G, 104-A a 104-C + Dec. 11.150/2022',
    summaryBullets: [
      'Superendividamento (art. 54-A, §1º): impossibilidade manifesta de o consumidor pessoa natural, de boa-fé, pagar a totalidade de suas dívidas de consumo, exigíveis e vincendas, sem comprometer o mínimo existencial.',
      'Excluídas do plano: dívidas contraídas com fraude/má-fé ou com contratos de produtos/serviços de luxo de alto valor (§3º).',
      'Vedação ao crédito irresponsável (art. 54-C): proibido indicar que crédito pode ser obtido "sem juros", "gratuito", "sem consulta a SPC/Serasa" ou sem avaliação financeira.',
      'Mínimo existencial vigente (Decreto 11.150/2022, red. Decreto 11.567/2023): R$ 600,00.',
      'STF — ADPFs 1005, 1006 e 1097 (julgamento 23/04/2026): CMN deve avaliar anualmente o valor do mínimo existencial com base em estudos técnicos, e parcelas do crédito consignado não podem comprometer o mínimo existencial.',
      'Repactuação (art. 104-A): audiência conciliatória com plano de pagamento em até 5 anos, preservados o mínimo existencial e garantias. Ausência injustificada do credor: suspensão da exigibilidade, interrupção dos encargos de mora e sujeição compulsória ao plano.',
    ],
    examTrap: 'O valor vigente do mínimo existencial no Decreto 11.150/2022 é R$ 600,00 (NÃO mais 25% do salário mínimo!). E o prazo máximo do plano de repactuação é 5 anos.',
  },
  c11: {
    legalBasis: 'Decreto nº 7.962/2013',
    summaryBullets: [
      'Regulamenta a contratação no comércio eletrônico em complemento ao CDC.',
      'Informações obrigatórias em local de destaque (art. 2º): nome empresarial, CNPJ/CPF, endereço físico e eletrônico, características essenciais, discriminação de despesas (frete/seguros), condições integrais da oferta.',
      'Compras coletivas (art. 3º): quantidade mínima de consumidores, prazo para utilização e identificação completa do fornecedor e do site.',
      'Atendimento facilitado (art. 4º): apresentar sumário do contrato antes da contratação, destacar cláusulas limitativas, confirmar imediatamente recebimento da aceitação, manter serviço eletrônico eficaz (responder demandas em até 5 dias — art. 4º, par. único!).',
      'Direito de arrependimento online (art. 5º): informar claramente meios adequados (pela mesma ferramenta da contratação!), comunicar imediatamente à instituição financeira/administradora de cartão para suspender ou estornar cobrança.',
    ],
    examTrap: 'No art. 5º, o fornecedor DEVE permitir o exercício do arrependimento pela mesma ferramenta utilizada na contratação (sem obrigar ligação telefônica exclusiva).',
  },
  c12: {
    legalBasis: 'CDC arts. 55–60 (c/ MP 1.393/2026 no art. 57)',
    summaryBullets: [
      'Competência administrativa (art. 55): União, Estados, DF e Municípios fiscalizam e aplicam sanções. Órgãos podem expedir notificações (§4º — desobediência gera crime!).',
      'Sanções administrativas (art. 56): multa; apreensão; inutilização; cassação do registro; proibição de fabricação; suspensão de fornecimento; suspensão temporária de atividade; revogação de concessão/permissão; cassação de licença; interdição; intervenção administrativa; imposição de contrapropaganda.',
      'Dosimetria da multa (art. 57, caput): gravidade da infração, vantagem auferida e condição econômica do fornecedor.',
      'Art. 57, §1º (MP 1.393/2026): multa geral de 200 a 3 milhões de vezes a UFIR (ou índice substituto).',
      'Art. 57, §2º (MP 1.393/2026 — ATENÇÃO!): condutas do art. 39, II e X, na cadeia de combustíveis, biocombustíveis ou derivados de petróleo → multa de R$ 20.000,00 a R$ 500.000.000,00 (sem aplicar o limite do §1º!).',
      'Destinação: Fundo Federal (Lei 7.347/85) ou fundos estaduais/municipais (no ES: FEDC — LC ES 82/1996).',
    ],
    examTrap: 'Atenção à novidade vigente na publicação do edital: MP 1.393/2026 criou o §2º do art. 57 (R$ 20 mil a R$ 500 mi para combustíveis) e deslocou o antigo parágrafo único para §1º.',
  },
  c13: {
    legalBasis: 'CDC arts. 81–104 + Lei nº 7.347/1985 (ACP)',
    summaryBullets: [
      'Interesses difusos (art. 81, I): transindividuais, INDIVISÍVEIS, titulares indeterminados ligados por circunstância de FATO.',
      'Interesses coletivos stricto sensu (art. 81, II): transindividuais, INDIVISÍVEIS, grupo/categoria determinável ligada por relação JURÍDICA base.',
      'Interesses individuais homogêneos (art. 81, III): divisíveis, titulares determináveis, decorrentes de origem comum.',
      'Legitimados (art. 82 CDC / art. 5º ACP): MP, Defensoria Pública, União/Estados/DF/Municípios, entidades/órgãos da Adm. Pública (ex.: PROCON!) e associações há pelo menos 1 ano (dispensável pelo juiz em manifesto interesse social).',
      'Coisa julgada (art. 103 CDC): difusos = erga omnes (salvo improcedência por falta de provas); coletivos = ultra partes (salvo falta de provas); individuais homogêneos = erga omnes apenas se procedente.',
      'Ações coletivas não induzem litispendência para ações individuais (art. 104).',
    ],
    keyTable: {
      caption: 'Direitos difusos × coletivos × individuais homogêneos',
      headers: ['Categoria', 'Objeto', 'Titulares', 'Vínculo'],
      rows: [
        ['Difusos', 'Indivisível', 'Indeterminados', 'Circunstância de fato'],
        ['Coletivos', 'Indivisível', 'Grupo determinável', 'Relação jurídica base'],
        ['Individuais homogêneos', 'Divisível', 'Determináveis', 'Origem comum'],
      ],
    },
    examTrap: 'Na improcedência por falta de provas nos direitos difusos/coletivos, NÃO há coisa julgada material — pode ser reproposta com nova prova!',
  },
  c14: {
    legalBasis: 'CDC arts. 105–106 + Decreto nº 2.181/1997 (red. Dec. 10.887/2021)',
    summaryBullets: [
      'Integram o Sistema Nacional de Defesa do Consumidor (SNDC — art. 105): órgãos federais, estaduais, do DF e municipais e entidades privadas de defesa do consumidor.',
      'SENACON (antigo DPDC — art. 106): coordenação da política do SNDC, planejamento, recebimento/análise de consultas e representação geral (não pode intervir em processos individuais específicos em conflito com PROCON local).',
      'Cadastro Nacional de Reclamações Fundamentadas: consolidado com dados dos PROCONs estaduais e municipais.',
      'Decreto 2.181/1997 (arts. 3º–10): competência concorrente entre órgãos integrantes do SNDC, mas vedada dupla punição administrativa pelo mesmo fato (comunicação/prevenção).',
    ],
    examTrap: 'Entidades privadas de defesa do consumidor integram o SNDC (art. 105), embora NÃO possuam poder de polícia sancionador (não lavram auto nem aplicam multa!).',
  },
  c15: {
    legalBasis: 'LC ES nº 373/2006 (revisada SEG c/ LC 1.120/2025) + LC ES 723/2013 + LC ES 82/1996 + Lei ES 9.091/2008',
    summaryBullets: [
      'PROCON-ES (LC ES 373/2006): autarquia estadual dotada de personalidade jurídica de direito público, autonomia administrativa, financeira e patrimonial.',
      'Finalidade: coordenar e executar a política estadual de proteção e defesa do consumidor, exercer poder de polícia administrativo e gerir o sistema estadual.',
      'Carreira (LC ES 723/2013 c/ alterações da LC ES 1.121/2025): Agente em Defesa do Consumidor — fiscalização, lavratura de autos, audiências de conciliação e pareceres.',
      'FEDC (LC ES 82/1996): Fundo Estadual de Defesa do Consumidor (destino das multas aplicadas pelo PROCON-ES).',
      'CONDECON (Lei ES 9.091/2008): Conselho Estadual de Defesa do Consumidor.',
    ],
    examTrap: 'O PROCON-ES é uma AUTARQUIA (Administração Indireta, personalidade de direito público), NÃO é um órgão da Administração Direta!',
  },
  c16: {
    legalBasis: 'CDC + LC ES 373/2006 + IS 069/2020 + NP 003/2026',
    summaryBullets: [
      'Atendimento e registro de reclamações: abertura de CIP (Carta de Informações Preliminares) / notificação preliminar ou registro direto no sistema estadual.',
      'Audiência de conciliação: tentativa consensual conduzida por servidor/agente habilitado antes ou durante o trâmite sancionador.',
      'Critério da dupla visita (IS PROCON-ES 069/2020): observar hipóteses orientadoras aplicáveis a ME/EPP, exceto em fraude, resistência, embaraço ou risco grave à saúde/segurança.',
      'Atribuições do Agente (Anexo I): atender público, abrir reclamação, realizar audiência de conciliação, elaborar parecer técnico e orientar comunidade.',
    ],
    examTrap: 'A dupla visita NÃO impede atuação imediata em casos de fraude, má-fé, reincidência ou risco à saúde e segurança.',
  },
  c17: {
    legalBasis: 'CDC arts. 61–80 + Lei nº 8.137/1990, art. 7º',
    summaryBullets: [
      'Omissão de nocividade/periculosidade (art. 63), deixar de comunicar às autoridades e consumidores periculosidade posterior (art. 64).',
      'Executar serviço de alto grau de periculosidade contrariando determinação (art. 65).',
      'Fazer afirmação falsa ou enganosa / omitir informação relevante (art. 66 — crime formal, independe de prejuízo!).',
      'Fazer ou promover publicidade sabidamente enganosa ou abusiva (art. 67) ou que induza a risco (art. 68).',
      'Cobrança vexatória (art. 71), impedir acesso a bancos de dados (art. 72), deixar de corrigir dado inexato (art. 73), não entregar termo de garantia (art. 74).',
      'Lei 8.137/1990, art. 7º: crimes contra relações de consumo — ex.: favorecer/preferir sem justa causa comprador, vender/expor produto impróprio ao consumo (IX) ou fora do prazo de validade, induzir consumidor a erro.',
    ],
    examTrap: 'No CDC, todos os crimes admitem pena de DETENÇÃO (não reclusão!) e são de ação penal pública incondicionada. Já na Lei 8.137, art. 7º, há penas de detenção de 2 a 5 anos ou multa.',
  },
  c18: {
    legalBasis: 'Lei nº 12.414/2011 (Cadastro Positivo)',
    summaryBullets: [
      'Disciplina bancos de dados com informações de adimplemento (histórico de crédito positivo) para formação de nota/escore.',
      'Inclusão automática (opt-out) desde a LC 166/2019: o cadastrado deve ser comunicado da abertura em até 30 dias e pode solicitar CANCELAMENTO gratuito a qualquer tempo.',
      'São PROIBIDAS anotações excessivas (não vinculadas ao risco de crédito) e informações SENSÍVEIS (origem social/étnica, saúde, genética, orientação sexual, política ou religiosa).',
      'Prazo máximo de permanência dos dados no histórico positivo: 15 anos.',
      'Responsabilidade objetiva e solidária entre banco de dados, fonte e consulente pelos danos materiais e morais causados.',
    ],
    examTrap: 'Não confunda os prazos: cadastro NEGATIVO no CDC (art. 43) = máximo 5 anos; histórico de adimplemento (Cadastro Positivo — Lei 12.414) = máximo 15 anos!',
  },
  c19: {
    legalBasis: 'Decreto nº 2.181/1997 (red. Dec. 10.887/2021) + IS 020/2008 + IS 074/2009 + IS 001/2021 + IS 137/2026 + NP 006/009/2026',
    summaryBullets: [
      'Autos formais: Auto de Infração, Auto de Apreensão, Termo de Depósito e Auto de Constatação (Anexo I e IS 020/2008 c/ IS 074/2009).',
      'Notificação e defesa escrita (art. 42, red. Dec. 10.887/2021): prazo de 20 dias contados do recebimento para impugnar e especificar provas.',
      'Amicus curiae (art. 42-B): manifestação em 15 dias quando reconhecida relevância/especificidade.',
      'Decisão administrativa (art. 46): relatório, fundamentação e dispositivo sancionador.',
      'Recurso administrativo (art. 49): prazo de 10 dias da intimação ao superior hierárquico (com multa, tem efeito suspensivo!).',
      'Recolhimento da multa após decisão definitiva: 10 dias.',
      'IS PROCON-ES 137/2026 (assinada 28/12/2026 — conferir data de publicação no DIO-ES!): redução de 25% da multa de 1ª instância paga em até 30 dias corridos com Termo de Renúncia Expressa ao recurso.',
    ],
    keyTable: {
      caption: 'Prazos do Decreto nº 2.181/1997 (pós-Decreto 10.887/2021)',
      headers: ['Ato', 'Prazo', 'Base'],
      rows: [
        ['Defesa / impugnação escrita', '20 dias', 'art. 42'],
        ['Amicus curiae', '15 dias', 'art. 42-B'],
        ['Recurso administrativo', '10 dias (c/ efeito suspensivo se multa)', 'art. 49'],
        ['Recolhimento da multa definitiva', '10 dias', 'art. 55 / arts. 29–34'],
      ],
    },
    examTrap: 'Atenção: o prazo de defesa no art. 42 do Decreto 2.181 passou de 10 para 20 DIAS com o Decreto 10.887/2021; o prazo de recurso (art. 49) permanece 10 DIAS.',
  },
};
