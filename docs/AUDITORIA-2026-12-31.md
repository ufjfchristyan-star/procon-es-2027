# Auditoria do painel PROCON-ES 2027 — cargo 404, Direito

Data: 31/12/2026. Base: Edital nº 001/2026 (assinado em 29/12/2026) e Anexos I, II e III, lidos na íntegra; `syllabus.ts`, `schedule.ts` e `aiGuides.ts` (idênticos aos do repositório).

**Limites.** A rede da sessão bloqueou planalto.gov.br, al.es.gov.br, procon.es.gov.br e avalia.org.br. Nenhuma lei foi lida no texto oficial. O que vem de busca na web está marcado **[B]**; o que vem de conhecimento jurídico geral, sem conferência hoje, está marcado **[C]** e deve ser conferido antes de virar material de estudo. O que não tem marca vem do edital ou do código. "Alto peso" é julgamento meu, por estrutura do edital: não há estatística de incidência da banca.

## 0. Veredito

O painel **não** cobre 100% do edital. O `syllabus.ts` parece ter sido montado a partir de um edital genérico, e não do Anexo II. Falhas em ordem de gravidade:

1. **Direito Público omite 5 blocos inteiros:** Poderes, funções essenciais à Justiça, controle de constitucionalidade, licitações (a lei tem link, mas não tem tópico nem dia) e regulação/usuários de serviços públicos.
2. **Direito Privado omite 3 blocos:** posse e direitos reais, títulos de crédito, contratos mercantis e bancários. LINDB/pessoas/bens está no syllabus, mas não tem dia.
3. **A discursiva só treina Consumidor.** O item 14.2 cobra "Conhecimentos Específicos, conforme Anexo II", e o Anexo II inclui sob esse título Direito Público e Privado. São 60 pontos expostos.
4. **Critérios de correção errados.** O painel usa 12/4/4. O edital (Tabela 14.2) dá 30/15/15 sobre 60, ou seja, 10/5/5 por caso na proporção. Língua Portuguesa vale 25% da discursiva, não 20%.
5. **Faltam normas nomeadas:** Decreto ES 1.595-R/2005, LGPD, Manual de Redação da Presidência, Leis 13.460/2017 e 8.987/1995 como estudo efetivo.
6. **Corrigir os `.ts` não corrige o painel já aberto.** `loadState()` devolve o que está no `localStorage`; tópicos e blocos novos não aparecem sem migração.

## 1. Conferência literal do edital

### 1.1 Quadro de provas

| Regra | Edital | Painel | Situação |
|---|---|---|---|
| Objetiva | 70 questões, 1 ponto cada, 5 alternativas (11.3) | 70 | Correto |
| Distribuição | Port. 10, RL 5, Inf. 5, Ética 5, Consumidor 20, Público 15, Privado 10 (Tab. 11.2) | igual | Correto |
| Corte da objetiva | 50% **do total** (35/70) **e** não zerar Português nem Consumidor (11.3.1) | "Consumidor 20 e Português 10 eliminatórias" | **Incompleto e enganoso**: não há mínimo de 50% por disciplina; falta o corte global de 35 |
| Corte de classificação | Só se corrige a discursiva até o 462º da ampla; PcD 84, negros 168, indígenas 42, hipossuficientes 84, com empates (Tab. 14.1) | ausente | **Falta.** Quem passa do limite é desclassificado (14.1.3), mesmo com 35+ |
| Discursiva | 3 casos × 20 = 60; 15 a 20 linhas; mínimo de 50% **do total** (30/60) (14.2, 14.3.1, 14.5) | 3 × 20, 15–20 linhas, mín. 50% | Correto; esclarecer que o mínimo não é por caso |
| Critérios | Técnico 30, argumentação/senso crítico 15, língua 15 (Tab. 14.2) | 12/4/4 por caso | **Errado** → 10/5/5 |
| Efeito cascata | Zero no técnico zera a argumentação; zero em ambos zera a língua | ausente | **Falta** |
| Nota zero e eliminação | Fuga ao tema, tipologia errada, desestruturação, lápis/outra cor, letra ilegível, identificação (14.7) | só fuga ao tema | **Falta** |
| Escrita | À mão, na Folha da Versão Definitiva (14.4, 14.5.1) | digitada no Treinador | **Falta treino manuscrito** |
| Duração | 5 horas para tudo, incluídos cartão e folha definitiva (12.20) | ausente | **Falta** |
| Títulos | 3ª fase, até 10 pontos, classificatória. Especialização 1,00 (máx. 2,00), mestrado 3,00, doutorado 5,00 (Tab. 15.1) | "Nota total: 130" | **Errado**: total é 140; 130 é a soma das duas provas |
| Marco legal | Só vale legislação vigente até a publicação do edital (11.2.1 e 14.2.1) | radar semanal de novidades | **Conflito** (ver item 4) |
| Desempate | 60+ anos; depois Consumidor, conhecimentos da área, discursiva, Português, RL, Informática, Ética, títulos (18.2) | ausente | Acrescentar |
| Remuneração | R$ 8.151,60 (2.4) | "R$ 8.151,60 a R$ 8.477,66" em `driveLinks.ts` | **Sem base no edital** |

### 1.2 Língua Portuguesa

| Item do Anexo II | Syllabus | Situação |
|---|---|---|
| 1–3 Interpretação, tipologia/gêneros, coesão | lp1, lp2 | OK |
| 4 Ortografia e acentuação (Acordo vigente) | lp3 | Existe, **sem dia no cronograma** |
| 5 Morfossintaxe | lp4, lp5 | OK |
| 6–7 Concordância, regência, crase | lp6, lp7 | OK |
| 8 Colocação pronominal e pontuação | lp4, lp8 | OK; o hint do lp4 não pode sumir com a colocação |
| 9 Semântica: denotação, conotação, sinonímia, antonímia, **ambiguidade e figuras de linguagem** | lp3 parcial | **Incompleto e sem dia** |
| 10 Reescrita | lp9 | OK |
| 11 **Redação Oficial (Manual da Presidência, 3ª ed.)** | — | **FALTA** |

### 1.3 Raciocínio Lógico

| Item | Syllabus | Situação |
|---|---|---|
| 1 Proposições, conectivos, tabelas | rl1 | OK |
| 2 **Tautologia, contradição e contingência** | — | **FALTA** |
| 3 Equivalências e negação | rl2 | OK |
| 4 Argumentação: premissas, validade | rl3 | Muito resumido; nomear validade e inferência |
| 5 Quantificadores, lógica de 1ª ordem, Venn | rl3 | Nomear lógica de 1ª ordem |
| 6 Conjuntos | rl4 | OK |
| 7 **Contagem, análise combinatória** e probabilidade | rl5 só probabilidade | **FALTA contagem/combinatória** |
| 8 Raciocínio sequencial, **espacial, temporal** e quantitativo | rl4 parcial | **Incompleto** |
| 9 **Gráficos e tabelas** | — | **FALTA** |

