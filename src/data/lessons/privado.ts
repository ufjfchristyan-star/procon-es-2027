import type { TopicLesson } from './consumidor';

export const PRIVADO_LESSONS: Record<string, TopicLesson> = {
  pr1: {
    legalBasis: 'DL nº 4.657/1942 (LINDB, arts. 1º–30)',
    summaryBullets: [
      'Vigência (art. 1º): 45 dias após publicação oficial no Brasil; 3 meses no exterior (salvo disposição em contrário).',
      'Revogação (art. 2º): lei geral não revoga especial; NÃO há repristinação automática (só expressa).',
      'Integração (art. 4º): analogia, costumes e princípios gerais de direito.',
      'Direito intertemporal (art. 6º): protege ato jurídico perfeito, direito adquirido e coisa julgada.',
      'Arts. 20–24 (Direito Público na LINDB): decidir considerando consequências práticas (20); indicar condições de regularização ao invalidar (21); considerar obstáculos reais do gestor (22); prever regime de transição em nova orientação (23); vedar invalidação retroativa por mudança posterior de orientação geral (24).',
      'Art. 28: agente público responde pessoalmente por decisões/pareceres apenas em caso de DOLO ou ERRO GROSSEIRO.',
    ],
    examTrap: 'Atenção: não confundir vacatio legis no Brasil (45 dias) com exterior (3 meses). Erro leve do agente não gera responsabilização pessoal (LINDB art. 28).',
  },
  pr2: {
    legalBasis: 'CC arts. 104–211',
    summaryBullets: [
      'Validade (art. 104): agente capaz, objeto lícito/possível/determinado ou determinável, forma prescrita ou não defesa em lei.',
      'Defeitos que geram ANULABILIDADE (decadência de 4 anos): erro, dolo, coação, estado de perigo, lesão e fraude contra credores.',
      'SIMULAÇÃO (art. 167): gera NULIDADE absoluta (não convalesce com o tempo e pode ser decretada de ofício!).',
      'Nulidade (art. 166) = ordem pública, de ofício, não admite ratificação. Anulabilidade (art. 171) = interesse privado, não é de ofício, admite ratificação.',
      'Prescrição (art. 189): atinge a pretensão; geral = 10 anos (art. 205); interrompe-se 1 única vez. Decadência: atinge o direito potestativo.',
    ],
    keyTable: {
      caption: 'Nulidade × Anulabilidade',
      headers: ['Critério', 'Nulidade (art. 166)', 'Anulabilidade (art. 171)'],
      rows: [
        ['De ofício pelo juiz?', 'Sim', 'Não'],
        ['Admite confirmação?', 'Não', 'Sim'],
        ['Exemplo típico', 'Simulação', 'Erro, dolo, coação, lesão'],
        ['Prazo', 'Não prescreve/convalesce', '4 anos (defeitos) / 2 anos (regra residual)'],
      ],
    },
    examTrap: 'Pegadinha clássica: dizer que a simulação é anulável — no CC/2002 a simulação é NULA!',
  },
  pr3: {
    legalBasis: 'CC arts. 233–420 + Lei nº 14.905/2024',
    summaryBullets: [
      'Solidariedade (art. 265): NÃO se presume — resulta da lei ou da vontade das partes.',
      'Mora (cumprimento ainda útil) × inadimplemento absoluto (cumprimento tornou-se inútil).',
      'Lei nº 14.905/2024 (novos arts. 389 e 406 do CC):',
      '• Correção monetária legal (sem índice contratado): variação do IPCA (IBGE).',
      '• Juros legais (sem taxa contratada ou lei específica): Taxa SELIC deduzido o IPCA (se negativo = ZERO!).',
      'Perdas e danos (art. 402): dano emergente (o que efetivamente perdeu) + lucros cessantes (o que razoavelmente deixou de lucrar).',
    ],
    examTrap: 'Com a Lei 14.905/2024, os juros legais supletivos no CC são SELIC MENOS IPCA (não mais 1% ao mês fixo!).',
  },
  pr4: {
    legalBasis: 'CC arts. 421–480',
    summaryBullets: [
      'Função social do contrato (art. 421) e boa-fé objetiva (art. 422): cria deveres anexos (informação, lealdade, cooperação) e veda venire contra factum proprium e tu quoque.',
      'Contratos paritários (art. 421-A): intervenção mínima e revisão contratual excepcional.',
      'Contrato de adesão no CC (arts. 423–424): interpretação mais favorável ao aderente em cláusulas ambíguas; nula renúncia antecipada a direito.',
      'Extinção: resolução (inadimplemento/onerosidade excessiva), resilição (vontade — distrato ou denúncia) e rescisão (nulidade/lesão).',
      'Vícios redibitórios (arts. 441–446): defeitos ocultos em contratos comutativos (ações edilícias: redibitória ou quanti minoris).',
    ],
    examTrap: 'O prazo de vícios redibitórios no CC (art. 445: 30d móvel / 1 ano imóvel) é DIFERENTE dos prazos do CDC (art. 26: 30d não durável / 90d durável)!',
  },
  pr5: {
    legalBasis: 'CC arts. 481–802',
    summaryBullets: [
      'Compra e venda (art. 481): contrato gera obrigação; propriedade só se transfere pela TRADIÇÃO (móveis) ou REGISTRO (imóveis).',
      'Prestação de serviços (art. 594): prazo máximo de 4 anos (art. 598).',
      'Empréstimo: comodato (coisa infungível, sempre gratuito) × mútuo (coisa fungível, pode ser oneroso/juros).',
      'Seguro (art. 757): garantia contra risco predeterminado; agravamento intencional do risco pelo segurado acarreta perda da garantia.',
    ],
    examTrap: 'A compra e venda de imóvel NÃO transfere propriedade apenas com a escritura — exige registro no Cartório de Registro de Imóveis.',
  },
  pr6: {
    legalBasis: 'CC arts. 186–188 e 927–954',
    summaryBullets: [
      'Responsabilidade subjetiva (regra no CC): ato ilícito + culpa/dolo + dano + nexo.',
      'Responsabilidade objetiva (art. 927, par. único): nos casos previstos em lei ou quando a atividade implicar RISCO por sua natureza.',
      'Excludentes de ilicitude (art. 188): legítima defesa, exercício regular de direito e estado de necessidade (este último ainda pode gerar dever de indenizar terceiro inocente — art. 929!).',
      'Dano material, dano moral e dano estético são distintos e CUMULÁVEIS.',
    ],
    examTrap: 'Atenção: estado de necessidade afasta ilicitude, mas se lesar terceiro que não causou o perigo, há dever de indenizar (com direito de regresso contra o culpado)!',
  },
  pr7: {
    legalBasis: 'CC arts. 966–980 e 1.142–1.195',
    summaryBullets: [
      'Empresário (art. 966): exerce profissionalmente atividade econômica organizada para produção/circulação de bens ou serviços.',
      'Exceção (par. único): profissão intelectual (científica, literária ou artística) NÃO é empresário, salvo se constituir elemento de empresa.',
      'Estabelecimento (art. 1.142, red. Lei 14.382/2022): complexo de bens organizado; NÃO se confunde com o local, que pode ser físico ou VIRTUAL!',
      'Trespasse (venda do estabelecimento): cláusula implícita de não restabelecimento pelo alienante por 5 anos, salvo autorização expressa (art. 1.147).',
    ],
    examTrap: 'O estabelecimento empresarial virtual está expressamente previsto no CC art. 1.142, §1º — não é mais apenas físico!',
  },
  pr8: {
    legalBasis: 'CC arts. 50 e 981–1.141 + Lei nº 6.404/1976',
    summaryBullets: [
      'LTDA (art. 1.052): responsabilidade restrita ao valor das quotas, mas solidária pela integralização do capital social. Pode ser unipessoal.',
      'S/A (Lei 6.404/1976): capital dividido em ações; sócio responde pelo preço de emissão das ações subscritas/adquiridas.',
      'Teoria Maior — CC art. 50: exige abuso da personalidade (desvio de finalidade OU confusão patrimonial). Admite desconsideração inversa (§3º). Grupo econômico por si só NÃO autoriza (§4º).',
      'Teoria Menor — CDC art. 28, §5º: basta a personalidade jurídica ser obstáculo ao ressarcimento de prejuízos ao consumidor.',
    ],
    keyTable: {
      caption: 'Desconsideração: CC art. 50 × CDC art. 28, §5º',
      headers: ['Critério', 'CC art. 50 (Maior)', 'CDC art. 28, §5º (Menor)'],
      rows: [
        ['Âmbito', 'Relações civis/empresariais', 'Consumo'],
        ['Exigência', 'Desvio de finalidade ou confusão patrimonial', 'Obstáculo ao ressarcimento'],
        ['Mera insolvência basta?', 'NÃO', 'SIM'],
      ],
    },
    examTrap: 'No CC art. 50 (alterado pela Lei da Liberdade Econômica), mero inadimplemento ou encerramento irregular não bastam sem prova de abuso.',
  },
  pr9: {
    legalBasis: 'Lei nº 11.101/2005',
    summaryBullets: [
      'Aplicável a empresário e sociedade empresária (EXCLUI empresa pública, SEM, instituição financeira, cooperativa de crédito, seguradora).',
      'Recuperação Judicial: exige exercício regular há mais de 2 anos; stay period (suspensão de execuções) de 180 dias, prorrogável 1 vez por igual período em caráter excepcional.',
      'Falência: créditos extraconcursais (art. 84) são pagos ANTES dos concursais (art. 83).',
      'Topo dos concursais (art. 83): trabalhistas (limitados a 150 SM por credor) e acidentes de trabalho → garantia real → tributários (sem multas) → quirografários.',
    ],
    examTrap: 'Na falência, créditos com garantia real vêm ANTES dos tributários (salvo extraconcursais e trabalhistas até 150 SM)!',
  },
  pr10: {
    legalBasis: 'CC arts. 1.196–1.227',
    summaryBullets: [
      'Posse (art. 1.196): exercício de fato de algum poder inerente à propriedade (teoria objetiva de Ihering).',
      'Classificações: direta (locatário) × indireta (locador); justa (não violenta, clandestina ou precária) × injusta; boa-fé × má-fé.',
      'Detenção (art. 1.198): fâmulo da posse (age por ordem de outrem — ex.: caseiro); não gera usucapião.',
      'Direitos reais (art. 1.225): rol taxativo (propriedade, superfície, servidões, usufruto, uso, habitação, penhor, hipoteca, anticrese etc.).',
    ],
    examTrap: 'Direitos reais seguem numerus clausus (só são os previstos em lei), diferente dos contratos atípicos que são livres!',
  },
  pr11: {
    legalBasis: 'CC arts. 887–926 + Leis 7.357/85, 5.474/68, 13.775/18 + Dec. 57.663/66',
    summaryBullets: [
      'Princípios (art. 887 CC): cartularidade (mitigada nos títulos eletrônicos/escriturais!), literalidade e autonomia (inoponibilidade de exceções pessoais a terceiro de boa-fé).',
      'Endosso (transfere título e vincula em regra o endossante) × Aval (garantia cambiária autônoma, sem benefício de ordem!).',
      'Cheque (Lei 7.357/85): ordem de pagamento à vista; apresentação em 30 dias (mesma praça) ou 60 dias (praça diversa); execução prescreve em 6 meses após prazo de apresentação.',
      'Duplicata (Lei 5.474/68 + Lei 13.775/18): título causal (venda mercantil ou serviços) e previsão de emissão escritural.',
      'Nota Promissória (LUG — Dec. 57.663/66): promessa de pagamento (não cabe aceite!); prescrição contra emitente: 3 anos do vencimento.',
    ],
    examTrap: 'Aval NÃO tem benefício de ordem (é obrigação autônoma e solidária), diferente da fiança civil!',
  },
  pr12: {
    legalBasis: 'DL 911/1969 + Leis 9.514/1997 e 6.099/1974 + CDC art. 52',
    summaryBullets: [
      'Alienação fiduciária de móveis (DL 911/69): credor tem propriedade resolúvel; busca e apreensão exige comprovação da mora; após liminar, 5 dias para pagar integralidade da dívida e reaver o bem.',
      'Alienação fiduciária de imóveis (Lei 9.514/97): execução extrajudicial no Cartório de Registro de Imóveis após intimação p/ purgar mora em 15 dias.',
      'Arrendamento mercantil / Leasing (Lei 6.099/74): locação com opção de compra ao final (VRG — Valor Residual Garantido).',
      'Crédito ao consumidor (CDC art. 52): informação prévia de CET/juros/parcelas; liquidação antecipada com redução proporcional de juros (§2º).',
    ],
    examTrap: 'Na alienação fiduciária de móveis (DL 911), para reaver o bem em 5 dias é preciso pagar a INTEGRALIDADE da dívida pendente (não apenas as parcelas atrasadas!).',
  },
  pr13: {
    legalBasis: 'CC arts. 1º–103',
    summaryBullets: [
      'Personalidade civil (art. 2º): começa do nascimento com vida (direitos do nascituro resguardados desde a concepção).',
      'Incapacidade absoluta (art. 3º, pós-Estatuto da Pessoa com Deficiência): APENAS menores de 16 anos!',
      'Incapacidade relativa (art. 4º): 16–18 anos, ébrios habituais, viciados em tóxicos, os que por causa transitória/permanente não puderem exprimir vontade e pródigos.',
      'Bens públicos (arts. 98–103): uso comum, uso especial e dominicais. Apenas DOMINICAIS podem ser alienados (observadas exigências legais). Nenhum bem público sofre usucapião!',
    ],
    examTrap: 'Pessoa com deficiência mental ou intelectual NÃO é mais absolutamente incapaz no CC após a Lei 13.146/2015 — apenas menores de 16 anos!',
  },
};
