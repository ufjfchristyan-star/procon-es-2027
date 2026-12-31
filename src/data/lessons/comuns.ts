import type { TopicLesson } from './consumidor';

export const COMUNS_LESSONS: Record<string, TopicLesson> = {
  // ===== LÍNGUA PORTUGUESA (11 tópicos) =====
  lp1: {
    legalBasis: 'Anexo II, item 1 — Compreensão e Interpretação',
    summaryBullets: [
      'Compreensão = o que ESTÁ escrito ("segundo o texto..."). Interpretação = dedução autorizada pelo texto ("infere-se que...").',
      '5 armadilhas: (1) extrapolação, (2) redução, (3) palavras absolutas ("sempre, nunca, apenas, exclusivamente"), (4) inversão de causa↔consequência, (5) confundir opinião citada com opinião do autor.',
      'Modalizadores (caiu na Avalia IBGE 2026 Q9!): palavras como "infelizmente", "certamente", "evidentemente" avaliam o enunciado inteiro e costumam vir entre vírgulas.',
      'Método: leia o enunciado primeiro → leia o texto → teste cada alternativa buscando a frase que a "prova".',
    ],
    examTrap: 'Na Q9 da Avalia 2026, "terrivelmente" modificava só um adjetivo; o modalizador do enunciado GLOBAL era "infelizmente"!',
  },
  lp2: {
    legalBasis: 'Anexo II, itens 2 e 3 — Tipologia, Coesão e Conectivos',
    summaryBullets: [
      'Tipos: Narrativo (sequência de fatos), Descritivo (características), Dissertativo-expositivo (explica), Dissertativo-argumentativo (defende tese), Injuntivo (orienta/manda).',
      'Coesão referencial: anáfora (retoma algo já dito) × catáfora (anuncia o que vem: "digo isto: estude"). "Este" = mais próximo; "aquele" = mais distante.',
      'Pronomes relativos: "cujo" (posse, NUNCA leva artigo depois), "onde" (lugar físico / estar em), "aonde" (movimento / ir a, chegar a), "donde" (origem / vir de — caiu na IBGE 2026 Q1!).',
      'Pares fatais de conectivos: "à medida que" (PROPORÇÃO) × "na medida em que" (CAUSA); "conquanto / posto que / embora" (CONCESSÃO + subjuntivo).',
    ],
    keyTable: {
      caption: 'Conectivos que mais caem (troca equivalente)',
      headers: ['Valor', 'Conectivos equivalentes'],
      rows: [
        ['Concessão', 'embora, conquanto, ainda que, posto que, malgrado'],
        ['Adversidade', 'mas, porém, contudo, todavia, entretanto, no entanto'],
        ['Causa', 'porque, já que, visto que, uma vez que, porquanto, na medida em que'],
        ['Conclusão', 'logo, portanto, por conseguinte, destarte, pois (pós-verbo)'],
        ['Proporção', 'à medida que, à proporção que, quanto mais... mais'],
      ],
    },
    examTrap: 'Nunca confunda "onde" (sempre lugar físico!) com "em que / na qual" (ideia abstrata: "a lei em que consta", não "a lei onde consta").',
  },
  lp3: {
    legalBasis: 'Acordo Ortográfico (Decreto nº 6.583/2008) — Anexo II, item 4',
    summaryBullets: [
      'Proparoxítonas: TODAS acentuadas. Paroxítonas: acentuadas se terminam em L-I-N-U-X R-Ã-O-P-S + ditongo (NÃO em ENS: "hifens, itens" sem acento!). Oxítonas: A(s), E(s), O(s), EM, ENS.',
      'Mudanças do Acordo: perdeu acento em ditongos abertos paroxítonos ("ideia, heroico, paranoicos, assembleia" — IBGE 2026 Q4!), em "oo/eem" ("voo, enjoo, leem, creem, veem") e em hiatos após ditongo ("feiura, baiuca"). Trema abolido.',
      'Hífen: letras IGUAIS = com hífen (micro-ondas, anti-inflamatório); DIFERENTES = sem hífen (autoescola, autoestima); vogal + R/S = junta e dobra (antissocial, autorretrato — IMASUL 2024 Q5!); prefixo + H = hífen.',
      '4 Porquês: "por que" (pergunta/motivo), "por quê" (fim de frase — IBGE 2026 Q14!), "porque" (resposta/causa), "porquê" (substantivo c/ artigo "o porquê").',
    ],
    examTrap: 'Pronúncias clássicas da Avalia (IMASUL 2024 Q10): ru-BRI-ca, re-COR-de, li-BI-do, gra-TUI-to e pu-DI-co são PAROXÍTONAS!',
  },
  lp4: {
    legalBasis: 'Anexo II, itens 5 e 8 — Classes de Palavras e Pronomes',
    summaryBullets: [
      'Variáveis × invariáveis: "anexas/inclusas" concordam ("em anexo" é invariável — IBGE 2026 Q10!); "meio" = um pouco é invariável ("meio preocupada"); "menos" é SEMPRE invariável.',
      'EU × MIM (IBGE 2026 Q8): antes de verbo no infinitivo (sujeito) = "EU" ("para eu chegar"); após preposição sem ser sujeito = "MIM" ("entre mim e você", "para mim, trabalhar...").',
      'CONOSCO × COM NÓS (IBGE 2026 Q3): use "com nós" apenas com reforço ("com nós todos / mesmos / próprios"). Sem reforço = "conosco".',
      'Próclise (antes do verbo) com atratores NRPQEIS: Negativas, Relativos, Pronomes indef./dem., Que/subordinativas, Exclamativas, "Em + gerúndio", advérbios curtos sem vírgula. Nunca inicie frase com pronome oblíquo!',
    ],
    examTrap: 'Na Q13 do IMASUL 2024 (Avalia), imperativo afirmativo pede ÊNCLISE ("Notifique-o imediatamente") — futuro do presente/pretérito proíbe ênclise!',
  },
  lp5: {
    legalBasis: 'Anexo II, item 5 — QUE, SE, Vozes Verbais e Sintaxe',
    summaryBullets: [
      'QUE: troca por "o qual/a qual" = pronome relativo; troca a oração por "ISSO" = conjunção integrante.',
      'SE: VTD + SE (aceita voz passiva) = Partícula Apassivadora (concorda no plural: "Lavraram-se autos"); VTI/VI/VL + SE = Índice de Indeterminação do Sujeito (SEMPRE singular: "Trata-se de infrações").',
      'Vozes verbais (IBGE 2026 Q7): "Os juízes se atribuíram..." = reflexiva; "Nós nos referimos..." = ativa (verbo pronominal); "Nada se disse..." = passiva sintética; "Se enriquece fácil" = ativa.',
      'Oração Adjetiva: RESTRITIVA (sem vírgula, limita o grupo) × EXPLICATIVA (com vírgula, generaliza p/ todos — muda o sentido!).',
    ],
    examTrap: 'Adjunto Adnominal × Complemento Nominal: adjetivo/advérbio = SEMPRE CN; abstrato + "de" agente = AA; abstrato + "de" paciente = CN.',
  },
  lp6: {
    legalBasis: 'Anexo II, item 6 — Concordância Verbal e Nominal',
    summaryBullets: [
      'HAVER (= existir / tempo decorrido) e FAZER (tempo/clima) são IMPESSOAIS → sempre no SINGULAR ("Havia itens", "Deve haver soluções", "Faz dois anos").',
      'ATENÇÃO (IBGE 2026 Q6!): HAVER como auxiliar ("haverão de chegar", "hão de existir") é PESSOAL e concorda com o sujeito!',
      'EXISTIR / OCORRER / ACONTECER são pessoais → concordam normalmente ("Devem existir provas").',
      '"É proibido entrada" (sem determinante = invariável) × "É proibida a entrada" (com determinante = concorda!).',
    ],
    examTrap: 'Troca favorita de banca: "Devem haver" (ERRADO) × "Deve haver" (CERTO) × "Devem existir" (CERTO).',
  },
  lp7: {
    legalBasis: 'Anexo II, item 7 — Regência e Crase',
    summaryBullets: [
      'Verbos campeões: IMPLICAR (= acarretar) e ACARRETAR são VTD (SEM "em"!); PREFERIR = "X a Y" (sem "mais/do que"!); ASSISTIR (ver) / VISAR (objetivar) / ASPIRAR (desejar) / OBEDECER = VTI ("a").',
      'Teste da crase: troque o feminino por masculino → se virar "ao", TEM crase ("à").',
      '6 Proibições absolutas: antes de masculino, verbo ("a partir"), artigo indefinido ("a uma empresa"), palavras repetidas ("frente a frente" — IMASUL 2024 Q15!), pronomes em geral (salvo senhora/àquela), "a" singular + plural.',
      '3 Facultativos (APN): após "até", antes de possessivo feminino singular ("a/à sua lei") e nome próprio feminino.',
    ],
    examTrap: '"Implica em multa" e "à partir de" são os dois erros mais frequentes em provas e em discursivas jurídicas!',
  },
  lp8: {
    legalBasis: 'Anexo II, item 8 — Pontuação',
    summaryBullets: [
      'As 4 Vírgulas Proibidas (ordem S-V-C): (1) entre sujeito e verbo; (2) entre verbo e objeto; (3) entre nome e complemento nominal; (4) usar só 1 vírgula p/ isolar termo intercalado.',
      'Vírgulas obrigatórias: aposto explicativo, vocativo, adjunto adverbial longo deslocado, oração adverbial anteposta, oração adjetiva explicativa e conjunções intercaladas ("portanto, porém").',
      'Vírgula antes do "e": quando os sujeitos das orações forem DIFERENTES ou quando tiver valor adversativo (= mas).',
      'Ponto e vírgula (;) separa itens extensos ou orações já com vírgulas; dois-pontos (:) anunciam enumeração/explicação/citação.',
    ],
    examTrap: 'Nunca coloque vírgula depois de sujeito longo achando que é "hora de respirar" — vírgula é sintaxe, não respiração!',
  },
  lp9: {
    legalBasis: 'Anexo II, item 10 — Reescrita de Frases',
    summaryBullets: [
      'Protocolo de 5 passos: (1) manteve sentido/conectivo? (2) manteve pontuação sem separar S-V? (3) ajustou concordância? (4) ajustou regência/crase? (5) ajustou tempo verbal e discurso?',
      'Passagem de discurso direto para indireto em pergunta (IBGE 2026 Q2!): substitua por "se" e TROQUE o ponto de interrogação por PONTO FINAL!',
      'Cuidado com "embora" (pede subjuntivo) e com omissão/inserção de vírgula em orações adjetivas (muda o sentido!).',
    ],
    examTrap: 'Na Q2 do IBGE 2026 (Avalia), 3 alternativas erradas mantinham o "?" no discurso indireto — o gabarito (D) usou ponto final!',
  },
  lp10: {
    legalBasis: 'Manual de Redação da Presidência da República (3ª ed., 2018) — Anexo II, item 11',
    summaryBullets: [
      'Atributos: clareza, precisão, objetividade, concisão, impessoalidade, formalidade, padronização e norma-padrão (IBGE 2026 Q15: evitar adjetivos redundantes e excesso de intercalações!).',
      'Padrão Ofício (3ª ed.): extinguiu distinção entre Aviso, Ofício e Memorando → tudo agora é OFÍCIO.',
      'Regras gráficas (corrigidas): fonte Calibri ou Carlito 12; margens: esq. mín. 3 cm, dir. 1,5 cm, sup./inf. 2 cm; Assunto em negrito COM ponto-final; parágrafos numerados só quando houver 3 ou mais (desde o 1º!).',
      'Somente 2 fechos: "Respeitosamente," (autoridades superiores) e "Atenciosamente," (mesma hierarquia/inferiores/particulares).',
      'Vocativo: "Excelentíssimo Senhor" só p/ Chefes de Poder (Presidente, Congresso, STF); demais = "Senhor". Abolidos "DD." e "Ilmo.".',
    ],
    examTrap: 'Pronome de tratamento leva verbo e possessivo na 3ª PESSOA ("Vossa Excelência designará seu assessor"), mas adjetivo concorda com o GÊNERO da pessoa!',
  },
  lp11: {
    legalBasis: 'Anexo II, item 9 — Semântica e Figuras de Linguagem',
    summaryBullets: [
      'Denotação (literal) × Conotação (figurada). Polissemia = vários sentidos relacionados (IMASUL 2024 Q7: "estetoscópio" não é polissêmico!).',
      'Parônimos jurídicos: ratificar (confirmar) × retificar (corrigir); infringir (violar lei) × infligir (aplicar pena); mandado (ordem) × mandato (cargo/procuração); deferir (conceder) × diferir (adiar); seção (setor) / sessão (reunião) / cessão (ceder).',
      'Figuras: metáfora (implícita), comparação (com "como"), metonímia (autor/obra, marca/produto), hipérbole (exagero), eufemismo (suavizar), ironia, antítese, paradoxo, prosopopeia (personificação).',
      'Evitar pleonasmos viciosos na Discursiva: "há anos atrás", "elo de ligação", "repetir de novo", "planejar antecipadamente".',
    ],
    examTrap: 'O PROCON "inflige" multa ao fornecedor que "infringiu" a lei — nunca inverta os dois verbos!',
  },

  // ===== ÉTICA, IMPROBIDADE, CRIMES, ANTICORRUPÇÃO E ABUSO (7 tópicos) =====
  et1: {
    legalBasis: 'CF/88 art. 37 + Princípios Éticos Públicos',
    summaryBullets: [
      'Ética (reflexão crítica sobre valores/princípios) × Moral (regras/costumes praticados). No serviço público, o padrão ético é mais exigente que o mínimo legal.',
      'Pilares: integridade, transparência, impessoalidade, interesse público, urbanidade, sigilo funcional e prevenção a conflitos de interesse.',
      'O servidor deve escolher sempre a opção mais benéfica ao bem comum entre duas opções igualmente legais.',
    ],
    examTrap: 'Um ato pode ser formalmente legal e ainda assim antiético (moralidade administrativa não se esgota na legalidade estrita).',
  },
  et2: {
    legalBasis: 'Lei nº 8.429/1992 (alt. Lei nº 14.230/2021)',
    summaryBullets: [
      'DOLO ESPECÍFICO obrigatório em TODOS os atos (art. 1º, §2º): acabou a improbidade culposa!',
      '3 tipos: Enriquecimento ilícito (art. 9º — rol exemplificativo), Dano ao erário (art. 10 — rol exemplificativo) e Violação a princípios (art. 11 — rol TAXATIVO!).',
      'Sanções (art. 12): Art. 9º = suspensão pol. até 14 anos + multa até valor acréscimo + proib. contratar 14 anos. Art. 10 = suspensão até 12 anos + multa até valor dano + proib. 12 anos. Art. 11 = SEM suspensão política e SEM perda de função (multa até 24× remuneração + proib. 4 anos)!',
      'Legitimidade ativa: MP (e PJ interessada conforme interpretação do STF). Prescrição: 8 anos da ocorrência do fato (ou cessação em infrações permanentes).',
    ],
    keyTable: {
      caption: 'Sanções da Improbidade (pós-Lei 14.230/2021)',
      headers: ['Artigo', 'Susp. direitos pol.', 'Perda função', 'Proib. contratar'],
      rows: [
        ['Art. 9º (Enriquecimento)', 'até 14 anos', 'Sim', 'até 14 anos'],
        ['Art. 10 (Dano ao erário)', 'até 12 anos', 'Sim', 'até 12 anos'],
        ['Art. 11 (Princípios)', 'NÃO', 'NÃO', 'até 4 anos'],
      ],
    },
    examTrap: 'O rol do art. 11 (princípios) virou TAXATIVO, e a conduta não gera mais perda de função nem suspensão de direitos políticos!',
  },
  et3: {
    legalBasis: 'Código Penal arts. 312–327',
    summaryBullets: [
      'Peculato (art. 312): apropriação/desvio/furto de bem público em razão do cargo (admite peculato culposo — reparação antes da sentença irrecorrível extingue punibilidade!).',
      'Concussão (art. 316): EXIGIR vantagem indevida (crime formal).',
      'Corrupção passiva (art. 317): SOLICITAR, RECEBER ou ACEITAR PROMESSA de vantagem indevida.',
      'Prevaricação (art. 319): retardar/deixar de praticar ato de ofício p/ satisfazer interesse ou sentimento PESSOAL.',
      'Excesso de exação (art. 316, §1º): exigir tributo/contribuição que sabe ou deveria saber indevido. Advocacia administrativa (art. 321). Conceito amplo de funcionário público (art. 327).',
    ],
    examTrap: 'Verbo-chave define o crime: EXIGIR = concussão (316); SOLICITAR/RECEBER = corrupção passiva (317); SENTIMENTO PESSOAL = prevaricação (319).',
  },
  et4: {
    legalBasis: 'Lei nº 12.846/2013 + Dec. 11.129/2022 + Dec. ES 3.956-R/2016',
    summaryBullets: [
      'Responsabilidade OBJETIVA administrativa e civil de PESSOAS JURÍDICAS (não exclui resp. individual subjetiva dos dirigentes).',
      'Sanções administrativas (art. 6º): multa de 0,1% a 20% do faturamento bruto do ano anterior (ou R$ 6 mil a R$ 60 mi se impossível estimar) + publicação extraordinária da decisão.',
      'Acordo de leniência: isenta publicação extraordinária e proibição de incentivos, reduz multa em até 2/3. No ES (Dec. 3.956-R/2016): competência indelegável do Secretário da SECONT; PIP sigiloso 90d; PAR 180d (defesa 30d, recurso 15d c/ efeito suspensivo!).',
      'Prescrição: 5 anos da ciência da infração.',
    ],
    examTrap: 'Atenção: a Lei Anticorrupção pune PJ de forma OBJETIVA; já a Improbidade (8.429) exige DOLO específico!',
  },
  et5: {
    legalBasis: 'Lei nº 13.869/2019 (Abuso de Autoridade)',
    summaryBullets: [
      'Exige DOLO ESPECÍFICO (art. 1º, §1º): finalidade de prejudicar outrem, beneficiar a si/terceiro, ou mero capricho/satisfação pessoal.',
      'Divergência na interpretação de lei ou avaliação de fatos/provas NÃO configura abuso de autoridade (§2º).',
      'Ação penal: pública incondicionada (admite privada subsidiária).',
      'Efeitos da condenação (art. 4º): reparação do dano; inabilitação por 1–5 anos e perda do cargo (estas 2 últimas NÃO automáticas — exigem reincidência em crime da lei e motivação expressa!).',
    ],
    examTrap: 'Perda do cargo e inabilitação na Lei 13.869/2019 NÃO são automáticas e exigem reincidência em crime de abuso de autoridade!',
  },
  et6: {
    legalBasis: 'Decreto ES nº 1.595-R/2005 (alt. Decretos 1.687-R/2006 e 1.826-R/2007)',
    summaryBullets: [
      'Aplica-se aos servidores civis do Poder Executivo do ES (Administração Direta, autárquica e fundacional — inclui PROCON-ES!).',
      'Deveres: urbanidade, presteza, sigilo, zelo, declarar conflito de interesses e reportar irregularidades.',
      'Brindes: permitidos apenas sem valor comercial relevante e distribuídos de forma generalizada, respeitando os limites clássicos de R$ 100 por brinde e R$ 200 por ano da mesma fonte (conferir redação literal no PDF!).',
      'Conselho de Ética Pública (7 membros) × Comissão de Ética do órgão (3 membros).',
      'Sanção ética: censura ética (não aplica demissão nem suspensão — matéria disciplinar de PAD!).',
    ],
    examTrap: 'Comissão de Ética NÃO demite nem suspende servidor — aplica censura ética (e pode encaminhar ao órgão disciplinar se for o caso).',
  },
  et7: {
    legalBasis: 'Código Penal arts. 328–337-A',
    summaryBullets: [
      'Usurpação de função pública (art. 328). Resistência (art. 329 — violência/ameaça p/ impedir ato legal). Desobediência (art. 330 — descumprir ordem legal). Desacato (art. 331 — ofender funcionário no exercício ou em razão da função).',
      'Corrupção ativa (art. 333): OFERECER ou PROMETER vantagem indevida a funcionário público (não existe "solicitar" na ativa!).',
      'Descaminho (art. 334 — iludir tributo) × Contrabando (art. 334-A — mercadoria proibida).',
      'Subtração/inutilização de livro/documento (art. 337) e sonegação de contribuição previdenciária (art. 337-A).',
    ],
    examTrap: 'Atenção no art. 333 (corrupção ativa): se o particular apenas CEDEU ao pedido do servidor (sem oferecer nem prometer), não há crime de corrupção ativa!',
  },

  // ===== RACIOCÍNIO LÓGICO (9 tópicos) =====
  rl1: {
    legalBasis: 'Anexo II, item 1 — Proposições e Tabela-Verdade',
    summaryBullets: [
      'Proposição = frase declarativa (V ou F). Perguntas, ordens, exclamações e sentenças abertas ("x + 1 = 3") NÃO são proposições.',
      'Linhas da tabela-verdade = 2^n (n = proposições simples distintas).',
      'E (∧): só V se todas V. OU (∨): só F se todas F. OU...OU (⊻): V se diferentes. SE...ENTÃO (→): só F no caso V → F (Vera Fischer!). SSE (↔): V se iguais.',
    ],
    examTrap: 'Falso → Falso é VERDADEIRO na tabela-verdade da condicional!',
  },
  rl2: {
    legalBasis: 'Anexo II, item 3 — Equivalências e Negações',
    summaryBullets: [
      'Equivalências de (p → q): (1) contrapositiva (~q → ~p) e (2) disjunção NE-OU-MA (~p ∨ q).',
      'Negação de (p → q) = MANÉ: p ∧ ~q (mantém a 1ª E nega a 2ª — IBGE 2026 Q24!).',
      'De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q; ~(p ∨ q) ≡ ~p ∧ ~q.',
      'Quantificadores: negação de "Todo A é B" = "Algum A não é B"; negação de "Algum A é B" = "Nenhum A é B" (IBGE 2026 Q20!).',
    ],
    examTrap: 'A negação de "Se chove, molha" NÃO é "Se não chove, não molha" — é "Chove E NÃO molha"!',
  },
  rl3: {
    legalBasis: 'Anexo II, itens 4 e 5 — Argumentação e Venn',
    summaryBullets: [
      'Silogismos com Venn: "Todo A é B" = A dentro de B; "Nenhum A é B" = bolas separadas (IBGE 2026 Q17!); "Algum A é B" = há elemento na interseção.',
      'Validade de argumento: assuma premissas V e tente fazer a conclusão F. Se der contradição → válido!',
      'Verdades e mentiras (IBGE 2026 Q25): teste uma hipótese por vez (suponha A=V e cheque se todas as frases fecham sem contradição).',
    ],
    examTrap: '"Todo A é B" não significa que "Todo B é A" — a bola B pode ter elementos fora de A!',
  },
  rl4: {
    legalBasis: 'Anexo II, item 6 — Teoria dos Conjuntos',
    summaryBullets: [
      'Fórmula de 2 conjuntos: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
      'Em pesquisas com "nenhum": primeiro faça (Total − Nenhum) para achar n(A ∪ B) — caiu na IBGE 2026 Q23!',
      'Em 3 conjuntos: preencha SEMPRE do centro (A ∩ B ∩ C) para fora!',
    ],
    examTrap: 'Nunca some os percentuais brutos de A e B sem subtrair a interseção — você conta o meio duas vezes!',
  },
  rl5: {
    legalBasis: 'Apoio quantitativo — Porcentagem e Regra de Três',
    summaryBullets: [
      '10% = divida por 10; 1% = divida por 100. Desconto d% = × (1 − d/100); aumento a% = × (1 + a/100).',
      'Aumentos/descontos sucessivos NÃO se somam: +10% e −10% = 1,10 × 0,90 = 0,99 (queda de 1%!).',
      'Regra de três: confira sempre se as grandezas são diretamente ou inversamente proporcionais (mais velocidade = menos tempo!).',
    ],
    examTrap: 'Um aumento de 50% seguido de redução de 50% não volta ao preço inicial: cai 25%!',
  },
  rl6: {
    legalBasis: 'Anexo II, item 2 — Tautologia, Contradição e Contingência',
    summaryBullets: [
      'Tautologia: coluna final SEMPRE V (ex.: p ∨ ~p).',
      'Contradição: coluna final SEMPRE F (ex.: p ∧ ~p).',
      'Contingência: tem pelo menos um V e um F na coluna final.',
    ],
    examTrap: 'Dizer que uma frase é tautologia independe do valor real de p — ela é sempre verdadeira pela estrutura lógica.',
  },
  rl7: {
    legalBasis: 'Anexo II, item 7 — Contagem e Probabilidade',
    summaryBullets: [
      'PFC: etapas simultâneas/sucessivas ("E") = MULTIPLICA; casos alternativos ("OU") = SOMA.',
      'Ordem IMPORTA → Arranjo A(n,p) = n!/(n−p)!. Ordem NÃO importa (equipe/comissão) → Combinação C(n,p) = n!/[p!(n−p)!].',
      'Permutação com repetição: divide pelo fatorial de cada letra repetida.',
      'Probabilidade = favoráveis / possíveis. Complementar: P(não ocorrer) = 1 − P(ocorrer).',
    ],
    examTrap: 'Para formar comissão de 3 pessoas entre 10, a ordem não importa → use Combinação (não Arranjo)!',
  },
  rl8: {
    legalBasis: 'Anexo II, item 8 — Raciocínio Sequencial, Espacial e Temporal',
    summaryBullets: [
      'Sequências numéricas (IBGE 2026 Q16): cheque PA, PG, quadrados perfeitos (1, 4, 9, 16, 25, 36...), soma de anteriores ou sequências intercaladas.',
      'Encontros periódicos (ciclistas, ônibus, alarmes — IBGE 2026 Q21): resolva com MMC!',
      'Dias da semana: divida o número de dias por 7 e conte apenas o RESTO da divisão.',
    ],
    examTrap: 'Em problemas de "encontro no ponto de partida", use sempre MMC (não MDC!).',
  },
  rl9: {
    legalBasis: 'Anexo II, item 9 — Gráficos e Tabelas',
    summaryBullets: [
      'Leia primeiro título, legenda e unidade dos eixos (mil, milhão, %).',
      'Diferença entre variação ABSOLUTA (em pontos percentuais: de 20% para 25% = +5 p.p.) e variação RELATIVA (+25%!).',
      'Atenção à área de figuras simples se cobrada junto com tabelas/medidas (trapézio: [(B+b)×h]/2 — IBGE 2026 Q22!).',
    ],
    examTrap: 'Não confunda "pontos percentuais" (subtração direta) com "por cento de aumento" (divisão pelo valor inicial).',
  },

  // ===== NOÇÕES DE INFORMÁTICA (7 tópicos) =====
  in1: {
    legalBasis: 'Anexo II, item 2 — Windows 10, 11 e posteriores',
    summaryBullets: [
      'Atalhos: Win+E (Explorador), Win+L (Bloquear), Win+D (Área de Trabalho), Win+Shift+S (Captura), Win+V (Histórico transferência), Ctrl+Shift+Esc (Gerenciador de Tarefas).',
      'Arrastar arquivo: MESMA unidade = MOVE; UNIDADES diferentes = COPIA. (Ctrl força cópia; Shift força mover.)',
      'Shift + Delete: exclui direto sem passar pela Lixeira.',
      'Caracteres proibidos em nomes de arquivo: \\ / : * ? " < > |.',
    ],
    examTrap: 'Ctrl+Alt+Del abre menu de segurança; Ctrl+Shift+Esc abre direto o Gerenciador de Tarefas!',
  },
  in2: {
    legalBasis: 'Anexo II, item 3 — Microsoft Office 365 e equivalentes',
    summaryBullets: [
      'Excel PT-BR: : significa "ATÉ" (intervalo contínuo); ; significa "E" (células avulsas).',
      'Fórmulas-chave: SOMA, MÉDIA, SE(teste;V;F), CONT.SE, CONT.NÚM vs CONT.VALORES, SOMASE, PROCV(valor;matriz;col;FALSO), PROCX.',
      'Referência absoluta: $A$1 (trava linha e coluna ao arrastar!). $A1 trava coluna; A$1 trava linha.',
      'Word PT-BR: Ctrl+N (Negrito), Ctrl+S (Sublinhado), Ctrl+B (Salvar!), Ctrl+T (Selecionar tudo), Ctrl+L (Localizar), Ctrl+U (Substituir).',
    ],
    examTrap: 'No Word em português, Ctrl+S é SUBLINHADO (não Salvar!) — Salvar é Ctrl+B!',
  },
  in3: {
    legalBasis: 'Anexo II, itens 5 e 6 — Internet, Navegadores e Nuvem',
    summaryBullets: [
      'Intranet = rede privada interna (usa HTTP/HTTPS). Extranet = acesso externo controlado.',
      'HTTPS = TLS/criptografia em trânsito (não garante sozinho que o site não seja golpe!).',
      'Navegadores: Ctrl+Shift+T (reabre aba fechada), Ctrl+H (histórico), Ctrl+J (downloads), Ctrl+Shift+N (anônima Chrome/Edge) / Ctrl+Shift+P (privada Firefox).',
      'Nuvem: IaaS (infra/VMs), PaaS (plataforma p/ devs), SaaS (software pronto no navegador — Gmail, Docs, Microsoft 365).',
    ],
    examTrap: 'Guia anônima NÃO esconde sua navegação do provedor de internet, da rede do órgão nem do site acessado!',
  },
  in4: {
    legalBasis: 'Anexo II, item 7 — Segurança da Informação',
    summaryBullets: [
      'Princípios C-I-D-A: Confidencialidade, Integridade, Disponibilidade e Autenticidade.',
      'Ameaças: Phishing (engenharia social p/ roubar dados), Ransomware (criptografa e pede resgate — defesa: backup offline!), Worm (propaga sozinho na rede), Vírus (precisa de hospedeiro), Trojan (finge ser útil, não se replica), DDoS (ataca disponibilidade).',
      'Backup: Completo (tudo), Incremental (mudou desde o ÚLTIMO backup qualquer), Diferencial (mudou desde o último COMPLETO).',
      'MFA/2FA = combina fatores (sabe + tem + é). Firewall filtra tráfego de rede (não remove vírus!).',
    ],
    examTrap: 'Trojan NÃO se autorreplica pela rede; quem se propaga sozinho explorando falhas é o WORM!',
  },
  in5: {
    legalBasis: 'Anexo II, item 1 — Hardware e Software',
    summaryBullets: [
      'RAM: volátil (perde dados ao desligar), rápida, guarda programas em execução.',
      'ROM: não volátil, leitura básica de inicialização (BIOS/UEFI). Cache: ultrarrápida na CPU.',
      'SSD (memória flash, sem partes móveis, rápido) × HDD (disco magnético).',
      'Periféricos: entrada (teclado, mouse, scanner), saída (monitor, impressora), entrada/saída (touchscreen, pendrive, multifuncional).',
    ],
    examTrap: 'A memória RAM é volátil e de escrita/leitura; quem é não volátil para boot é a ROM!',
  },
  in6: {
    legalBasis: 'Anexo II, item 4 — E-mail, Colaboração e Videoconferência',
    summaryBullets: [
      'Para (destinatário), CC (cópia visível), CCO (cópia oculta — protege endereços!).',
      'Protocolos: SMTP (ENVIO), IMAP (recebe e sincroniza no servidor), POP3 (baixa localmente e geralmente remove).',
      'Colaboração/videoconferência: Teams, Meet, Zoom — controle de compartilhamento de tela, permissões de edição/comentário/leitura.',
    ],
    examTrap: 'SMTP = ENVIO (Sua Mensagem Tá Partindo!). IMAP mantém e-mails sincronizados em vários aparelhos.',
  },
  in7: {
    legalBasis: 'Lei nº 13.709/2018 (LGPD — ênfase arts. 23–32)',
    summaryBullets: [
      'Dado sensível (art. 5º, II): origem racial/étnica, religião, opinião política, sindicato, saúde, vida sexual, genético ou biométrico.',
      'Qualidade dos dados (art. 6º, V — IMASUL 2024 Q38!): exatidão, clareza, relevância e atualização.',
      'Consentimento (art. 8º — IMASUL 2024 Q39!): finalidade determinada; autorizações genéricas são NULAS; ônus da prova é do controlador; revogável a qualquer tempo.',
      'Poder Público (arts. 23–32): finalidade pública, indicar encarregado (DPO), dispensa consentimento p/ políticas públicas c/ transparência; ANPD pode exigir relatório de impacto (art. 32).',
      'Responsabilidade (art. 42, §1º, I — IMASUL 2024 Q37!): operador responde SOLIDARIAMENTE quando descumprir a lei ou não seguir instruções lícitas do controlador!',
    ],
    examTrap: 'Consentimento genérico é SEMPRE nulo na LGPD (art. 8º, §4º) — tanto para dados comuns quanto para dados sensíveis!',
  },

  // ===== DISCURSIVA (7 tópicos) =====
  d1: {
    legalBasis: 'Edital 001/2026 — Tabela 14.2 e item 14.7',
    summaryBullets: [
      'Estrutura: 3 Estudos de Caso (15–20 linhas manuscritas cada), valendo 20 pts cada (total 60 pts; mínimo 30/60 no total).',
      'Proporção por caso: 10 pts Técnico-Científico + 5 pts Argumentação/Senso Crítico + 5 pts Língua Portuguesa. Cascata: zero técnico zera argumentação; zero em ambos zera português!',
      'Molde seguro (17–19 linhas): P1 Tese/Item a (4–5 linhas) → P2 Fundamentação/Subsunção/Item b (8–9 linhas) → P3 Solução prática/Item c (4–5 linhas).',
      'Causas de zero (14.7): fuga ao tema, tipologia errada, desestruturação acentuada, lápis/tinta ≠ azul ou preta, ilegível, identificação do candidato.',
    ],
    examTrap: 'Abaixo de 15 linhas perde pontos (14.7.1); acima de 20 linhas é desconsiderado (14.5). Escreva entre 17 e 19 linhas!',
  },
  d2: {
    legalBasis: 'CDC arts. 12–25',
    summaryBullets: [
      'Identifique primeiro se o caso relata ACIDENTE de consumo (fato — arts. 12–14) ou inadequação de qualidade/quantidade (vício — arts. 18–20).',
      'Destaque sempre o papel do comerciante (subsidiário no fato, solidário no vício!) e a responsabilidade subjetiva apenas do profissional liberal.',
      'Cite as opções do consumidor (art. 18, §1º — 30 dias ou uso imediato se bem essencial — §3º) e os prazos (art. 26/27).',
    ],
    examTrap: 'Na discursiva, citar apenas "o CDC protege" sem indicar o artigo específico perde pontos no critério técnico (/10).',
  },
  d3: {
    legalBasis: 'CDC arts. 30–54 + Decreto nº 7.962/2013',
    summaryBullets: [
      'Em oferta/publicidade: cite vinculação (art. 30), recusa (art. 35), enganosidade/abusividade (art. 37) e ônus do patrocinador (art. 38).',
      'Em compra online: cite arrependimento em 7 dias (art. 49) + dever de informação/cancelamento na mesma ferramenta (Dec. 7.962 arts. 4º–5º).',
      'Em cláusula abusiva: afirme nulidade de pleno direito (art. 51) + destaque obrigatório em contratos de adesão (art. 54, §4º).',
    ],
    examTrap: 'Sempre mencione devolução imediata e integral, inclusive frete, no direito de arrependimento (art. 49, par. único).',
  },
  d4: {
    legalBasis: 'Lei nº 14.181/2021 + Dec. 11.150/2022 + STF ADPFs 1005/1006/1097',
    summaryBullets: [
      'Conceitue superendividamento (art. 54-A, §1º — pessoa natural de boa-fé + mínimo existencial).',
      'Indique práticas proibidas na oferta de crédito (art. 54-C) e o valor vigente do mínimo existencial: R$ 600,00 (Dec. 11.567/2023) + decisão STF (ADPFs 1005/1006/1097 — revisão anual pelo CMN e limite frente ao consignado).',
      'Conclua com audiência conciliatória e plano de pagamento em até 5 anos (art. 104-A).',
    ],
    examTrap: 'Não escreva mais "25% do salário mínimo" — o valor vigente é R$ 600,00!',
  },
  d5: {
    legalBasis: 'CDC arts. 55–57 + Decreto nº 2.181/1997 + LC ES 373/2006',
    summaryBullets: [
      'Fundamente o poder de polícia administrativo do PROCON-ES (autarquia estadual — LC ES 373/2006) e a autoexecutoriedade com exceção da cobrança forçada da multa.',
      'Cite as etapas processuais: notificação (art. 55, §4º CDC), auto de infração, defesa em 20 dias (art. 42 Dec. 2.181), decisão motivada (art. 46), recurso em 10 dias com efeito suspensivo se multa (art. 49).',
      'Dosimetria (art. 57 CDC): gravidade, vantagem auferida e condição econômica; atenção ao §2º (MP 1.393/2026) se o caso envolver combustíveis!',
    ],
    examTrap: 'Destaque sempre contraditório, ampla defesa e motivação — sem isso o auto de infração é nulo!',
  },
  d6: {
    legalBasis: 'CF/88 + Leis 8.987/95, 13.460/17 e 14.133/21',
    summaryBullets: [
      'Mapeie os institutos centrais pedidos: elementos/atributos do ato administrativo (COFIFOMO/PATI), anulação vs. revogação vs. convalidação, responsabilidade civil do Estado (CF art. 37, §6º — risco administrativo).',
      'Em serviços públicos: cite continuidade, modicidade tarifária, ouvidoria em 30 dias (Lei 13.460/17) e encampação vs. caducidade (Lei 8.987/95).',
      'Em licitações/contratos: cite modalidades, dispensa vs. inexigibilidade e fiscalização (Lei 14.133/21).',
    ],
    examTrap: 'Não cite a antiga Lei 8.666/1993 como vigente — fundamente sempre na Lei 14.133/2021!',
  },
  d7: {
    legalBasis: 'LINDB + Código Civil + Lei 14.905/2024 + Leis Especiais',
    summaryBullets: [
      'Em conflito contratual/responsabilidade: aponte boa-fé objetiva (art. 422 CC), função social (art. 421), excludentes e juros/correção pela Lei 14.905/2024 (IPCA + SELIC deduzido IPCA).',
      'Em desconsideração: contraste SEMPRE a Teoria Maior (art. 50 CC — exige abuso) com a Teoria Menor (art. 28, §5º CDC — basta obstáculo ao ressarcimento).',
      'Em atuação estatal em matéria privada: cite os arts. 20–24 e 28 da LINDB.',
    ],
    examTrap: 'Sempre indique expressamente se a relação é paritária (CC) ou de consumo (CDC), pois isso muda drasticamente o regime de nulidade e desconsideração!',
  },
};