*Sem previsão literal:* princípio da casa dos pombos; porcentagem, razão/proporção e regra de três (só como apoio ao raciocínio quantitativo). A noite de 25/01, dedicada a isso, está mal gasta.

### 1.4 Noções de Informática

| Item | Syllabus | Situação |
|---|---|---|
| 1 **Hardware e software** | — | **FALTA** |
| 2 Windows 10, 11 **e posteriores** | in1 | Ajustar título |
| 3 Textos, planilhas e **apresentações** (Office 365 e equivalentes) | in2 | **Falta PowerPoint** |
| 4 E-mail, **colaboração online e videoconferência** | in3 parcial | **Incompleto** |
| 5 Internet, **intranet**, Chrome/Firefox/Edge, busca | in3 | Falta intranet |
| 6 Nuvem | in3 | OK |
| 7 Segurança: **senhas, autenticação, engenharia social, firewall**, phishing, antivírus, backup | in4 | **Incompleto.** Ransomware e criptografia não estão nomeados |
| 8 **LGPD na Administração Pública** (Lei 13.709/2018) | — | **FALTA** |

### 1.5 Ética, improbidade, crimes, anticorrupção e abuso

| Item | Syllabus | Situação |
|---|---|---|
| 1 Ética e moral, deveres e vedações | et1 | OK, genérico |
| 2 **Código de Ética dos Servidores Civis do ES (Decreto 1.595-R/2005 e alterações)** | — | **FALTA** |
| 3 Improbidade | et2 | OK; incluir procedimento |
| 4 Crimes por funcionário **e por particular** | et3 só CP 312–327 | **FALTA** o capítulo do particular: CP 328–337-A **[C]** |
| 5 Lei 12.846/2013 **e regulamentação** | et4 | Falta o Decreto 11.129/2022 **[C]**; no ES, Decreto 3.956-R/2016 **[B]** |
| 6 Abuso de autoridade | et5 | OK |

O label "Código Penal (arts. 312–359-H)" é divergente: o edital restringe aos dois capítulos citados. Os crimes contra a administração da justiça e as finanças públicas não foram pedidos.

### 1.6 Direito do Consumidor

| Item | Syllabus | Situação |
|---|---|---|
| 1 Princípios, conceitos, direitos básicos | c1–c3 | OK |
| 2 Superendividamento | c10 | OK; apontar CDC arts. 54-A a 54-G e 104-A a 104-C **[C]** |
| 3 Fato, vício, garantia, decadência, prescrição | c4–c6 | OK; nomear garantia legal |
| 4 Práticas comerciais, **cadastro positivo**, crédito | c7, c8 | **FALTA cadastro positivo** (Lei 12.414/2011 **[C]**) |
| 5 Contratos, arrependimento, comércio eletrônico | c9, c11 | OK |
| 6 Fiscalização e processo: autos de infração, **apreensão e constatação, termo de depósito, notificações**, defesa, provas, decisão, recursos | c14 | **Genérico demais** para o núcleo do cargo; desdobrar |
| 7 SNDC, PROCON-ES, LC 373/2006 **e alterações** | c14, c15 | OK; juntar CDC arts. 105–106 **[C]** |
| 8 **Atendimento, registro de reclamações, conciliação e audiências** | — | **FALTA** |
| 8 Tutela individual e coletiva | c13 `highYield: false` | Subestimado → `true` |
| 8 **Crimes contra as relações de consumo na legislação penal aplicável** | c12 só CDC | **FALTA** Lei 8.137/1990, art. 7º **[C]** |

Corrigir ainda c12: "arts. 55–80" mistura sanções administrativas (55–60) e crimes (61–80) **[C]**.

### 1.7 Direito Público

| Item | Syllabus | Situação |
|---|---|---|
| 1 Direitos e garantias, ênfase em consumidor | p1 | OK; faltam art. 5º, XXXII, art. 170, V e ADCT 48 |
| 2 Competências e **Executivo, Legislativo e Judiciário** | p2 só arts. 18–32 | **FALTAM os Poderes** |
| 3 **Funções essenciais à Justiça** | — | **FALTA** (CF 127–135 **[C]**) |
| 4 Ordem econômica | p10 | OK; ampliar para 170–181 **[C]** |
| 5 **Controle de constitucionalidade** | — | **FALTA** (Leis 9.868/1999 e 9.882/1999 como apoio **[C]**) |
| 6 **Estado, Governo e Administração** | — | **FALTA** |
| 7 Regime jurídico-administrativo e princípios | p4 | OK; nomear os 8 princípios do edital |
| 8 **Organização administrativa/autarquias**, atos, poderes | p5, p6 | **FALTA organização**; p6 omite **convalidação** |
| 9 Processo sancionador (Decreto 2.181/1997) | só em Consumidor | **FALTA vincular.** O tema é cobrado nas duas disciplinas |
| 10 Serviços públicos, **agências reguladoras, usuários (Lei 13.460/2017)**, Lei 8.987/1995 | p7 `false` | **Incompleto** → `true` |
| 11 **Licitações e contratos (Lei 14.133/2021)** | só link | **FALTA tópico e dia** |
| 12 Responsabilidade do Estado, **excludentes e atenuantes** | p9 | Ampliar |
| 13 Direito Econômico, **regulação** | p11 | Ampliar |
| 14 Lei 12.529/2011, **SBDC, CADE, articulação com agências e SNDC** | p11 | Nomear |

*Está no painel sem previsão literal para Direito:* p3 (servidores, CF 37–41) e p8 (Lei 9.784/1999). O bloco "Noções de Direito Constitucional e Administrativo", que traz agentes públicos, LC ES 46/1994, Lei ES 9.871/2012 e Lei 12.527/2011, **exclui expressamente** o cargo de Direito. Não gaste blocos com essas quatro normas. O art. 37 continua útil pelos itens 6 e 7. A Lei 9.784 fica como apoio, com `highYield: false`. Não localizei lei geral de processo administrativo do ES **[B]**, mas a busca não é conclusiva.

### 1.8 Direito Privado

