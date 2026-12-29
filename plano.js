// Plano de estudo até a prova de 11/04/2027. Base: planilha "Plano de estudo Banco Central 2027", aba Plano Gran.
// Os temas e a ordem são os da planilha. As horas passaram de cerca de 12 para 20 por semana, divididas por dia.
// Matérias: di direito, fi finanças, co contabilidade, su supervisão, pt português, en inglês, rl lógica, le legislação,
// ds discursiva, rv revisão, sm simulado curto, cr correção, pr preparação.
const INICIO=new Date(2026,11,28), SEMANAS=15;
const FASES=[
 {ate:0,nome:'Início',dias:[[],                               // 29 e 30/12; folga de 31/12 a 03/01
  [['pr',1],['di',1.25],['sm',.75]],                          // só conteúdo grátis: o Gran começa em 04/01
  [['pt',1],['rl',.75],['co',.75],['en',.5]],
  [],[],[],[]]},
 {ate:1,nome:'Base',dias:[                                    // 20 h
  [['fi',1.5],['co',1],['rl',.5]],
  [['di',1.5],['su',1],['pt',.5]],
  [['fi',1],['co',1],['le',.5],['en',.5]],
  [['di',1.5],['su',1],['pt',.5]],
  [['fi',1.5],['co',1],['rl',.5]],
  [['di',1.5],['su',1],['co',1],['pt',.5]],
  [['rv',1]]]},
 {ate:6,nome:'Matéria nova',dias:[                            // 20 h: di 6, fi 4, co 4, su 2,5, pt 1, le 1, rl 1, en 0,5
  [['di',1.5],['co',1],['pt',.5]],
  [['fi',1.5],['su',1],['en',.5]],
  [['di',1.5],['co',1],['le',.5]],
  [['fi',1.5],['su',1],['rl',.5]],
  [['di',1.5],['co',1],['pt',.5]],
  [['di',1.5],['fi',1],['co',1],['su',.5]],
  [['le',.5],['rl',.5]]]},
 {ate:11,nome:'Matéria nova e discursiva',dias:[              // 20 h: di 6, su 4, fi 3, co 2,5, ds 2, pt 1, le 0,5, rl 0,5, en 0,5
  [['di',1.5],['su',1],['pt',.5]],
  [['fi',1.5],['co',1],['en',.5]],
  [['di',1.5],['su',1],['rl',.5]],
  [['fi',1.5],['co',1],['le',.5]],
  [['di',1.5],['su',1],['pt',.5]],
  [['ds',1.5],['di',1.5],['su',1]],
  [['co',.5],['ds',.5]]]},
 {ate:13,nome:'Simulados e correção',dias:[                   // 20 h: simulados curtos 5, correção 3, revisão 5, discursiva 2, específicas 5
  [['sm',1],['cr',.5],['di',1],['rv',.5]],
  [['sm',1],['cr',.5],['fi',1],['rv',.5]],
  [['sm',1],['cr',.5],['co',1],['rv',.5]],
  [['sm',1],['cr',.5],['su',1],['rv',.5]],
  [['sm',1],['cr',.5],['di',1],['rv',.5]],
  [['ds',2],['rv',2]],
  [['cr',.5],['rv',.5]]]},
 {ate:14,nome:'Reta final',dias:[                             // 12 h: a semana da prova é mais leve de propósito
  [['rv',1.5],['cr',.5],['pr',.5]],
  [['rv',1.5],['di',1]],
  [['rv',1.5],['su',.5],['ds',.5]],
  [['rv',1.5],['fi',.5],['co',.5]],
  [['rv',1],['pr',.5]],
  [['rv',.5]],
  []]}
];
// Tema de cada matéria por semana e as lições do app ligadas a ele.
const TEMAS=[
 {pr:['Entenda as fases, as datas e as matérias do seu cargo: Auditor, Perfil 1, Supervisão. Depois, comece a separar as declarações de experiência para a prova de títulos.'],di:['Quem é quem no Sistema Financeiro Nacional: CMN, Banco Central e CVM',[1]],pt:['Como a FGV cobra interpretação de texto',[2]],rl:['Porcentagem, juros simples e compostos',[3]],co:['O básico: bens, direitos, dívidas e patrimônio líquido',[0]],en:['Ler um texto curto sem dicionário',[0]]},
 {di:['Estrutura do Sistema Financeiro Nacional e primeira leitura da Lei 4.595',[1]],fi:['Para que serve o sistema financeiro; valor do dinheiro no tempo',[3,1]],co:['Balanço, resultado e estrutura conceitual (CPC 00)',[0]],su:['Quem é autorizado pelo Banco Central',[4]],pt:['Interpretação de texto',[2]],le:['Princípios da Administração',[2]],rl:['Frações, porcentagem e proporção',[3]],en:['Ler um texto curto sem dicionário',[0]]},
 {di:['CMN e Banco Central (Lei 4.595, LC 179); processo administrativo (Lei 9.784)',[1,0,5,19,23]],fi:['Instrumentos e mercados financeiros',[4,5]],co:['Cosif: estrutura, contas e documentos',[0]],su:['Autorização para funcionar; capital e patrimônio mínimos',[4]],pt:['Interpretação de texto',[2]],le:['Princípios éticos da Administração e conflito de interesses',[2]],rl:['Proposições, conectivos e conjuntos',[0]],en:['Vocabulário de risco e supervisão',[0]]},
 {di:['Processo sancionador (Lei 13.506); penalidades e termo de compromisso',[6,18,25]],fi:['Risco e retorno; carteiras; CAPM',[0,6,15,21]],co:['Instrumentos financeiros; CPC 00 e CPC 46',[1,10]],su:['Segmentação, Basileia e governança',[0,5]],pt:['Classes de palavras e período',[3]],le:['Lei 8.112: deveres e proibições',[1]],rl:['Porcentagem, juros e proporcionalidade',[3,6]],en:['Pagamentos instantâneos',[1]]},
 {di:['Sigilo bancário (LC 105); Coaf; Conselho de Recursos do SFN',[1,7,24]],fi:['Renda fixa: curva de juros, marcação a mercado, duration',[1,7,16,19]],co:['CPC 01, 06 e 25: redução de valor, arrendamento, provisões',[2,9]],su:['Patrimônio de referência, capital principal e alavancagem',[0,11]],pt:['Concordância e regência',[0]],le:['Processo disciplinar e responsabilidades',[3]],rl:['Contagem e probabilidade',[5,7]],en:['Ideias principais e secundárias',[2]]},
 {di:['Sociedades anônimas (Lei 6.404); reorganização societária; mercado de capitais',[2,8,9,26]],fi:['Derivativos: futuros, opções e swaps',[2,8,17,20]],co:['Imobilizado, intangível, investimentos e CPC 28',[4,5]],su:['Riscos de crédito, mercado, liquidez e juros',[6,1]],pt:['Pontuação e crase',[4,0]],le:['Improbidade (Lei 8.429)',[0]],rl:['Média, mediana, moda, desvio padrão, gráficos e matrizes',[5]],en:['Comparar dois textos',[3]]},
 {di:['Limitadas; cooperativas (Lei 5.764, LC 130)',[2,7,20,27]],fi:['Risco de mercado: VaR, Expected Shortfall e estresse',[2,9,22]],co:['CPC 03, 05, 23 e 24',[2,6,12]],su:['Riscos não financeiros; LCR, NSFR e Pilar 3',[7,1]],pt:['Coesão e reescrita',[1]],le:['Lei Anticorrupção (12.846) e leniência',[0,4]],rl:['Geometria, plano cartesiano e questões no estilo FGV',[4,6]],en:['Supervisão bancária em inglês',[4]]},
 {di:['Falência (Lei 11.101); intervenção e liquidação (Lei 6.024)',[3,10,11,28]],su:['Medidas preventivas; análise de instituições supervisionadas',[5,8]],fi:['Risco de crédito: PD, LGD, EAD e perda esperada',[10,18,23]],co:['CPC 10, 33, 41 e 47',[6,12]],pt:['Questões no estilo FGV: sentido das frases',[5]],le:['Questões de ética e improbidade',[4]],rl:['Problemas aritméticos',[1]],en:['Moeda digital: dois textos',[5]],ds:6},
 {di:['Títulos de crédito e valores mobiliários; responsabilidade civil',[12,13,21,29]],su:['Pagamentos: Leis 10.214 e 12.865; princípios CPMI-IOSCO',[2,9,13]],fi:['Gestão integrada de riscos, capital e liquidez',[11]],co:['Resolução CMN 4.924; patrimônio líquido; demonstrações',[7]],pt:['Questões no estilo FGV: texto',[6]],le:['Revisão da Lei 8.112',[1,3]],rl:['Sequências e relações entre pessoas',[2]],en:['Revisão de conectores e falsos amigos',[4]],ds:4},
 {di:['Penal, parte geral: crime, ilicitude, imputabilidade, concurso',[14,15]],su:['Pix, Open Finance, tokenização e ativos virtuais',[2,9]],fi:['Risco operacional; securitização; resseguro e títulos ligados a seguros',[11,12]],co:['Conglomerado prudencial, cooperativas, consórcios e auditoria',[8]],pt:['Questões no estilo FGV',[5]],le:['Revisão do processo disciplinar',[3]],rl:['Contas de prova',[6]],en:['Uma prova anterior de inglês da FGV, no site oficial',[5]],ds:1},
 {di:['Penal: patrimônio, fé pública, Administração e finanças públicas',[16,30]],su:['Lavagem de dinheiro (Lei 9.613); câmbio (Lei 14.286)',[3,10,12]],fi:['Intermediação, estabilidade financeira e concorrência',[3,13,24]],co:['Análise vertical, horizontal e índices',[3,11]],pt:['Questões no estilo FGV',[6]],le:['Revisão de improbidade',[0,4]],rl:['Lógica e contagem',[7]],en:['Supervisão bancária em inglês',[4]],ds:2},
 {di:['Crimes contra o SFN (Lei 7.492), tributários, econômicos e falimentares',[4,17,22]],su:['Consumidor financeiro; segurança cibernética (Resolução 4.893)',[8,3,12]],fi:['Finanças digitais: fintechs, stablecoins e moeda digital',[14]],co:['Questões de Cosif e CPCs',[0,9,12]],pt:['Crase, concordância e regência em questões',[0]],le:['Revisão da Lei Anticorrupção',[4]],rl:['Geometria e gráficos em questões',[4,5]],en:['Uma prova anterior de inglês da FGV, no site oficial',[5]],ds:5},
 {di:['Revisão: processo sancionador, CMN e Banco Central',[6,18]],fi:['Revisão: carteiras e renda fixa',[15,16]],co:['Revisão: CPCs com números',[9]],su:['Revisão: capital e liquidez',[11]],ds:0},
 {di:['Revisão: falência, títulos e crimes contra o SFN',[21,22]],fi:['Revisão: derivativos, VaR e crédito',[17,18]],co:['Revisão: perda esperada e análise',[10,11]],su:['Revisão: lavagem e pagamentos',[12,13]],ds:7},
 {pr:['Conferir o local de prova, o trajeto, o documento e a caneta de tubo transparente.'],di:['Bloco curto de questões',[18,22]],fi:['Bloco curto de questões',[15]],co:['Bloco curto de questões',[9]],su:['Bloco curto de questões',[11]],ds:4}
];
// Ordem de estudo das lições em cada matéria, do básico ao avançado.
const ORD={rl:[3,0,6,5,7,4,1,2],le:[2,1,3,0,4],en:[0,1,2,3,4,5],pt:[2,3,0,4,1,5,6],co:[0,1,10,2,9,4,5,6,12,7,8,3,11],su:[4,0,5,11,6,1,7,8,2,9,13,3,10,12],fi:[3,1,4,5,0,6,15,21,7,16,19,2,8,17,20,9,22,10,18,23,11,12,13,24,14],di:[1,0,5,19,23,6,18,25,7,24,2,8,9,26,20,27,3,10,11,28,12,13,21,29,14,15,16,30,4,17,22]};
const EVENTOS={'2027-01-04':'Hoje começam as aulas do Gran: faça a assinatura antes de abrir a primeira. Também abrem as inscrições, às 16h, no site da FGV. Escolha o perfil e a cidade e confira se tem direito a cotas ou atendimento especial. Hoje também começa o pedido de isenção da taxa.','2027-01-06':'Último dia para pedir isenção da taxa, até as 18h.','2027-02-04':'Último dia de inscrição, até as 18h. Confira se os documentos pedidos foram enviados.','2027-02-05':'Último dia para pagar a taxa de R$ 100.','2027-04-05':'Previsão de divulgação do local de prova.','2027-04-10':'Véspera: revisão leve, separar documento e caneta de tubo transparente, dormir cedo.','2027-04-11':'Dia da prova. Objetiva das 8h às 13h e discursiva das 16h às 20h. Portões fecham às 7h30 e às 15h30.'};
// Provas anteriores da FGV com matérias parecidas. O app só aponta o endereço oficial.
const PROVAS=[
 ['CVM 2024, inspetor','Finanças, contabilidade com CPCs, direito empresarial, português, inglês e discursiva. É a mais próxima da sua.','https://conhecimento.fgv.br/concursos/cvm24'],
 ['Receita Federal 2022, auditor-fiscal','Português, inglês, raciocínio lógico e direito administrativo.','https://conhecimento.fgv.br/concursos/rfb22'],
 ['Banestes 2022, analista','Finanças, mercado financeiro, contabilidade e conhecimentos bancários.','https://conhecimento.fgv.br/concursos/banestes22/1'],
 ['TCU 2021, auditor','Português, inglês, direito e contabilidade.','https://conhecimento.fgv.br/concursos/tcu21']];
// Percentuais publicados pelo TEC Concursos em 22/12/2022 sobre provas da FGV.
const COBRA=[['Português','interpretação 34%, morfologia 15%, semântica 7%, reescrita 6%, coesão 5%'],['Raciocínio lógico','porcentagem 9%, geometria plana 8%, argumentação 7%'],['Contabilidade geral','índices 14%, ativo 12%, fluxos de caixa 8%, CPC 00 6%'],['Conhecimentos bancários','Sistema Financeiro Nacional 38%, mercado de capitais 29%, lavagem de dinheiro 20%']];
