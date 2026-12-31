import { SubjectId } from '../types';

export interface PocketGuideCard {
  id: string;
  subjectId: SubjectId;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  tip?: string;
}

export const POCKET_GUIDES: PocketGuideCard[] = [
  // ===== LÍNGUA PORTUGUESA (8 cartões completos!) =====
  {
    id: 'pg-pt-1',
    subjectId: 'portugues',
    title: '1. Conectivos & Trocas de Prova',
    subtitle: 'Coesão sequencial (Anexo II, item 3)',
    headers: ['Valor', 'Conectivos equivalentes', 'Cuidado / Exemplo'],
    rows: [
      ['Concessão', 'embora, conquanto, ainda que, mesmo que, posto que, malgrado', 'Pede subjuntivo: "Embora seja..."'],
      ['Oposição', 'mas, porém, contudo, todavia, entretanto, no entanto', 'Introduz ideia mais forte'],
      ['Causa', 'porque, já que, visto que, uma vez que, porquanto, na medida em que', 'NUNCA "à medida em que"'],
      ['Conclusão', 'logo, portanto, por conseguinte, destarte, pois (pós-verbo)', 'Entre vírgulas se deslocado'],
      ['Proporção', 'à medida que, à proporção que, quanto mais... mais', '≠ "na medida em que" (causa)'],
      ['Consequência', 'tão/tanto... que, de modo que, de forma que', 'Resultado da oração anterior'],
      ['Condição', 'se, caso, desde que (+subj.), contanto que, salvo se', '"desde que" + indic. = tempo'],
    ],
  },
  {
    id: 'pg-pt-2',
    subjectId: 'portugues',
    title: '2. Raio-X do QUE e do SE',
    subtitle: 'Morfossintaxe e vozes verbais (item 5)',
    headers: ['Forma', 'Teste / Estrutura', 'Classificação & Concordância'],
    rows: [
      ['QUE', 'Troca por "o qual / a qual"', 'Pronome relativo (oração adjetiva)'],
      ['QUE', 'Troca a oração por "ISSO"', 'Conjunção integrante (substantiva)'],
      ['SE (PA)', 'VTD/VTDI + SE (aceita passiva)', 'Partícula apassivadora: CONCORDA ("Lavraram-se autos")'],
      ['SE (IIS)', 'VTI / VI / VL + SE (com prep.)', 'Indeterminação: SEMPRE SINGULAR ("Trata-se de leis")'],
      ['SE (refl.)', 'Sujeito age sobre si mesmo', 'Reflexivo ("Os juízes se atribuíram...")'],
    ],
    tip: 'Em "Nós nos referimos...", referir-se é verbo pronominal = voz ATIVA (Avalia IBGE 2026 Q7).',
  },
  {
    id: 'pg-pt-3',
    subjectId: 'portugues',
    title: '3. Crase: Obrigatória, Proibida e Facultativa',
    subtitle: 'Regra matriz: troque feminino por masculino → "ao" = TEM crase',
    headers: ['Categoria', 'Casos principais', 'Exemplo'],
    rows: [
      ['Obrigatória', 'Locuções fem., horas exatas, "à moda de"', 'à vista, às vezes, às 14h, à medida que'],
      ['PROIBIDA', 'Masculino, verbo, art. indefinido, repetidas, pronomes, "a" sing. + plural', 'a prazo, a partir, a uma loja, frente a frente, a ela, a leis'],
      ['Facultativa (APN)', 'Após "até", possessivo fem. sing., nome próprio fem.', 'até a/à loja; a/à sua defesa; a/à Maria'],
      ['Especial: àquela', 'Verbo pede "a" + aquele/aquela/aquilo', 'Refiro-me àquela norma (a + aquela)'],
    ],
  },
  {
    id: 'pg-pt-4',
    subjectId: 'portugues',
    title: '4. Regência dos 12 Verbos Campeões',
    subtitle: 'Anexo II, item 7 (e erros graves na Discursiva)',
    headers: ['Verbo', 'Regência correta', 'Erro proibido'],
    rows: [
      ['implicar (= gerar)', 'VTD (SEM "em"!)', '✗ implica em multa'],
      ['acarretar', 'VTD (SEM "em"!)', '✗ acarreta em juros'],
      ['assistir (= ver)', 'VTI ("a")', '✗ assistiu a audiência'],
      ['visar (= objetivar)', 'VTI ("a")', '✗ visa a proteção'],
      ['aspirar (= desejar)', 'VTI ("a")', '✗ aspira o cargo'],
      ['obedecer / desobedecer', 'VTI ("a")', '✗ obedece as normas'],
      ['preferir', 'VTDI ("X a Y")', '✗ prefere mais X do que Y'],
      ['chegar / ir', 'VI ("a")', '✗ chegou no PROCON'],
      ['esquecer / lembrar', 'sem pron.: VTD / c/ pron.: de', '✗ esqueceu do prazo'],
      ['informar / notificar', 'alguém DE algo / algo A alguém', '✗ notificou-lhe de...'],
    ],
  },
  {
    id: 'pg-pt-5',
    subjectId: 'portugues',
    title: '5. Próclise (NRPQEIS) & Colocação',
    subtitle: 'Anexo II, item 8 (onde vai o pronome oblíquo)',
    headers: ['Letra', 'Fator atrator de próclise', 'Exemplo'],
    rows: [
      ['N', 'Negativas (não, nunca, jamais, nada, ninguém)', 'Não se aplica o art. 14'],
      ['R', 'Relativos (que, qual, cujo, onde, quem)', 'A lei que lhe protege'],
      ['P', 'Pronomes indef./dem. (tudo, todos, algo, isso)', 'Tudo se resolve'],
      ['Q', 'Conjunções subordinativas (embora, se, quando, porque)', 'Embora se trate de vício'],
      ['E', 'Exclamativas / Interrogativas / Optativas', 'Quem me dera!'],
      ['I', 'Em + gerúndio', 'Em se tratando de consumo'],
      ['S', 'Advérbios curtos sem vírgula (já, sempre, ainda, só)', 'Já se sabe da regra'],
    ],
    tip: 'NUNCA inicie frase com pronome oblíquo ("Informe-me", não "Me informe"). Imperativo afirmativo = ênclise!',
  },
  {
    id: 'pg-pt-6',
    subjectId: 'portugues',
    title: '6. As 4 Vírgulas Proibidas & Reescrita',
    subtitle: 'Ordem direta S-V-C-A + Discurso indireto',
    headers: ['Proibição', 'Errado (✗)', 'Certo (✓)'],
    rows: [
      ['Sujeito ≠ Verbo', 'O fornecedor infrator, pagará multa.', 'O fornecedor infrator pagará multa.'],
      ['Verbo ≠ Objeto', 'O PROCON aplicou, multa ao réu.', 'O PROCON aplicou multa ao réu.'],
      ['Nome ≠ Comp. Nominal', 'A defesa, do consumidor é obrigatória.', 'A defesa do consumidor é obrigatória.'],
      ['Só 1 vírgula intercalada', 'O réu, segundo o auto recorreu.', 'O réu, segundo o auto, recorreu.'],
      ['Discurso indireto', 'Perguntou se queriam saber?', 'Perguntou se queriam saber.'],
    ],
    tip: 'Retirar vírgulas de oração adjetiva explicativa transforma em restritiva e ALTERA o sentido!',
  },
  {
    id: 'pg-pt-7',
    subjectId: 'portugues',
    title: '7. Concordância & Acordo Ortográfico',
    subtitle: 'Haver/Existir, Anexo, Hífen e Porquês',
    headers: ['Tema', 'Regra de ouro', 'Exemplos'],
    rows: [
      ['Haver (= existir/tempo)', 'Impessoal → SINGULAR (mas auxiliar concorda!)', 'Havia itens / Deve haver / Hão de existir'],
      ['Fazer (tempo/clima)', 'Impessoal → SINGULAR', 'Faz dois anos (nunca "fazem")'],
      ['Anexo / Incluso / Meio', '"anexas/inclusas" variam; "em anexo" e "meio" (adv.) NÃO', 'Seguem anexas / meio cansada'],
      ['Hífen', 'Iguais = hífen; diferentes = junta; +R/S = dobra', 'micro-ondas, autoestima, antissocial'],
      ['Ditongos paroxítonos', 'Perderam acento (e também oo/eem/trema)', 'ideia, paranoico, voo, leem, cinquenta'],
      ['4 Porquês', 'pergunta / fim frase / resposta / substantivo', 'por que / por quê? / porque / o porquê'],
    ],
  },
  {
    id: 'pg-pt-8',
    subjectId: 'portugues',
    title: '8. Redação Oficial (Manual 3ª ed., 2018)',
    subtitle: 'Anexo II, item 11 — Versão corrigida',
    headers: ['Item', 'Regra oficial (3ª edição)'],
    rows: [
      ['Padrão Ofício', 'Extinguiu distinção Aviso/Ofício/Memorando → tudo é OFÍCIO'],
      ['Fonte e margens', 'Calibri ou Carlito 12; esq. mín. 3 cm; dir. 1,5 cm; sup./inf. 2 cm'],
      ['Assunto', 'Em negrito, sem verbo, COM ponto-final'],
      ['Numeração de parágrafos', 'Apenas se houver 3 ou mais parágrafos (desde o 1º!)'],
      ['Fechos (apenas 2!)', 'Respeitosamente, (superior) | Atenciosamente, (igual/inferior/particular)'],
      ['Vocativo', 'Excelentíssimo Senhor (só Chefes de Poder) | Senhor (demais)'],
      ['Concordância tratamento', 'Verbo/possessivo na 3ª pessoa; adjetivo acompanha o gênero da pessoa'],
    ],
  },

  // ===== CONSUMIDOR =====
  {
    id: 'pg-cdc-1',
    subjectId: 'consumidor',
    title: 'Prazos Essenciais CDC & Decreto 2.181',
    subtitle: 'Alta incidência na Objetiva e Discursiva',
    headers: ['Instituto', 'Prazo', 'Base legal'],
    rows: [
      ['Arrependimento (fora da loja)', '7 dias corridos (c/ devolução frete)', 'CDC art. 49'],
      ['Validade padrão do orçamento', '10 dias', 'CDC art. 40'],
      ['Sanar vício do produto', '30 dias (salvo bem essencial)', 'CDC art. 18, §1º e §3º'],
      ['Decadência vício aparente', '30d não durável / 90d durável', 'CDC art. 26'],
      ['Prescrição fato (acidente)', '5 anos do conhecimento dano+autoria', 'CDC art. 27'],
      ['Retificar dado inexato SPC/Serasa', '5 dias úteis', 'CDC art. 43, §3º'],
      ['Negativação máx. / Positivo máx.', '5 anos (CDC) / 15 anos (Lei 12.414)', 'CDC art. 43 / Lei 12.414'],
      ['Defesa escrita PROCON (Dec. 2.181)', '20 dias (red. Dec. 10.887/21)', 'Dec. 2.181 art. 42'],
      ['Amicus curiae / Recurso PROCON', '15 dias / 10 dias (suspensivo se multa)', 'Dec. 2.181 arts. 42-B e 49'],
      ['Multa combustíveis (MP 1.393/26)', 'R$ 20 mil a R$ 500 mi', 'CDC art. 57, §2º'],
      ['Mínimo existencial vigente', 'R$ 600,00 (STF ADPFs 1005/1006/1097)', 'Dec. 11.150 / 11.567'],
    ],
  },

  // ===== DIREITO PÚBLICO =====
  {
    id: 'pg-pub-1',
    subjectId: 'publico',
    title: 'Atos, Polícia, Controle & Licitações',
    subtitle: 'Síntese de bolso — Direito Público',
    headers: ['Tema', 'Resumo direto'],
    rows: [
      ['CO-FI-FO-M-O', 'Vinculados: CO, FI, FO | Podem ser discric.: M, O | Convalida: CO/FO sanáveis'],
      ['Anulação × Revogação', 'Anul.: ilegal (Adm/Jud, ex tunc) | Rev.: mérito ato válido (só Adm, ex nunc)'],
      ['Ciclo de Polícia', 'Ordem (indelegável) → Consentimento → Fiscalização → Sanção'],
      ['Resp. Civil do Estado', 'Comissiva: objetiva (risco adm.) | Regresso: subjetiva (dolo/culpa)'],
      ['ADI / ADC / ADPF', 'STF, erga omnes, vinculante, ex tunc (modulação 2/3). Lei municipal/pré-88 = ADPF'],
      ['Lei 14.133 Modalidades', 'Pregão, Concorrência, Concurso, Leilão, Diálogo Competitivo'],
      ['Lei 13.460 Ouvidoria', 'Decisão final: 30d (+30) | Agente interno responde à ouvidoria: 20d (+20)'],
    ],
  },

  // ===== DIREITO PRIVADO =====
  {
    id: 'pg-priv-1',
    subjectId: 'privado',
    title: 'LINDB, Lei 14.905, Art. 50×28 e Títulos',
    subtitle: 'Síntese de bolso — Direito Privado',
    headers: ['Tema', 'Resumo direto'],
    rows: [
      ['LINDB arts. 20–28', 'Consequências práticas (20), transição (23), agente só resp. dolo/erro grosseiro (28)'],
      ['Nulidade × Anulabilidade', 'Simulação = NULA (de ofício). Erro/dolo/coação/lesão/fraude = ANULÁVEL (4a)'],
      ['Lei 14.905/2024', 'Correção legal: IPCA | Juros legais: SELIC − IPCA (se negativo = 0)'],
      ['Desconsideração', 'CC art. 50 (Maior): abuso (desvio/confusão) | CDC art. 28 §5º (Menor): obstáculo'],
      ['Cheque (Lei 7.357)', 'À vista | Apres.: 30d (mesma praça) / 60d (diversa) | Exec.: 6 meses'],
      ['Nota Promissória (LUG)', 'Promessa (sem aceite) | Prescrição vs. emitente: 3 anos'],
      ['Alienação Fiduciária', 'Móveis (DL 911): 5d p/ pagar dívida integral | Imóveis (L. 9.514): 15d mora'],
    ],
  },

  // ===== ÉTICA & LEIS =====
  {
    id: 'pg-et-1',
    subjectId: 'etica',
    title: 'Comparativo Ética ES, Improbidade & Anticorrupção',
    subtitle: 'Prazos, dolo e sanções',
    headers: ['Norma', 'Elemento subjetivo', 'Pontos-chave'],
    rows: [
      ['Dec. ES 1.595-R (Ética)', 'Conduta ética', 'Conselho (7) vs Comissão (3); brindes R$100/R$200 ano; censura ética'],
      ['Lei 8.429 (Improbidade)', 'DOLO específico', 'Art. 9º (14a), Art. 10 (12a), Art. 11 (taxativo, sem perda/susp.); prescr. 8a'],
      ['Lei 12.846 + Dec. ES 3.956-R', 'OBJETIVA (PJ)', 'PIP 90d, PAR 180d (def. 30d, rec. 15d susp.); multa 0,1%–20%; leniência até 2/3'],
      ['Lei 13.869 (Abuso)', 'DOLO específico', 'Perda do cargo exige reincidência + motivação (não é automática!)'],
      ['CP 312–333', 'Doloso (peculato adm. culposo)', 'Exigir = concussão (316) | Solicitar/receber = corr. passiva (317) | Pessoal = prevaric. (319)'],
    ],
  },

  // ===== RLM =====
  {
    id: 'pg-rlm-1',
    subjectId: 'rlm',
    title: 'Tabela-Verdade, Negações & Equivalências',
    subtitle: 'As regras que resolvem 80% do RLM da Avalia',
    headers: ['Proposição', 'Quando é F (ou regra)', 'Negação / Equivalência'],
    rows: [
      ['p ∧ q (e)', 'Só V se TUDO V', 'Neg.: ~p ∨ ~q (De Morgan)'],
      ['p ∨ q (ou)', 'Só F se TUDO F', 'Neg.: ~p ∧ ~q (De Morgan)'],
      ['p → q (se... então)', 'Só F em V → F (Vera Fischer)', 'Neg.: p ∧ ~q (MANÉ) | Equiv.: ~q → ~p ou ~p ∨ q'],
      ['Todo A é B', 'A dentro de B', 'Neg.: Algum A não é B'],
      ['Nenhum A é B', 'Bolas separadas', 'Neg.: Algum A é B'],
      ['Algum A é B', 'Interseção não vazia', 'Neg.: Nenhum A é B'],
      ['União / Encontro', 'n(A∪B)=n(A)+n(B)−n(A∩B)', 'Encontros periódicos = MMC | Ordem ≠ = Combinação'],
    ],
  },

  // ===== INFORMÁTICA =====
  {
    id: 'pg-inf-1',
    subjectId: 'informatica',
    title: 'Atalhos, Excel 365, Segurança & LGPD',
    subtitle: 'Alta incidência em provas de Nível Superior',
    headers: ['Bloco', 'Regras e atalhos essenciais'],
    rows: [
      ['Windows 10/11', 'Win+E (Expl.), Win+L (Bloquear), Win+D (Desktop), Shift+Del (permanente), Ctrl+Shift+Esc (Ger. Tarefas)'],
      ['Word PT-BR', 'Ctrl+B (Salvar!), Ctrl+N (Negrito), Ctrl+S (Sublinhado), Ctrl+T (Tudo), Ctrl+U (Substituir)'],
      ['Excel 365', 'PROCV(...,FALSO), CONT.SE, SOMASE, $A$1 (absoluta). : = até | ; = e'],
      ['Navegadores / E-mail', 'Ctrl+Shift+T (reabre aba) | SMTP (envio) / IMAP (sincroniza) | CCO (oculta)'],
      ['Segurança / Backup', 'Ransomware → backup offline | Worm se replica sozinho | Diferencial = desde completo'],
      ['LGPD (arts. 6º, 8º, 42)', 'Qualidade = exatidão/clareza/atualização; consent. genérico = NULO; operador responde solidário se descumprir'],
    ],
  },

  // ===== DISCURSIVA =====
  {
    id: 'pg-disc-1',
    subjectId: 'discursiva',
    title: 'Esqueleto 15–20 Linhas & Tabela 14.2',
    subtitle: '3 Estudos de Caso = 60 pontos (mínimo 30/60)',
    headers: ['Parte', 'Linhas', 'O que escrever / Abertura segura'],
    rows: [
      ['P1 — Tese (item a)', '4–5 linhas', '"Inicialmente, verifica-se que..." + resposta direta + norma/artigo'],
      ['P2 — Fundamento (item b)', '8–9 linhas', '"Ademais, nos termos do art. X..." + subsunção ao fato + exceção/prazo'],
      ['P3 — Solução (item c)', '4–5 linhas', '"Diante do exposto, caberá ao PROCON-ES..." + medida/prazo/contraditório'],
      ['Notas (Tabela 14.2)', '20 pts/caso', '10 Técnico | 5 Argum. (zera se T=0) | 5 Port. (zera se T=A=0)'],
      ['Causas de zero (14.7)', 'ATENÇÃO', 'Fuga ao tema, tipologia errada, lápis/outra cor, ilegível, identificação'],
    ],
  },
];