| Item | Syllabus | Situação |
|---|---|---|
| 1 LINDB, inclusive **decisão na Administração Pública** | pr1 `false` | Subestimado (LINDB arts. 20–30 **[C]**) e **sem dia** |
| 2 Pessoas, bens, negócio jurídico, prescrição | pr1, pr2 | Pessoas e bens **sem dia** |
| 3 Obrigações, **juros, correção, mora** | pr3 | Incluir Lei 14.905/2024 **[C]** |
| 4 Contratos gerais e em espécie, adesão | pr4, pr5 | OK; `highYield` de pr5 → `true` |
| 5 Responsabilidade civil, **dano estético** | pr6 | Ampliar |
| 6 **Posse e direitos reais** | — | **FALTA** |
| 7–8 Empresário, estabelecimento, **estabelecimento virtual** | pr7 | Ampliar |
| 9 Sociedades, LTDA e S/A | pr8 | OK; falta link da Lei 6.404/1976 **[C]** |
| 10 **Títulos de crédito** (cheque, promissória, duplicata, eletrônicos) | — | **FALTA** |
| 11 **Contratos mercantis e bancários** (alienação fiduciária, leasing, cartão, financiamento) | — | **FALTA** |
| 12 Falência e recuperação | pr9 | OK |

Evicção, vícios redibitórios, transmissão de obrigações, nome empresarial e domicílio não são citados literalmente: mantenha como apoio, sem prioridade.

### 1.9 Discursiva

d1–d5 tratam apenas de consumidor e sanção. Faltam casos de Direito Público e de Direito Privado. O edital não promete um caso por disciplina, mas permite cobrar qualquer uma.

## 2. Auditoria dos 70 dias

### 2.1 Aritmética

O calendário fecha: 04/01 (segunda) a 14/03/2027 (domingo), 120 blocos, 250 h brutas.

| Matéria | Pontos | Horas hoje | Horas propostas |
|---|---:|---:|---:|
| Consumidor (25 h são sábados/revisões mistas) | 20 | 84,75 | 76,75 |
| Discursiva | 60 | 39,25 | 39,25 |
| Português | 10 | 32,50 | 32,50 |
| **Público** | **15** | **30,00** | **36,75** |
| Privado | 10 | 26,00 | 27,25 |
| Ética / RL / Informática | 5 cada | 12,50 cada | 12,50 cada |

**A distorção é Público:** vale 50% mais que Português, tem o programa mais extenso (14 itens) e recebe menos horas. Consumidor merece liderar, porque também alimenta a discursiva, mas há duas manhãs infladas: 18/01 para só três artigos do CDC e 03/02 para o decreto de comércio eletrônico, que é curto. As horas da discursiva são adequadas; o defeito é de conteúdo.

### 2.2 Tópicos do edital sem dia

Redação Oficial; ortografia/acentuação; semântica e figuras; tautologia/contingência; combinatória; raciocínio espacial/temporal; gráficos e tabelas; hardware/software; apresentações; colaboração/videoconferência; LGPD; Código de Ética do ES; crimes praticados por particular; cadastro positivo; atendimento/conciliação; Lei 8.137/1990; Poderes; funções essenciais; controle de constitucionalidade; organização administrativa; regulação e Lei 13.460/2017; licitações; LINDB; pessoas e bens; posse e direitos reais; títulos de crédito; contratos mercantis e bancários.

### 2.3 Defeitos do método diário

- **Noites de teoria não cabem.** O código usa `STEPS_BY_KIND[...].slice(0, 3)`: 10 + 55 + 45 = **110 min em bloco de 75**. E corta justamente a correção e o caderno de erros. Afeta 11 noites.
- **Manhãs das semanas 7–10 estão sub-instruídas.** Revisão, questões e discursiva somam 75 min em bloco de 165: 90 min sem orientação em 20 manhãs, 30 h. Outros 5 blocos de fim de semana têm 75 min descobertos, 6,25 h.
- **Simulados:** 120 min para 70 questões é ritmo mais duro que o necessário, bom como treino. O problema é nunca integrar. Divisão sugerida das 5 h: objetiva 165 + cartão 15 + três casos de 35 (105) + reserva 15 = 300 min.
- **Nunca se treina 5 h seguidas à tarde.** Não cabe na rotina. Recomendo uma única exceção: domingo 28/02, à tarde, simulado integral manuscrito. Depende da sua decisão; o plano funciona sem ela.
- **04–10/01 gasta dois blocos com setup.** Faça o setup até 03/01.
- **Simulados #1 e #2** ocorrem antes de fechar o conteúdo. Mantenha, mas trate como diagnóstico. No plano proposto, o conteúdo fecha em 19/02 e sobram três semanas de consolidação.
- **12/03 é tarde** para conferir o local: o cartão sai em 08/03 (12.3).

**Viabilidade:** 25 h/semana por 10 semanas é exigente, porém executável. O risco é sono e atraso acumulado, não carga nominal. Regra de corte: perdeu bloco, não empurre a fila; use a noite de sexta da semana 6 ou os 10 min de revisão. Nunca corte discursiva nem Português.

## 3. Legislação e fontes

### 3.1 Links do `syllabus.ts`

| Link | Avaliação |
|---|---|
| Links do Planalto | Padrão de URL coerente com as normas indicadas; **não abertos hoje**. A busca indexou apenas os de `d7962` e `d2181` |
| LC ES 373/2006 → `https://www3.al.es.gov.br` | **Inadequado:** é a página inicial, não a lei. Trocar pelo [PDF do Procon-ES](https://procon.es.gov.br/Media/Leis%20que%20criaram%20o%20Procon%20e%20os%20Conselhos/Lei%20n%C2%BA%20373-2006%20-%20Cria%C3%A7%C3%A3o%20do%20Procon-ES.pdf) **[B]** e procurar a versão compilada, porque o edital cobra "e alterações" |
| "Provas Instituto Avalia" em `officialLaws` | Não é lei; mover para campo próprio |
| CP "312–359-H" | Trocar por "312–337-A" **[C]** |

### 3.2 Normas a acrescentar

**Nomeadas no Anexo II e ausentes de `officialLaws`:** Decreto ES 1.595-R/2005; Lei 13.709/2018; Lei 13.460/2017; Lei 8.987/1995; LINDB (o edital não dá número: Decreto-Lei 4.657/1942 **[C]**); Manual de Redação da Presidência, 3ª ed.

**Necessárias, mas não numeradas no Anexo II [C]:** Lei 12.414/2011 (cadastro positivo); Lei 8.137/1990, art. 7º; Decreto 11.129/2022; Leis 9.868/1999 e 9.882/1999; Lei 6.404/1976; Lei 7.357/1985 (cheque); Lei 5.474/1968 e Lei 13.775/2018 (duplicata e duplicata eletrônica); Decreto 57.663/1966 (promissória); Decreto-Lei 911/1969 e Lei 9.514/1997 (alienação fiduciária); Lei 6.099/1974 (arrendamento mercantil); Lei 14.905/2024 (juros e correção); Lei 7.347/1985 (tutela coletiva); Decreto 11.150/2022 (mínimo existencial).

### 3.3 Atualizações que mudam resposta de prova

| Tema | O que apurei | Conduta |
|---|---|---|
| Decreto 2.181/1997 | O [Decreto 10.887/2021](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/decreto/d10887.htm) mudou averiguação preliminar, atenuantes e rito **[B]**. Material anterior a dez/2021 não serve | Usar texto consolidado |
| Mínimo existencial | R$ 600 (Decreto 11.150/2022, redação do 11.567/2023). Em 23/04/2026, nas ADPFs 1005, 1006 e 1097, o [STF](https://noticias.stf.jus.br/postsnoticias/governo-federal-deve-revisar-anualmente-valor-do-minimo-existencial-em-negociacoes-de-superendividamento/) manteve a fixação por decreto com revisão anual; o [Informativo 1214](https://www.stf.jus.br/arquivo/cms/informativoSTF/anexo/Informativo_PDF/Informativo_stf_1214.pdf) registra a inconstitucionalidade da exclusão do consignado **[B]** | Ler o informativo; é forte candidato a caso discursivo |
| Multas do CDC | A [MP 1.393/2026](https://www.congressonacional.leg.br/materias/medidas-provisorias/-/mpv/175870), de 25/09/2026, criou faixa própria para combustíveis no art. 57. Em 16/12 o [Senado aprovou com mudanças](https://eixos.com.br/combustiveis-e-bioenergia/senado-desidrata-penas-por-preco-abusivo-de-combustiveis/) e o texto voltou à Câmara. Não confirmei sanção **[B]** | **Verificar qual texto vigia na publicação do edital** |
| SAC | O [Decreto 13.135/2026](https://www.gov.br/mj/pt-br/assuntos/noticias-1/novo-decreto-do-sac-amplia-protecao-ao-consumidor-e-estabelece-regras-de-atendimento) revogou o 11.034/2022, com vigência em 02/11/2026 **[B]** | O edital não o cita; leitura rápida |
| Licitações | [Lei 15.266/2025](https://legis.senado.leg.br/norma/41716387/publicacao/41736214) alterou a Lei 14.133; valores atualizados pelo Decreto 12.807/2025 **[B]** | Usar texto consolidado; conferir se saiu novo decreto de valores no fim de 2026 |
| Código de Ética do ES | O [PDF oficial](https://www.es.gov.br/Media/PortalES/Arquivos/DECRETO%20N%C2%BA1595-R,%20DE%2006%20DE%20DEZEMBRO%20DE%202005.pdf) manda observar o Decreto 1.826-R/2007 **[B]** | Baixar os dois |
| Procedimento do PROCON-ES | [IS 001/2021](https://procon.es.gov.br/Media/procon/Instrucao%20de%20Servico/Instru%C3%A7%C3%A3o%20de%20Servi%C3%A7o%20n%C2%BA%20001-2021%20-%20Dosimetria%20de%20Pena%20de%20Multa-1.pdf) (dosimetria) e [IS 020/2008](https://procon.es.gov.br/Media/Instrucao%20de%20Servico/Instru%C3%A7%C3%A3o%20n%C2%BA%20020-2008%20-%20Procedimento%20aplic%C3%A1vel%20aos%20autos%20de%20infra%C3%A7%C3%A3o.pdf) (autos) **[B]** | Apoio: o edital fala em "legislação efetivamente aplicável ao PROCON-ES". Confirmar vigência |
| Comércio eletrônico | Nenhuma alteração do Decreto 7.962/2013 localizada **[B]** | Conferir no Planalto, pois o edital diz "e alterações" |

## 4. Direcionamento de IA

### 4.1 Escolha de ferramenta

| Situação | Hoje | Melhor |
|---|---|---|
| Lei seca | Gemini Notebook | Manter |
| RL e Informática conceitual | Guided Learning | Manter; LGPD vai para o Notebook |
| Português | Claude Learning | Manter para erro; Redação Oficial vai para o Notebook com o Manual |
| Perfil da banca | Deep Research como secundária em 07/01 | Antecipar para o setup, até 03/01, em dossiê com links |
| Simulado de 70 questões | Notebook só de Consumidor | **Errado.** Usar prova real; completar com questões por disciplina na composição 10/5/5/5/20/15/10 |
| Correção de discursiva | Claude Corretor sem fontes | Manter, **com as leis anexadas** ao Project |
| 12/03, logística | Claude Estrategista | Nenhuma IA; é checklist |

**Questões "inéditas no nível da banca" são simulação de estilo, não banca.** Priorize questões reais. Um [perfil do Qconcursos](https://folha.qconcursos.com/n/concursos-instituto-avalia-perfil) descreve forte cobrança de lei seca, cinco alternativas, origem em desmembramento parcial do Instituto AOCP, e sugere completar com questões do AOCP **[B]**. Não encontrei prova de Direito nem padrão de resposta de discursiva do Avalia; logo, nenhum prompt atual está calibrado para ele.

### 4.2 Defeitos de `buildBlockPrompt`

1. `gemini-notebook` só distingue `revisao`. Blocos `simulado` e `questoes` recebem prompt de **teoria** (8 pontos + 10 questões), e não 35, 50 ou 70 questões.
2. `claude-corretor` gera sempre **1** caso, inclusive nos blocos de 2 e 3 casos e no de reescrita de erros (26/02).
3. `claude-estrategista` com `descanso` pede revisão semanal na antevéspera e no dia da prova.
4. "Ainda que não conste na fonte" não é tratado: falta instrução de abstenção e conferência do gabarito.
5. "Exatamente 18 linhas" não é mensurável por IA. Linha manuscrita se mede em palavras: calibre uma vez, contando suas palavras por linha. `estimateLines` usa 72 caracteres fixos; torne configurável.
6. "Penalize texto fora de 15–20 linhas" está impreciso: abaixo de 15 há perda de pontos (14.7.1); o que excede o espaço é desconsiderado (14.5).

### 4.3 Outros riscos

- **Radar semanal:** leis posteriores à publicação do edital não caem, salvo retificação. O radar pode ensinar regra errada para a prova. Transforme em monitor de retificações.
- O edital não menciona súmulas nem jurisprudência no programa. Use só para aplicar a lei nos casos.
- **"300 fontes por caderno":** não confirmei. Há relato de usuário de limite reduzido a 50 **[B]**. Verifique na sua conta e monte cada caderno com menos de 50 fontes.

---

# LISTA DE CORREÇÕES APLICÁVEIS

## [TÓPICOS A ADICIONAR/CORRIGIR]

Manter os IDs existentes para não perder progresso.

### Adicionar

| ID | Disciplina | Título exato | Lei/artigo | Alto peso |
|---|---|---|---|---|
| c16 | consumidor | Atendimento, registro de reclamações, conciliação e audiências no PROCON | CDC + LC ES 373/2006 | Sim |
| c17 | consumidor | Crimes contra as relações de consumo (CDC e legislação penal) | CDC arts. 61–80 + Lei 8.137/1990, art. 7º | Sim |
| c18 | consumidor | Cadastro positivo e proteção nas relações de crédito | Lei 12.414/2011 | Sim |
| c19 | consumidor | Autos de infração, apreensão e constatação, termo de depósito, notificação, defesa, provas, decisão e recursos | Decreto 2.181/1997 (red. Decreto 10.887/2021) | Sim |
| p12 | publico | Poderes Executivo, Legislativo e Judiciário | CF arts. 44–126 | Sim |
| p13 | publico | Funções essenciais à Justiça e tutela de direitos individuais e coletivos | CF arts. 127–135 | Sim |
| p14 | publico | Controle de constitucionalidade: difuso, concentrado, ações e efeitos | CF arts. 97, 102 e 103 + Leis 9.868/1999 e 9.882/1999 | Sim |
| p15 | publico | Estado, Governo e Administração; organização direta e indireta; autarquias | CF art. 37 + doutrina | Sim |
| p16 | publico | Licitações e contratos: planejamento, licitação, contratação direta, gestão e fiscalização | Lei 14.133/2021 | Sim |
| p17 | publico | Regulação, agências reguladoras e direitos dos usuários de serviços públicos | Lei 13.460/2017 + Lei 8.987/1995 | Sim |
| p18 | publico | Processo administrativo sancionador em defesa do consumidor | Decreto 2.181/1997 | Sim |
| pr10 | privado | Posse e direitos reais: conceitos e disposições gerais | CC arts. 1.196–1.227 | Não |
| pr11 | privado | Títulos de crédito: princípios, cheque, nota promissória, duplicata e títulos eletrônicos | CC arts. 887–926 + Leis 7.357/1985, 5.474/1968, 13.775/2018 + Decreto 57.663/1966 | Sim |
| pr12 | privado | Contratos mercantis e bancários: alienação fiduciária, arrendamento, cartão, empréstimo e financiamento | DL 911/1969 + Leis 9.514/1997 e 6.099/1974 + CDC art. 52 | Sim |
| pr13 | privado | Pessoas naturais e jurídicas; bens | CC arts. 1º–103 | Não |
| lp10 | portugues | Redação Oficial: princípios, estrutura, correspondências e pronomes de tratamento | Manual de Redação da Presidência, 3ª ed. | Sim |
| lp11 | portugues | Semântica: denotação, conotação, sinonímia, antonímia, ambiguidade e figuras de linguagem | Anexo II, item 9 | Sim |
| rl6 | rlm | Tautologia, contradição e contingência | Anexo II, item 2 | Sim |
| rl7 | rlm | Princípios de contagem, análise combinatória e probabilidade básica | Anexo II, item 7 | Sim |
| rl8 | rlm | Raciocínio sequencial, espacial, temporal e quantitativo | Anexo II, item 8 | Não |
| rl9 | rlm | Leitura e interpretação de gráficos e tabelas | Anexo II, item 9 | Sim |
| in5 | informatica | Conceitos básicos: hardware e software | Anexo II, item 1 | Sim |
| in6 | informatica | Correio eletrônico, colaboração online e videoconferência | Anexo II, item 4 | Não |
| in7 | informatica | LGPD aplicada à Administração Pública | Lei 13.709/2018 (ênfase arts. 23–32) | Sim |
| et6 | etica | Código de Ética dos Servidores Civis do Poder Executivo do ES | Decreto ES 1.595-R/2005 (observar 1.826-R/2007) | Sim |
| et7 | etica | Crimes praticados por particular contra a Administração em geral | CP arts. 328–337-A | Sim |
| d6 | discursiva | Casos de Direito Público: ato, poder de polícia, serviço público, licitação e responsabilidade do Estado | CF + Leis 13.460/2017, 8.987/1995 e 14.133/2021 | Sim |
| d7 | discursiva | Casos de Direito Privado: contratos, responsabilidade, sociedades, títulos e contratos bancários | CC + leis especiais | Sim |

### Corrigir

| ID | Disciplina | Título/ajuste exato | Lei/artigo | Alto peso |
|---|---|---|---|---|
| c5 | consumidor | Vício do produto e do serviço, garantia legal e excludentes | CDC arts. 18–25 | Sim |
| c10 | consumidor | manter título | CDC arts. 54-A a 54-G e 104-A a 104-C + Decreto 11.150/2022 | Sim |
| c12 | consumidor | Sanções administrativas no CDC (crimes vão para c17) | CDC arts. 55–60 | Sim |
| c13 | consumidor | Tutela individual e coletiva; ações coletivas | CDC arts. 81–104 | **Sim** |
| c14 | consumidor | SNDC: organização, competências e articulação | CDC arts. 105–106 + Decreto 2.181/1997 | Sim |
| c15 | consumidor | manter título | LC ES 373/2006 **e alterações** | Sim |
| p1 | publico | Direitos e garantias fundamentais, com ênfase na proteção do consumidor | CF arts. 5º–17; ADCT art. 48 | Sim |
| p2 | publico | Competências da União, Estados, DF e Municípios | CF arts. 18–33 | Sim |
| p3 | publico | Princípios constitucionais aplicáveis à atuação administrativa (servidores: só apoio) | CF art. 37 | **Não** |
| p4 | publico | Regime jurídico-administrativo: legalidade, finalidade, motivação, razoabilidade, proporcionalidade, segurança jurídica e interesse público | CF art. 37 | Sim |
| p5 | publico | Poderes hierárquico, disciplinar, regulamentar e de polícia; limites e sanções | Doutrina | Sim |
| p6 | publico | Atos administrativos: elementos, atributos, extinção, anulação, revogação e **convalidação** | Doutrina | Sim |
| p7 | publico | Serviços públicos: princípios, formas de prestação, concessão e permissão | CF art. 175 + Lei 8.987/1995 | **Sim** |
| p8 | publico | Processo administrativo (apoio, sem previsão literal para Direito) | Lei 9.784/1999 | **Não** |
| p9 | publico | Responsabilidade civil do Estado: requisitos, excludentes e atenuantes | CF art. 37, § 6º | Sim |
| p10 | publico | Ordem econômica, intervenção do Estado e defesa do consumidor | CF arts. 170–181 | Sim |
| p11 | publico | Direito Econômico, SBDC, CADE e articulação com agências e SNDC | Lei 12.529/2011 | Sim |
| pr1 | privado | LINDB: vigência, interpretação, integração, conflito no tempo e no espaço, decisão na Administração | DL 4.657/1942, inclusive arts. 20–30 | **Sim** |
| pr3 | privado | Obrigações: modalidades, adimplemento, perdas e danos, juros, correção e mora | CC arts. 233–420 + Lei 14.905/2024 | Sim |
| pr4 | privado | Contratos: princípios, formação, interpretação, extinção, adesão, função social e boa-fé | CC arts. 421–480 | Sim |
| pr5 | privado | manter título | CC arts. 481–802 | **Sim** |
| pr6 | privado | Responsabilidade civil: pressupostos, dano material, moral e **estético**, excludentes | CC arts. 186–188 e 927–954 | Sim |
| pr7 | privado | Empresário, registro, obrigações e estabelecimento, inclusive **virtual** | CC arts. 966–980 e 1.142–1.195 | Sim |
| pr8 | privado | manter título; acrescentar responsabilidade dos sócios | CC arts. 50 e 981–1.141 + Lei 6.404/1976 | Sim |
| lp3 | portugues | Ortografia oficial e acentuação gráfica (semântica vai para lp11) | Acordo Ortográfico | Não |
| lp4 | portugues | Classes de palavras e colocação pronominal | Anexo II, itens 5 e 8 | Sim |
| rl3 | rlm | Argumentação (premissas, inferência, validade), quantificadores, lógica de 1ª ordem e Venn | Anexo II, itens 4 e 5 | Sim |
| rl4 | rlm | Teoria dos conjuntos: operações e problemas | Anexo II, item 6 | **Sim** |
| rl5 | rlm | Porcentagem, razão e regra de três (apoio) | sem previsão literal | **Não** |
| in1 | informatica | Windows 10, 11 e posteriores: arquivos, pastas e configurações | Anexo II, item 2 | Sim |
| in2 | informatica | Textos, planilhas e **apresentações** (Office 365 e equivalentes) | Anexo II, item 3 | Sim |
| in3 | informatica | Internet, **intranet**, navegadores, busca e nuvem | Anexo II, itens 5 e 6 | Não |
| in4 | informatica | Segurança: senhas, autenticação, engenharia social, phishing, antivírus, firewall e backup | Anexo II, item 7 | Sim |
| et2 | etica | manter; acrescentar procedimento | Lei 8.429/1992 (alt. 14.230/2021) | Sim |
| et3 | etica | Crimes praticados por funcionário público | CP arts. 312–327 | Sim |
| et4 | etica | manter; acrescentar regulamentação | Lei 12.846/2013 + Decreto 11.129/2022 | Sim |

## [BLOCOS DO CRONOGRAMA A ALTERAR]

Blocos não listados permanecem iguais. M = manhã; N = noite; F = fim de semana.

| Sem. | Dia | Turno | Novo foco | Tópico exato | IA | `subjectId` / `kind` |
|---|---|---|---|---|---|---|
| 1 | Ter 05/01 | M | Direitos fundamentais e proteção do consumidor | p1: CF 5º–17; ADCT 48 (competências saem) | Gemini Notebook | publico / teoria_ativa |
| 1 | Sex 08/01 | M | LINDB, pessoas e bens | pr1 + pr13 | Gemini Notebook | privado / teoria_ativa |
| 1 | Seg 04/01 | N | Proposições, tabela-verdade e tautologia/contradição/contingência | rl1 + rl6 | Guided Learning | rlm / teoria_ativa |
| 1 | Ter 05/01 | N | Ética e Código de Ética do ES | et1 + et6 | Gemini Notebook | etica / teoria_ativa |
| 1 | Qua 06/01 | N | Hardware, software e Windows | in5 + in1 | Guided Learning | informatica / teoria_ativa |
| 1 | Sáb 09/01 | F | Diagnóstico com 35 questões reais (sem setup) | todas; base Avalia/AOCP | Gemini Notebook na correção | consumidor / questoes |
| 2 | Ter 12/01 | M | Estado, Administração, organização e princípios | p15 + p4 | Gemini Notebook | publico / teoria_ativa |
| 2 | Qua 13/01 | M | Vício, garantia, decadência, prescrição e desconsideração | c5 + c6: CDC 18–28 | Notebook + Canvas | consumidor / teoria_ativa |
| 2 | Qui 14/01 | M | Classes de palavras, verbos e colocação pronominal | lp4 | Claude Learning | portugues / teoria_ativa |
| 2 | Sex 15/01 | M | Negócio jurídico, prescrição e decadência | pr2: CC 104–211 | Notebook + Canvas | privado / teoria_ativa |
| 2 | Qua 13/01 | N | Textos, planilhas e apresentações | in2 | Guided Learning | informatica / teoria_ativa |
| 2 | Qui 14/01 | N | Funções essenciais à Justiça | p13: CF 127–135 | Gemini Notebook | publico / teoria_ativa |
| 3 | Seg 18/01 | M | Competências e Poderes | p2 + p12 | Gemini Notebook | **publico** / teoria_ativa |
| 3 | Sex 22/01 | M | Obrigações, mora, juros e correção | pr3 | Gemini Notebook | privado / teoria_ativa |
| 3 | Seg 18/01 | N | Argumentação, quantificadores e Venn | rl3 | Guided Learning | rlm / teoria_ativa |
| 3 | Ter 19/01 | N | Crimes por funcionário público | et3: CP 312–327 | Gemini Notebook | etica / teoria_ativa |
| 3 | Qua 20/01 | N | Segurança: senhas, autenticação, engenharia social, firewall e backup | in4 | Guided Learning | informatica / teoria_ativa |
| 3 | Qui 21/01 | N | Controle de constitucionalidade | p14 | Gemini Notebook | **publico** / teoria_ativa |
| 3 | Dom 24/01 | F | 2 casos: publicidade + poder de polícia | d3 + d6 | Claude Corretor | discursiva / discursiva |
| 4 | Seg 25/01 | M | Práticas abusivas, cobrança, cadastros e cadastro positivo | c8 + c18 | Gemini Notebook | consumidor / teoria_ativa |
| 4 | Ter 26/01 | M | Atos: elementos, atributos, anulação, revogação e convalidação | p6 (Lei 9.784 só apoio) | Notebook + Canvas | publico / teoria_ativa |
| 4 | Qua 27/01 | M | Contratos, cláusulas abusivas, arrependimento e comércio eletrônico | c9 + c11: CDC 46–54 + Decreto 7.962 | Gemini Notebook | consumidor / teoria_ativa |
| 4 | Qui 28/01 | M | Concordância e regência | lp6 + lp7 | Claude Learning | portugues / teoria_ativa |
| 4 | Sex 29/01 | M | Contratos: teoria geral e espécies do edital | pr4 + pr5 | Gemini Notebook | privado / teoria_ativa |
| 4 | Seg 25/01 | N | Conjuntos, contagem e combinatória | rl4 + rl7 | Guided Learning | rlm / teoria_ativa |
| 4 | Ter 26/01 | N | Lei Anticorrupção e regulamentação | et4 | Gemini Notebook | etica / teoria_ativa |
| 4 | Qua 27/01 | N | Intranet, navegadores, e-mail, colaboração, videoconferência e nuvem | in3 + in6 | Guided Learning | informatica / teoria_ativa |
| 4 | Qui 28/01 | N | Ortografia, acentuação, semântica e figuras | lp3 + lp11 | Claude Learning | portugues / teoria_ativa |
| 4 | Dom 31/01 | F | 2 casos: cláusulas abusivas + anulação/revogação de ato | d3 + d6 | Claude Corretor | discursiva / simulado |
| 5 | Ter 02/02 | M | Ordem econômica, Direito Econômico, CADE e SNDC | p10 + p11 | Gemini Notebook | publico / teoria_ativa |
| 5 | Qua 03/02 | M | Licitações e contratos | p16: Lei 14.133 | Notebook + Canvas | **publico** / teoria_ativa |
| 5 | Qui 04/02 | M | Crase e pontuação | lp7 + lp8 | Claude Learning | portugues / teoria_ativa |
| 5 | Sex 05/02 | M | Responsabilidade civil (110 min) + posse e direitos reais (55 min) | pr6 + pr10 | Gemini Notebook | privado / teoria_ativa |
| 5 | Seg 01/02 | N | Probabilidade e raciocínio sequencial, espacial e temporal | rl7 + rl8 | Guided Learning | rlm / teoria_ativa |
| 5 | Qua 03/02 | N | LGPD na Administração Pública | in7 | Gemini Notebook | informatica / teoria_ativa |
| 5 | Sex 05/02 | N | Recuperação e falência | pr9: Lei 11.101 | Gemini Notebook | **privado** / teoria_ativa |
| 5 | Dom 07/02 | F | 3 casos: superendividamento + licitação + contrato/responsabilidade civil | d4 + d6 + d7 | Claude Corretor | discursiva / simulado |
| 6 | Seg 08/02 | M | Sanções e processo sancionador completo | c12 + c19 + p18 | Notebook + Canvas | consumidor / teoria_ativa |
| 6 | Ter 09/02 | M | Serviços públicos, regulação, usuários e responsabilidade do Estado | p7 + p17 + p9 | Gemini Notebook | publico / teoria_ativa |
| 6 | Qua 10/02 | M | SNDC, PROCON-ES, LC 373 e normas internas | c14 + c15 | Gemini Notebook | consumidor / teoria_ativa |
| 6 | Qui 11/02 | M | Redação Oficial e reescrita | lp10 + lp9 | Notebook + Claude Learning | portugues / teoria_ativa |
| 6 | Sex 12/02 | M | Empresário, estabelecimento virtual e sociedades | pr7 + pr8 | Notebook + Canvas | privado / teoria_ativa |
| 6 | Seg 08/02 | N | Gráficos, tabelas e bateria curta | rl9 | Guided Learning | rlm / teoria_ativa |
| 6 | Ter 09/02 | N | Crimes por particular + 10 questões de Ética | et7: CP 328–337-A | Gemini Notebook | etica / teoria_ativa |
| 6 | Qua 10/02 | N | Bateria mista com LGPD, hardware e segurança | in1–in7 | Guided Learning | informatica / questoes |
| 6 | Dom 14/02 | F | 3 casos: auto de infração + responsabilidade do Estado + desconsideração | d5 + d6 + d7 | Claude Corretor | discursiva / simulado |
| 7 | Seg 15/02 | M | Conciliação, tutela coletiva e crimes de consumo | c16 + c13 + c17 | Gemini Notebook | consumidor / **teoria_ativa** |
| 7 | Ter 16/02 | M | Bateria com cota: licitações, controle, funções essenciais e regulação | p12–p18 | Gemini Notebook | publico / questoes |
| 7 | Sex 19/02 | M | Títulos de crédito + contratos mercantis e bancários | pr11 + pr12 | Notebook + Canvas | privado / **teoria_ativa** |
| 7 | Dom 21/02 | F | 3 casos: e-commerce + processo sancionador + contrato bancário | d3 + d5 + d7 | Claude Corretor | discursiva / simulado |
| 8 | Seg 22/02 | M | Lei seca CDC 1º–60, inclusive 54-A a 54-G | c1–c12 | Gemini Notebook | consumidor / revisao |
| 8 | Qua 24/02 | M | 2 casos: Direito Público + Direito Privado | d6 + d7 | Claude Corretor | discursiva / discursiva |
| 8 | Sex 26/02 | M | Bateria de Privado com cota para títulos, bancários e LINDB | pr1–pr13 | Gemini Notebook | privado / questoes |
| 8 | Dom 28/02 | F | 3 casos, um por área. *Opcional: simulado integral de 5 h à tarde, no lugar* | d5 + d6 + d7 | Claude Corretor | discursiva / simulado |
| 9 | Ter 02/03 | M | Revisão de Público: competências, controle, licitações, serviços e ordem econômica | p1–p18 | Gemini Notebook | publico / revisao |
| 9 | Sex 05/03 | M | 2 casos cronometrados nas duas áreas mais fracas | d2–d7 | Claude Corretor | discursiva / discursiva |
| 9 | Dom 07/03 | F | 3 casos manuscritos em 105 min, um por área | d2–d7 | Claude Corretor | discursiva / simulado |
| 10 | Seg 08/03 | N | Cartão de Informação, local e trajeto (15 min) + revisão de Ética | et1–et7 | Gemini Notebook | etica / revisao |
| 10 | Sex 12/03 | N | Separar documento, cartão impresso e canetas transparentes azul/preta; dormir cedo | logística | Nenhuma | consumidor / descanso |

## [AJUSTES DE REGRAS/PROMPTS]

| Arquivo | O que mudar |
|---|---|
| `useStudyStore.ts` | Migrar o estado: subir `version` para 2; mesclar tópicos por `id` preservando `status`, `questionsDone`, `questionsRight`, `reviews` e `custom`; mesclar blocos por `id`, preservando `status`, minutos e notas; mesclar também o checklist. **Fazer primeiro.** Exportar backup antes |
| `schedule.ts` | Eliminar `.slice(0, 3)` e definir passos por `kind` **e** `slot`, conforme a tabela abaixo |
| `schedule.ts` | Vincular blocos a tópicos (`topicIds: string[]`) e criar teste que falhe se algum tópico não tiver bloco |
| `aiGuides.ts` / Estrategista | "Nota total: 130 + até 10 de títulos = 140. Corte: 35/70 no total, sem zerar Português ou Consumidor. Só são corrigidas as discursivas até o 462º da ampla (ver cotas). Discursiva: mínimo de 30/60 no total." |
| `aiGuides.ts` / Corretor | Critérios por caso: técnico **10**, argumentação/senso crítico **5**, língua **5**, informando que é a proporção da Tabela 14.2. Aplicar zero em cascata e as hipóteses do item 14.7. Incluir casos de Público e Privado. Remover "exatamente 18 linhas" |
| `aiGuides.ts` / Radar | Substituir pelo monitor de retificações abaixo |
| `aiGuides.ts` / `buildBlockPrompt` | Ramos próprios para `simulado`, `questoes` e `descanso`; receber quantidade de casos; não gerar caso novo em bloco de reescrita |
| `aiGuides.ts` / todos | Acrescentar o bloco antialucinação abaixo |
| `types.ts`, `DiscursiveView.tsx` | Notas 12/4/4 → 10/5/5; rótulos conforme Tabela 14.2; `CASE_TEMAS` com Público e Privado; tempo 40 → 35 min; confirmação "escrevi à mão"; palavras por linha configurável |
| `driveLinks.ts` | `salario: 'R$ 8.151,60'`; acrescentar títulos (10) e total (140); pagamento até 19/02/2027 |
| `syllabus.ts` / leis | Trocar link da LC 373; CP para 312–337-A; acrescentar normas do item 3.2; tirar provas de `officialLaws` |
| `syllabus.ts` / checklist s1 | Marcar "conferir retificações"; os anexos já foram conferidos |
| `syllabus.ts` / checklist s2 | Incluir as normas do item 3.2; versões vigentes em 29–30/12/2026 |
| `syllabus.ts` / checklist s4 | "Confirmar o limite de fontes na sua conta"; retirar "300" |
| `syllabus.ts` / checklist s5 | Anexar CDC, Decretos 2.181 e 7.962, LC 373, CC e Tabela 14.2 ao Corretor |
| `syllabus.ts` / checklist s6 | Radar vira monitor de retificações |
| `syllabus.ts` / checklist s7 | Isenção: 18/01 até **19h de 20/01**; documentos até 21/01. Inscrição: 10h de 18/01 a 23h59 de 18/02. **Pagamento até 19/02.** Código 404. Faça em 18/01: o prazo da isenção vence na hora do seu bloco noturno |
| `syllabus.ts` / checklist novos | s8: Cartão de Informação em 08/03. s9: reunir certificados de títulos (especialização ≥ 360 h) |

**Passos por turno (minutos)**

| Turno / tipo | Passos | Total |
|---|---|---:|
| Manhã / teoria | manter 10 + 55 + 45 + 35 + 20 | 165 |
| Manhã / revisão | 20 erros + 60 lei seca + 60 questões + 25 correção | 165 |
| Manhã / questões | 10 aquecimento + 90 (40 questões) + 45 correção + 20 flashcards | 165 |
| Manhã / discursiva | 10 leitura + 70 (2 casos à mão) + 50 correção + 35 reescrita | 165 |
| Noite / teoria | 5 flashcards + 30 lei seca + 25 questões + 15 correção | 75 |
| Noite / demais | manter os atuais | 75 |
| FDS / revisão | 20 erros + 60 lei seca + 45 questões + 25 correção | 150 |
| FDS / questões | 10 + 80 (35 questões) + 40 correção + 20 caderno de erros | 150 |
| FDS / discursiva | 10 + 70 (2 casos) + 45 correção + 25 reescrita | 150 |
| FDS / simulado objetivo | 5 preparo + 125 prova com cartão + 20 conferência (erros vão para segunda) | 150 |
| FDS / simulado discursivo | 5 preparo + 105 (3 casos à mão) + 40 correção | 150 |

**Bloco antialucinação (colar em todos os prompts jurídicos)**

```text
REGRAS DE FONTE
1. Use só as fontes anexadas. Para cada afirmação, indique norma, artigo, inciso e um trecho literal curto.
2. Se a fonte não trouxer a resposta, escreva "NÃO CONSTA NA FONTE" e pare. Não complete de memória.
3. Considere apenas legislação vigente até a publicação do Edital 001/2026 (assinado em 29/12/2026).
4. Não cite súmula ou julgado sem fonte anexada.
5. Questões: 5 alternativas (A–E), uma correta. Antes de mostrar, confira cada alternativa contra a fonte e descarte a questão se houver duas defensáveis.
6. Rotule questões criadas como "SIMULAÇÃO". Não atribua à banca estilo ou frequência sem prova real anexada.
```

**Corretor de discursivas (texto substituto)**

```text
Você corrige Estudos de Caso do cargo Agente em Defesa do Consumidor — Direito, PROCON-ES, Edital 001/2026.
Temas possíveis: Direito do Consumidor, Direito Público e Direito Privado do Anexo II.
Nota por caso (20), na proporção da Tabela 14.2:
- Conhecimento técnico-científico: 0 a 10.
- Clareza na argumentação e senso crítico: 0 a 5. Se o técnico for 0, este é 0.
- Língua Portuguesa: ortografia, pontuação, regência, concordância, parágrafos: 0 a 5. Se os dois anteriores forem 0, este é 0.
Verifique primeiro as causas de nota zero do item 14.7: fuga ao tema, tipologia errada, desestruturação acentuada, identificação do candidato.
A resposta deve ter de 15 a 20 linhas manuscritas. Vou informar o número real de linhas; não estime.
Confira cada artigo citado nas leis anexadas. Artigo que você não puder conferir: marque "NÃO CONFERIDO".
Entregue: (1) nota por critério com o trecho que a justifica; (2) os 3 erros mais graves; (3) erros de português, um a um;
(4) pontos que um espelho provavelmente exigiria e que omiti; (5) versão modelo com no máximo [MINHAS PALAVRAS POR LINHA × 18] palavras.
Não infle a nota. A nota é uma simulação, não a da banca.
```

**Simulado objetivo**

```text
Monte o simulado só com as questões reais anexadas, na composição: Português 10, Raciocínio Lógico 5, Informática 5, Ética 5,
Consumidor 20, Direito Público 15, Direito Privado 10. Se faltar questão real, informe quantas faltam por disciplina
e complete com questões rotuladas "SIMULAÇÃO", ancoradas nas leis anexadas. Entregue sem gabarito. Depois das minhas respostas,
informe acertos por disciplina, total/70, se passei de 35 e se zerei Português ou Consumidor.
```

**Monitor semanal**

```text
Toda segunda: verifique em www.avalia.org.br se há retificação, comunicado ou mudança de cronograma do Concurso Público 001/2026
do PROCON-ES. Informe data, link e o que mudou. Se não conseguir abrir a página, diga isso; não conclua que não houve mudança.
Não liste leis novas: não caem, salvo retificação do edital.
```

## Ordem de execução

1. Exportar backup e implementar a migração do `localStorage`.
2. Aplicar tópicos e leis; depois blocos; depois prompts e telas.
3. Até 03/01: baixar leis consolidadas, provas reais e montar os Projects.
4. Conferir no Planalto e no Diário Oficial do ES os itens **[B]** e **[C]**, começando por MP 1.393/2026, alterações da LC 373/2006 e Decreto 1.826-R/2007.
