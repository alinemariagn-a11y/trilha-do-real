// Lição de cada aula em vídeo: texto completo e questões só do assunto daquela aula. Separada da Trilha e do jogo.
// aulaL(aulas, matéria, título, partes [título, texto], exemplo, pegadinha, questões). Só acrescente no fim: o progresso usa o código da primeira aula.
const AULAL=[], lM=(t,o,x)=>({k:'e',t,o,x}), lV=(t,c,x)=>({k:'v',t,c,x}), lN=(t,r,un,x)=>({k:'n',t,r,un,x});
const aulaL=(c,u,t,s,ex,p,q)=>AULAL.push({id:c.split(',')[0],c:c.split(','),u,t,s,ex,p,q});

/* ---------- 29 e 30/12 ---------- */
aulaL('y:edi','di','O edital do Banco Central',[
['O cargo','São 150 vagas: 100 para Auditor e 50 para Técnico, fora o cadastro de reserva. Auditor pede nível superior em qualquer área. O seu perfil é o 1, Supervisão: o trabalho é acompanhar bancos, cooperativas e outras instituições autorizadas.'],
['As duas provas','No dia 11/04/2027, data prevista, há prova objetiva das 8h às 13h e discursiva das 16h às 20h. A objetiva tem questões de cinco alternativas. A discursiva tem 2 questões de até 30 linhas, com 20 pontos cada.'],
['Mínimos','Não basta a soma. É preciso atingir pelo menos metade dos pontos em conhecimentos gerais e metade em específicos. Na discursiva, são ao menos 10 pontos em cada uma das duas questões. Por isso nenhuma matéria pode ser abandonada.'],
['Onde estão os pontos','Direito, finanças, supervisão e contabilidade são os conhecimentos específicos e somam a maior parte da prova. Português é a maior matéria dos gerais. Inglês, raciocínio lógico e a outra matéria geral completam o grupo.'],
['Datas que não voltam','Inscrição de 4 de janeiro a 4 de fevereiro de 2027, no site da FGV. O pedido de isenção da taxa vai só de 4 a 6 de janeiro, até as 18h. Quem tem título ou experiência precisa separar os documentos com antecedência.']],
'Imagine alguém que acerta 90% dos específicos e 40% dos gerais. A soma é alta, mas a pessoa é eliminada, porque não chegou à metade dos gerais.',
'“Data provável” pode mudar. Confira sempre o site da FGV antes de comprar passagem ou marcar compromisso.',[
lM('Uma pessoa fez 80% dos pontos de específicos e 45% dos pontos de gerais na objetiva. O que acontece?',['É eliminada, porque não atingiu a metade dos gerais.','É aprovada, porque a soma compensa.','Faz a discursiva só de conhecimentos gerais.','Pode refazer a parte de gerais.'],'O mínimo vale para cada grupo. Ponto sobrando em específicos não cobre a falta em gerais.'),
lM('Qual é a formação exigida para o cargo de Auditor?',['Nível superior em qualquer área.','Nível superior só em Contabilidade, Direito ou Economia.','Nível médio completo.','Pós-graduação em finanças.'],'O edital aceita qualquer curso superior. O nível médio vale para Técnico.'),
lV('Na discursiva, tirar 20 em uma questão e 5 na outra garante o mínimo, porque a soma passa de 20.',0,'São pelo menos 10 pontos em cada questão. O 5 elimina, mesmo com 20 na outra.'),
lV('O prazo para pedir isenção da taxa é bem mais curto que o prazo de inscrição.',1,'A isenção vai de 4 a 6 de janeiro. A inscrição vai até 4 de fevereiro.'),
lN('Quantas vagas imediatas há para Auditor, somando todos os perfis?',100,'vagas','São 100 para Auditor e 50 para Técnico, no total de 150.')]);

aulaL('y:sfn','di','Sistema Financeiro Nacional: quem é quem',[
['Para que serve','O Sistema Financeiro Nacional, ou SFN, aproxima quem tem dinheiro sobrando de quem precisa dele. O banco capta do poupador, chamado agente superavitário, e empresta ao tomador, o agente deficitário. Isso se chama intermediação financeira.'],
['Três níveis','Normativos: criam as regras. Supervisores: fiscalizam se elas são cumpridas. Operadores: atendem o público, como bancos, corretoras e seguradoras. Quase toda questão pede em qual nível está cada nome.'],
['Moeda, crédito, capitais e câmbio','O Conselho Monetário Nacional, o CMN, faz as regras. Dois supervisores cuidam do cumprimento: o Banco Central, com bancos, crédito e câmbio, e a Comissão de Valores Mobiliários, a CVM, com ações, debêntures e fundos.'],
['Seguros privados','A regra vem do Conselho Nacional de Seguros Privados, o CNSP. A fiscalização é da Superintendência de Seguros Privados, a Susep. Aqui também entram a previdência aberta, que qualquer pessoa contrata, e a capitalização.'],
['Previdência fechada','São os fundos de pensão, só para empregados de certas empresas ou membros de associações. A regra é do Conselho Nacional de Previdência Complementar, o CNPC. A fiscalização é da Previc.'],
['Quem está no topo','CMN, CNSP e CNPC são órgãos só normativos: não atendem o público nem executam. O CMN é formado pelo ministro da Fazenda, que preside, pelo ministro do Planejamento e Orçamento e pelo presidente do Banco Central.']],
'Uma corretora vende ações sem avisar os riscos: assunto da CVM. Um banco empresta sem capital suficiente: assunto do Banco Central. Uma seguradora se nega a pagar: assunto da Susep.',
'Previdência aberta é Susep. Previdência fechada é Previc. A banca troca as duas o tempo todo.',[
lM('Qual entidade fiscaliza os fundos de pensão, que são as entidades fechadas de previdência?',['Previc','Susep','CVM','Banco Central'],'Fechada é Previc. A Susep cuida da previdência aberta, dos seguros e da capitalização.'),
lM('Qual destes é um órgão normativo do SFN?',['Conselho Monetário Nacional','Banco Central do Brasil','Comissão de Valores Mobiliários','Caixa Econômica Federal'],'O CMN cria as regras. Banco Central e CVM são supervisores. A Caixa é operadora.'),
lM('Um banco capta depósitos de clientes e empresta o dinheiro a empresas. Esse papel chama-se:',['intermediação financeira.','atividade normativa.','supervisão prudencial.','política fiscal.'],'O banco fica entre quem poupa e quem toma emprestado. Criar regra e supervisionar são papéis de outros níveis.'),
lV('O Banco Central faz parte do CMN como instituição, e toda a sua diretoria vota.',0,'Só o presidente do Banco Central é membro, ao lado dos ministros da Fazenda e do Planejamento e Orçamento.'),
lV('A CVM supervisiona o mercado de ações e de debêntures.',1,'Ações e debêntures são valores mobiliários, a área da CVM.'),
lM('Seguros, previdência aberta e capitalização seguem as normas de qual conselho?',['CNSP','CMN','CNPC','Copom'],'O CNSP cria as regras, e a Susep fiscaliza. O CNPC trata da previdência fechada.')]);

aulaL('y:fgv','pt','Como a FGV cobra interpretação e reescrita',[
['O jeito da banca','A FGV usa frases e textos curtos e pede raciocínio, não regra decorada. As alternativas são parecidas entre si, e a certa costuma ser a que menos exagera. Leia o comando duas vezes antes do texto.'],
['Interpretar é provar','A resposta precisa ter apoio no texto. Se você precisa completar com sua opinião ou com algo que sabe de fora, a alternativa está errada, mesmo que seja verdade no mundo real.'],
['Três erros clássicos','Extrapolar: ir além do que foi dito. Reduzir: tomar uma parte como se fosse o todo. Contradizer: afirmar o oposto, às vezes por uma palavra só. Dê nome ao erro de cada alternativa que você elimina.'],
['Reescrita: primeiro o sentido','Na reescrita, compare o sentido antes da gramática. Veja o que mudou: conector, tempo do verbo, posição do advérbio, quem faz a ação. Só depois confira concordância, regência, crase e pontuação.'],
['Trocas que costumam funcionar','Voz ativa por passiva, com o mesmo tempo verbal. “Embora” por “ainda que”. Substantivo por verbo, como em “a queda dos juros” e “os juros caíram”. Cada troca precisa manter quem fez, quando e com que certeza.'],
['Palavras que mudam tudo','Só, apenas, até, ainda, já, nunca, todos, quase. Mudar o lugar de “só” muda o alcance dele. Trocar “pode” por “deve” muda possibilidade em obrigação.']],
'Original: “O banco pode rever a taxa”. Reescrita errada: “O banco deverá rever a taxa”. A gramática está perfeita, mas a possibilidade virou obrigação.',
'Alternativa bem escrita não é alternativa certa. Na reescrita, a maioria das erradas está correta na gramática e muda o sentido.',[
lM('Qual reescrita mantém o sentido de “Embora os juros tenham caído, o crédito não cresceu”?',['Os juros caíram, mas o crédito não cresceu.','Os juros caíram, portanto o crédito não cresceu.','Como os juros caíram, o crédito não cresceu.','Se os juros caírem, o crédito não crescerá.'],'“Embora” indica um obstáculo que não impediu o resultado. “Mas” mantém o contraste. As outras criam conclusão, causa ou condição.'),
lM('O texto diz: “Alguns bancos reduziram tarifas em maio”. Qual conclusão é permitida?',['Houve banco que reduziu tarifas em maio.','Os bancos reduziram tarifas em maio.','Nenhum banco aumentou tarifas em maio.','As tarifas caíram porque houve concorrência.'],'“Alguns” não autoriza falar de todos. O texto também não fala de aumento nem de causa.'),
lM('Em “Só o auditor assinou o relatório”, a palavra “só” informa que:',['ninguém além do auditor assinou.','o auditor não fez mais nada.','o auditor assinou apenas o relatório.','o auditor estava sozinho na sala.'],'“Só” está junto de “o auditor” e limita a pessoa. Para limitar o objeto, seria “O auditor assinou só o relatório”.'),
lV('Uma alternativa que diz algo verdadeiro, mas que não aparece nem se deduz do texto, deve ser descartada.',1,'É a extrapolação. Na prova, vale o que o texto sustenta.'),
lV('Trocar “O BC divulgou a ata” por “A ata foi divulgada pelo BC” muda o sentido.',0,'É só a passagem para a voz passiva, com o mesmo tempo verbal e o mesmo agente.')]);

aulaL('y:jus','rl','Juros simples',[
['As quatro peças','Capital, C, é o valor inicial. Taxa, i, é o percentual por período. Tempo, t, é o número de períodos. Juro, J, é o que se paga pelo uso do dinheiro. O montante, M, é a soma: M = C + J.'],
['A fórmula','J = C × i × t. A taxa entra em número decimal: 2% vira 0,02. Juntando as duas fórmulas, M = C × (1 + i × t).'],
['Por que é “simples”','O juro é sempre calculado sobre o capital inicial. Por isso é igual em todos os períodos, e o montante cresce em linha reta.'],
['Taxa e tempo na mesma unidade','Taxa ao mês pede tempo em meses. Taxa ao ano pede tempo em anos. Nos juros simples, basta multiplicar ou dividir: 1% ao mês equivale a 12% ao ano, e 24% ao ano equivalem a 2% ao mês.'],
['Achar outra peça','Com três valores, você acha o quarto. Para a taxa, i = J ÷ (C × t). Para o tempo, t = J ÷ (C × i). Para o capital, C = J ÷ (i × t).']],
'R$ 2.000 a 3% ao mês por 5 meses: J = 2.000 × 0,03 × 5 = 300. O montante é R$ 2.300.',
'O enunciado dá taxa ao ano e prazo em meses de propósito. Ajuste a unidade antes de fazer qualquer conta.',[
lN('Quanto rendem de juros R$ 1.500 a 2% ao mês, juros simples, em 4 meses?',120,'reais','1.500 × 0,02 × 4 = 120.'),
lN('Qual é o montante de R$ 5.000 a 12% ao ano, juros simples, em 6 meses?',5300,'reais','12% ao ano são 1% ao mês. 5.000 × 0,01 × 6 = 300. Montante: 5.300.'),
lM('Um capital de R$ 800 rendeu R$ 96 de juros simples em 6 meses. A taxa mensal foi de:',['2%','1,2%','12%','6%'],'i = 96 ÷ (800 × 6) = 96 ÷ 4.800 = 0,02, ou 2% ao mês. Os 12% são o total do período.'),
lV('Nos juros simples, o juro do quinto mês é maior que o do primeiro.',0,'O juro é calculado sempre sobre o capital inicial, então é igual em todos os meses.'),
lM('Em quanto tempo um capital dobra a juros simples de 5% ao mês?',['20 meses','10 meses','15 meses','25 meses'],'Para dobrar, o juro precisa ser igual ao capital: i × t = 1. Então t = 1 ÷ 0,05 = 20 meses.')]);

aulaL('y:juc','rl','Juros compostos',[
['Juro sobre juro','No regime composto, o juro de cada período é somado ao saldo, e o período seguinte calcula sobre esse saldo maior. É o regime dos bancos, dos investimentos e do cartão.'],
['A fórmula','M = C × (1 + i)ᵗ. O tempo vai no expoente. O juro é a diferença: J = M − C.'],
['Fator de aumento','Pense em multiplicar. Subir 10% é multiplicar por 1,10. Dois meses a 10% é 1,10 × 1,10 = 1,21, ou 21% no total, e não 20%.'],
['Simples contra composto','No primeiro período, os dois dão o mesmo resultado. Depois dele, o composto rende mais. Em prazo menor que um período, o simples rende mais.'],
['Taxas equivalentes','No composto, não se multiplica a taxa pelo número de meses. 1% ao mês não é 12% ao ano: é 1,01¹² − 1, cerca de 12,68%.']],
'R$ 1.000 a 10% ao mês por 3 meses: 1.000 × 1,1 × 1,1 × 1,1 = R$ 1.331. No simples, seriam R$ 1.300.',
'O erro mais comum é multiplicar a taxa pelo tempo. Isso só vale nos juros simples.',[
lN('R$ 2.000 a 10% ao mês, juros compostos, por 2 meses. Qual é o montante?',2420,'reais','2.000 × 1,1 × 1,1 = 2.420.'),
lN('Uma aplicação rende 20% ao ano, compostos. Quanto rende no total em 2 anos?',44,'%','1,2 × 1,2 = 1,44, ou 44% de aumento.'),
lM('No fim do primeiro período, com a mesma taxa e o mesmo capital, os montantes simples e composto são:',['iguais.','maiores no composto.','maiores no simples.','impossíveis de comparar.'],'Ainda não existe juro anterior para render juro. A diferença só aparece a partir do segundo período.'),
lV('Uma taxa de 2% ao mês, composta, equivale a exatamente 24% ao ano.',0,'Equivale a 1,02¹² − 1, cerca de 26,8% ao ano. Os 24% são a conta dos juros simples.'),
lM('Um capital de R$ 1.000 virou R$ 1.210 em 2 meses, com juros compostos. A taxa mensal foi de:',['10%','10,5%','21%','11%'],'1.210 ÷ 1.000 = 1,21, e a raiz de 1,21 é 1,1. Os 10,5% saem da conta errada de dividir 21 por 2.')]);

aulaL('y:ctb','co','Contabilidade do zero',[
['Para que serve','A contabilidade registra e explica o patrimônio de uma empresa, para que donos, bancos e governo possam decidir. O objeto dela é o patrimônio: bens, direitos e obrigações.'],
['Patrimônio','Bens são o que a empresa tem, como caixa, estoque e máquinas. Direitos são o que ela tem a receber. Obrigações são o que ela deve. O patrimônio líquido é a sobra: bens + direitos − obrigações.'],
['Entidade e competência','Entidade: o dinheiro da empresa não se mistura com o do dono. Competência: receita e despesa são registradas quando acontecem, não quando o dinheiro entra ou sai.'],
['Débito e crédito','Todo registro tem dois lados de mesmo valor: são as partidas dobradas. Débito aumenta ativo e despesa. Crédito aumenta passivo, patrimônio líquido e receita. Débito não quer dizer coisa ruim.'],
['A foto e o filme','O balanço patrimonial é a foto do patrimônio em uma data. A demonstração do resultado, a DRE, é o filme do período: receitas menos custos e despesas, até chegar ao lucro ou prejuízo.'],
['Circulante e não circulante','No ativo, circulante é o que deve virar dinheiro em até 12 meses após a data do balanço. O resto é não circulante, como imóveis de uso. No passivo, vale o mesmo prazo para o que se deve pagar.']],
'Compra de estoque de R$ 500 a prazo: débito em estoques, que são ativo, e crédito em fornecedores, que são passivo. O patrimônio líquido não muda.',
'Vender a prazo gera receita hoje, mesmo sem entrar dinheiro. É a competência, e é por isso que uma empresa com lucro pode estar sem caixa.',[
lN('Uma empresa tem bens de 300, direitos de 200 e obrigações de 350. Qual é o patrimônio líquido?',150,'','300 + 200 − 350 = 150.'),
lM('Uma loja vendeu em dezembro para receber em fevereiro. Pela competência, a receita é registrada em:',['dezembro.','fevereiro.','janeiro.','metade em cada mês.'],'A receita nasce quando a venda acontece. O recebimento só troca o direito por dinheiro.'),
lM('Pagar uma dívida com fornecedor em dinheiro provoca:',['redução do ativo e do passivo.','redução só do ativo.','uma despesa no resultado.','aumento do patrimônio líquido.'],'Sai caixa e some a dívida, no mesmo valor. A despesa ou o custo já foi reconhecido antes.'),
lV('Um crédito em conta de receita aumenta essa receita.',1,'Receita, passivo e patrimônio líquido aumentam com crédito. Ativo e despesa aumentam com débito.'),
lV('O balanço patrimonial mostra as receitas e as despesas do ano.',0,'Receitas e despesas aparecem na DRE. O balanço mostra ativo, passivo e patrimônio líquido em uma data.')]);

/* ---------- finanças ---------- */
aulaL('mf1.1','fi','Matemática financeira: conceitos gerais',[
['Valor do dinheiro no tempo','R$ 100 hoje valem mais que R$ 100 daqui a um ano, porque o dinheiro de hoje pode render. Só se comparam valores que estejam na mesma data.'],
['Os elementos','Capital ou valor presente, juro, taxa, prazo e montante ou valor futuro. A taxa é o juro dividido pelo capital, sempre ligada a um período: ao mês, ao ano.'],
['Capitalizar e descontar','Levar um valor para o futuro é capitalizar: multiplica-se por (1 + i)ⁿ. Trazer do futuro para hoje é descontar: divide-se por (1 + i)ⁿ.'],
['Regimes','No simples, o juro incide só sobre o capital inicial. No composto, incide sobre o saldo com os juros anteriores. O mercado financeiro usa quase sempre o composto.'],
['Fluxo de caixa','É a linha do tempo com entradas e saídas. Desenhe: entrada para cima, saída para baixo, e a data embaixo. Metade dos erros some quando o desenho está certo.']],
'Receber R$ 1.210 daqui a 2 anos, com taxa de 10% ao ano, vale hoje 1.210 ÷ 1,21 = R$ 1.000.',
'Nunca some parcelas de datas diferentes sem antes trazer todas para a mesma data.',[
lN('Quanto vale hoje um pagamento de R$ 1.100 daqui a 1 ano, com taxa de 10% ao ano?',1000,'reais','1.100 ÷ 1,10 = 1.000.'),
lM('Com taxa positiva, quanto mais longe está um recebimento, o valor presente dele:',['é menor.','é maior.','não muda.','fica negativo.'],'O valor é dividido por (1 + i) mais vezes, então diminui, mas nunca fica negativo.'),
lV('A taxa de juros é o juro dividido pelo capital no período.',1,'Juro de 20 sobre capital de 400 dá 5% naquele período.'),
lM('João paga duas parcelas de R$ 500, uma hoje e outra em um ano. Com taxa positiva, o valor à vista equivalente é:',['menor que R$ 1.000.','igual a R$ 1.000.','maior que R$ 1.000.','igual a R$ 500.'],'A parcela de hoje vale 500. A do ano que vem vale menos de 500 hoje.'),
lV('Descontar um valor é levá-lo do presente para o futuro.',0,'Levar ao futuro é capitalizar. Descontar é trazer o valor futuro para hoje.')]);

aulaL('fi1.1','fi','Nivelamento I: base para finanças',[
['Por que este nivelamento','Finanças usa três ferramentas: matemática financeira, para comparar valores no tempo, contabilidade, para ler a empresa, e avaliação de projetos, para decidir se vale investir.'],
['Taxa nominal e efetiva','A taxa nominal é a anunciada, como 12% ao ano com capitalização mensal. Ela não é a que rende de fato. Divida pelo número de períodos, 1% ao mês, e componha: a efetiva fica em cerca de 12,68% ao ano.'],
['Taxa real','Desconta a inflação. A conta certa é (1 + nominal) ÷ (1 + inflação) − 1. Subtrair as taxas dá só uma aproximação, que piora com inflação alta.'],
['Séries de pagamentos','Várias parcelas são tratadas uma a uma: cada parcela é trazida para hoje, e só então se soma. Parcelas iguais e sem fim formam uma perpetuidade: valor hoje = parcela ÷ taxa.'],
['Ligação com a prova','Preço de título, valor de ação e análise de projeto usam a mesma ideia: somar fluxos futuros trazidos a valor presente. Dominar isso rende pontos em vários assuntos.']],
'Aplicação rende 10% e a inflação é 4%. Taxa real: 1,10 ÷ 1,04 − 1, cerca de 5,77%. A subtração daria 6%.',
'“12% ao ano capitalizados mensalmente” não rendem 12% no ano. A expressão avisa que a taxa é nominal.',[
lN('Taxa nominal de 24% ao ano com capitalização mensal. Qual é a taxa efetiva por mês?',2,'%','Divide-se a nominal pelo número de capitalizações: 24 ÷ 12 = 2% ao mês.'),
lM('Um investimento rendeu 12% e a inflação foi de 12%. O ganho real foi de:',['zero.','24%.','12%.','1%.'],'1,12 ÷ 1,12 − 1 = 0. O dinheiro cresceu, mas compra a mesma coisa.'),
lN('Uma perpetuidade paga R$ 50 por ano. Com taxa de 10% ao ano, quanto vale hoje?',500,'reais','50 ÷ 0,10 = 500.'),
lV('Com capitalização mensal, a taxa efetiva anual é maior que a nominal anual.',1,'O juro de cada mês também rende nos meses seguintes.'),
lM('Qual conta dá a taxa real exata?',['(1 + nominal) ÷ (1 + inflação) − 1','nominal − inflação','nominal ÷ inflação','(1 + nominal) × (1 + inflação)'],'A divisão retira a inflação do fator de rendimento. A subtração é só aproximação.')]);

aulaL('fi1.2','fi','Nivelamento II: fluxo de caixa e valor presente',[
['Valor presente de um fluxo','Cada entrada futura é dividida por (1 + i) elevado ao número de períodos. A soma é o valor presente, ou VP. É o preço justo de quem exige aquela taxa.'],
['Taxa e preço andam ao contrário','Se a taxa exigida sobe, o valor presente cai. É por isso que um título prefixado perde valor quando os juros do mercado sobem.'],
['Valor presente líquido','O VPL é o valor presente das entradas menos o investimento. VPL positivo cria valor. VPL negativo destrói. VPL zero paga exatamente a taxa exigida.'],
['Taxa exigida','É o custo de oportunidade: quanto você ganharia em uma alternativa de mesmo risco. Fluxo mais arriscado pede taxa maior.'],
['Cuidado com os sinais','Saída tem sinal negativo, entrada tem sinal positivo. O investimento de hoje está na data zero e não é descontado.']],
'Investir 100 hoje para receber 121 em 2 anos, exigindo 10% ao ano: VP = 121 ÷ 1,21 = 100. O VPL é zero, e o projeto paga exatamente os 10%.',
'VPL zero não é prejuízo. O projeto devolve o capital e mais a taxa exigida.',[
lN('Projeto: investe 1.000 e recebe 1.320 em 1 ano. Com taxa de 10%, qual é o VPL?',200,'','1.320 ÷ 1,1 = 1.200. Menos 1.000, sobra 200.'),
lM('A taxa exigida por um investidor subiu. O valor presente dos mesmos fluxos positivos:',['diminui.','aumenta.','não muda.','dobra.'],'O divisor fica maior, então cada fluxo vale menos hoje.'),
lV('Um projeto com VPL igual a zero não remunera o capital investido.',0,'Ele remunera exatamente pela taxa usada no desconto.'),
lM('O investimento feito hoje entra no cálculo do VPL:',['pelo valor cheio, com sinal negativo.','dividido por (1 + i).','multiplicado por (1 + i).','só no fim do projeto.'],'Está na data zero. Não há tempo para descontar.'),
lN('Recebe-se 110 em 1 ano e 121 em 2 anos. Com 10% ao ano, qual é o valor presente total?',200,'','110 ÷ 1,1 = 100 e 121 ÷ 1,21 = 100. A soma é 200.')]);

aulaL('fi1.3,fi1.4','fi','Nivelamento III e IV: ler a empresa e avaliar projetos',[
['A empresa em dois relatórios','O balanço mostra onde o dinheiro está aplicado, no ativo, e de onde veio, no passivo e no patrimônio líquido. A DRE mostra se a operação deu lucro. Finanças lê os dois para avaliar risco e retorno.'],
['Lucro não é caixa','Depreciação reduz o lucro, mas não tira dinheiro. Venda a prazo aumenta o lucro, mas não traz dinheiro na hora. Em projeto, o que conta é o fluxo de caixa.'],
['Taxa interna de retorno','A TIR é a taxa que faz o VPL ser zero. Em um projeto comum, com uma saída no início e entradas depois, aceita-se se a TIR for maior que a taxa exigida.'],
['Payback','É o tempo para recuperar o investimento. É simples, mas o payback comum ignora o valor do dinheiro no tempo e tudo o que vem depois da recuperação.'],
['Quando os critérios discordam','Em projetos que se excluem, a TIR pode apontar um e o VPL outro. Fique com o de maior VPL, que mede quanto valor é criado em dinheiro.'],
['Custo do dinheiro','A empresa usa capital próprio, dos sócios, e de terceiros, das dívidas. O custo médio ponderado dos dois serve como taxa exigida em projetos de risco parecido com o da empresa.']],
'Projeto A: investe 100, TIR de 30% e VPL de 15. Projeto B: investe 1.000, TIR de 20% e VPL de 90. Se só dá para fazer um, B cria mais valor.',
'TIR maior não significa projeto melhor. Entre projetos que se excluem, decide o VPL.',[
lM('A taxa interna de retorno é a taxa que:',['torna o VPL igual a zero.','torna o lucro igual a zero.','iguala receita e despesa.','mede o tempo de recuperação.'],'É a definição de TIR. O tempo de recuperação é o payback.'),
lM('Projeto comum com TIR de 15% e taxa exigida de 12%. A decisão pela TIR é:',['aceitar.','rejeitar.','aceitar só se o payback for de 1 ano.','impossível de tomar.'],'O projeto rende mais do que se exige, e o VPL a 12% é positivo.'),
lV('A depreciação reduz o lucro contábil, mas não é uma saída de dinheiro.',1,'O dinheiro saiu na compra do bem. A depreciação só distribui esse gasto no tempo.'),
lV('O payback simples considera o que o projeto rende depois de recuperar o investimento.',0,'Ele para de contar na recuperação. Por isso pode rejeitar um projeto excelente de longo prazo.'),
lM('Dois projetos se excluem. Um tem maior TIR e o outro, maior VPL. A teoria recomenda escolher o de:',['maior VPL.','maior TIR.','menor investimento.','menor prazo.'],'O VPL mede o valor criado em dinheiro. A TIR é uma porcentagem e ignora o tamanho do projeto.')]);

aulaL('fi1.7','fi','Títulos públicos I: prefixados e Selic',[
['O que são','O governo federal toma dinheiro emprestado vendendo títulos. Quem compra é credor do Tesouro Nacional. São considerados os papéis de menor risco de crédito do país, mas o preço deles pode oscilar.'],
['LTN, o Tesouro Prefixado','Paga R$ 1.000 no vencimento e nada antes. Você compra com desconto. O preço é 1.000 ÷ (1 + taxa) elevado aos dias úteis divididos por 252.'],
['NTN-F, prefixado com juros semestrais','Também devolve R$ 1.000 no fim, mas paga cupom de 10% ao ano, dividido em dois pagamentos por ano. O cupom semestral equivale a cerca de 4,88%.'],
['LFT, o Tesouro Selic','É pós-fixada: acompanha a taxa Selic diária. Como se ajusta todo dia, o preço quase não oscila quando os juros mudam. É a preferida para reserva.'],
['Preço e taxa','Nos prefixados, se a taxa de mercado sobe, o preço cai. Quem leva até o vencimento recebe a taxa combinada. Quem vende antes recebe o preço do dia, para mais ou para menos.']],
'LTN que vence em exatamente 1 ano, 252 dias úteis, com taxa de 10%: preço = 1.000 ÷ 1,10 = R$ 909,09.',
'Baixo risco de crédito não é ausência de risco de mercado. Vender uma LTN antes do vencimento pode dar prejuízo.',[
lM('Qual título acompanha a taxa Selic diária?',['LFT','LTN','NTN-F','NTN-B'],'A LFT é o Tesouro Selic. LTN e NTN-F são prefixadas, e a NTN-B segue a inflação.'),
lM('Os juros de mercado subiram. O preço de uma LTN já emitida:',['cai.','sobe.','fica igual a R$ 1.000.','não muda até o vencimento.'],'O valor final é fixo. Com taxa maior, ele vale menos hoje.'),
lN('LTN com vencimento em 252 dias úteis e taxa de 25% ao ano. Qual é o preço?',800,'reais','1.000 ÷ 1,25 = 800.'),
lV('A LTN paga cupom de juros a cada seis meses.',0,'A LTN paga tudo no vencimento. Quem paga cupom semestral é a NTN-F.'),
lV('Quem leva um título prefixado até o vencimento recebe a taxa contratada na compra.',1,'A oscilação de preço no caminho só afeta quem vende antes. O cupom, quando existe, depende da taxa de reaplicação.')]);

aulaL('fi1.8','fi','Títulos públicos II: inflação, cupom e preço',[
['NTN-B, o Tesouro IPCA+','Paga a variação do IPCA mais uma taxa real. A versão com juros semestrais tem cupom de 6% ao ano sobre o valor corrigido. A NTN-B Principal paga tudo no vencimento.'],
['Valor nominal atualizado','O VNA é o valor de base corrigido pelo índice. Na NTN-B, cresce com o IPCA. Na LFT, cresce com a Selic. O preço é o VNA multiplicado por uma cotação.'],
['Ágio, deságio e par','Se a taxa de mercado é maior que o cupom, o título vale menos que o valor de face: deságio. Se é menor, vale mais: ágio. Se é igual, sai ao par.'],
['Prazo e oscilação','Quanto mais longo o título e menor o cupom, mais o preço reage à taxa. Por isso um título longo sem cupom é o que mais oscila.'],
['Mercado primário e secundário','No primário, o Tesouro vende em leilão, e o dinheiro vai para o governo. No secundário, os investidores negociam entre si. Os títulos públicos ficam registrados no Selic, o sistema do Banco Central.']],
'Título com cupom de 10% e mercado exigindo 12%: ninguém paga o valor cheio. O preço cai abaixo da face, até render 12%.',
'Selic é nome de duas coisas: a taxa de juros e o sistema que registra os títulos públicos.',[
lM('Mercado exige 8% de um título com cupom de 10%. Ele é negociado:',['com ágio.','com deságio.','ao par.','pelo VNA zero.'],'O cupom é melhor que o mercado, então o investidor aceita pagar mais que o valor de face.'),
lM('Qual título protege o poder de compra e ainda paga juro real?',['NTN-B','LTN','NTN-F','LFT'],'A NTN-B paga IPCA mais uma taxa. A LTN e a NTN-F têm taxa fixa, e a LFT segue a Selic.'),
lM('Qual destes tem o preço mais sensível a uma mudança de juros?',['Título prefixado longo, sem cupom.','Título prefixado curto, sem cupom.','LFT longa.','Título longo com cupom alto.'],'Prazo longo e nenhum pagamento no caminho deixam tudo no futuro, que é o que mais sente a taxa.'),
lV('Na compra de um título no mercado secundário, o dinheiro vai para o Tesouro Nacional.',0,'Vai para o investidor que vendeu. O Tesouro recebe na emissão, no mercado primário.'),
lV('O VNA da NTN-B é corrigido pelo IPCA.',1,'A correção pelo IPCA é o que garante a proteção contra a inflação.')]);

aulaL('fi1.9','fi','Títulos privados',[
['Quem emite','Bancos e empresas captam dinheiro com títulos. O investidor assume o risco do emissor. Por isso esses papéis costumam pagar mais que os títulos públicos.'],
['Emitidos por bancos','CDB: depósito a prazo com certificado. LCI: lastro em crédito imobiliário. LCA: lastro em crédito do agronegócio. Letra financeira: captação de prazo mais longo, sem resgate antecipado comum.'],
['Emitidos por empresas','Debênture: dívida de médio e longo prazo de uma sociedade anônima. Nota comercial: dívida de emissão mais simples, aberta também a limitadas e cooperativas. O credor não vira sócio.'],
['Emitidos por securitizadoras','CRI e CRA representam créditos imobiliários e do agronegócio reunidos em um pacote. Quem paga são os devedores desses créditos.'],
['A garantia do FGC','O Fundo Garantidor de Créditos cobre até R$ 250 mil por CPF e por conglomerado em CDB, poupança, LCI e LCA. Não cobre debênture, CRI, CRA, letra financeira nem fundo de investimento.'],
['Formas de remuneração','Prefixada, pós-fixada, como um percentual do CDI, ou híbrida, como IPCA mais uma taxa. Compare sempre depois do imposto.']],
'Debênture de uma empresa que quebra: o investidor entra na fila de credores. CDB de R$ 100 mil de um banco que quebra: o FGC paga, dentro do limite.',
'LCI e CRI têm lastro imobiliário, mas só a LCI, emitida por banco, tem garantia do FGC.',[
lM('Qual destes investimentos tem cobertura do FGC?',['LCA','CRA','Debênture','Fundo de investimento'],'A LCA é emitida por instituição financeira e está na lista do FGC. As outras não estão.'),
lM('Quem compra uma debênture simples é:',['credor da empresa.','sócio da empresa.','credor do governo.','avalista da empresa.'],'Debênture é dívida. Sócio é quem compra ação.'),
lM('CRI e CRA são emitidos por:',['companhias securitizadoras.','bancos comerciais.','Tesouro Nacional.','cooperativas de crédito.'],'A securitizadora compra os créditos e emite papéis com lastro neles.'),
lN('Ana tem R$ 300 mil em CDB de um único banco, que foi liquidado. Quanto o FGC cobre, em milhares de reais?',250,'mil','O limite é de R$ 250 mil por CPF e por conglomerado. O resto vira crédito contra a massa.'),
lV('Um CDB que paga 110% do CDI é prefixado.',0,'Segue o CDI, que varia. É pós-fixado.')]);

aulaL('fi1.12','fi','Como os bancos captam dinheiro',[
['Captar é tomar emprestado','Para o banco, o dinheiro do cliente é passivo: ele deve devolver. O lucro básico vem do spread, a diferença entre o que cobra no crédito e o que paga na captação.'],
['Depósito à vista','É a conta-corrente. Não paga juro ao cliente e pode sair a qualquer hora. É barato, mas parte fica recolhida no Banco Central, como compulsório.'],
['Depósitos com remuneração','Poupança, com regra de rendimento definida em lei, e depósito a prazo, com CDB ou RDB. O CDB pode ser negociado com outro investidor. O RDB, não.'],
['Entre bancos','O CDI, certificado de depósito interfinanceiro, é o empréstimo de um banco a outro, em geral por um dia. A média dessas operações gera a taxa DI, que fica perto da Selic.'],
['Operação compromissada','O banco vende um título e se compromete a recomprar em data e preço combinados. Na prática, é um empréstimo com garantia do título.'],
['Descasamento de prazos','O banco capta por prazo curto e empresta por prazo longo. Ganha com isso, mas corre risco de liquidez, se muitos sacarem, e de taxa de juros, se o custo da captação subir.']],
'O banco paga 10% ao ano no CDB e cobra 25% no crédito. O spread é de 15 pontos percentuais, que ainda precisa cobrir calote, impostos e custos.',
'Spread não é lucro. Dele saem inadimplência, tributos, despesas e compulsório.',[
lM('No balanço do banco, o depósito do cliente aparece como:',['passivo.','ativo.','receita.','patrimônio líquido.'],'O banco deve devolver o dinheiro. Para o cliente é que o depósito é ativo.'),
lM('Qual é a diferença entre CDB e RDB?',['O CDB pode ser transferido a outra pessoa, e o RDB não.','O RDB é emitido pelo governo.','O CDB não tem prazo.','O RDB não rende juros.'],'Os dois são depósitos a prazo. O RDB é intransferível.'),
lM('Vender um título com compromisso de recomprar equivale, na prática, a:',['tomar dinheiro emprestado com garantia.','emitir uma ação.','fazer um seguro.','doar o título.'],'O banco recebe dinheiro agora e devolve com juros na recompra. O título garante a operação.'),
lN('Um banco capta a 11% e empresta a 29% ao ano. De quantos pontos percentuais é o spread?',18,'','29 − 11 = 18 pontos percentuais.'),
lV('Captar por 30 dias para emprestar por 5 anos cria risco de liquidez.',1,'O dinheiro precisa ser renovado muitas vezes antes de o empréstimo voltar.')]);

aulaL('fi1.13','fi','Ações',[
['O que é uma ação','É a menor parte do capital de uma sociedade anônima. Quem compra é sócio, não credor. Não há prazo nem rendimento prometido, e o risco do acionista se limita ao preço de emissão das ações que tem.'],
['Ordinárias e preferenciais','A ordinária, ON, dá direito a voto. A preferencial, PN, costuma ter prioridade em dividendos ou no reembolso do capital, com voto limitado ou sem voto.'],
['O que o acionista recebe','Dividendo: parte do lucro. Juros sobre capital próprio: outra forma de remunerar o sócio, dedutível para a empresa dentro de limites. Bonificação: ações novas, vindas de reservas. Direito de subscrição: preferência em novas emissões.'],
['Desdobramento e grupamento','No desdobramento, ou split, cada ação vira várias, e o preço cai na mesma proporção. No grupamento, ou inplit, é o contrário. O valor total do investidor não muda.'],
['Primário e secundário','No mercado primário, a empresa vende ações novas e recebe o dinheiro. No secundário, a bolsa, investidores trocam ações entre si. A primeira oferta pública se chama IPO.']],
'Você tem 100 ações de R$ 50, total de R$ 5.000. Com desdobramento de 1 para 5, passa a ter 500 ações de R$ 10. O total continua R$ 5.000.',
'Desdobramento não deixa ninguém mais rico. Muda a quantidade e o preço, não o valor total.',[
lM('Ação ordinária dá ao titular, como regra:',['direito a voto na assembleia.','rendimento fixo por ano.','prazo certo de resgate.','garantia do FGC.'],'O voto é a marca da ordinária. Ação não tem rendimento prometido, prazo nem FGC.'),
lN('Um investidor tem 200 ações de R$ 30. Após desdobramento de 1 para 3, qual é o preço teórico de cada ação?',10,'reais','30 ÷ 3 = 10. Ele passa a ter 600 ações, com o mesmo total de R$ 6.000.'),
lM('A empresa recebe dinheiro novo quando:',['vende ações novas no mercado primário.','investidores negociam na bolsa.','o preço da ação sobe.','faz um grupamento.'],'No secundário, o dinheiro passa de um investidor a outro.'),
lV('O acionista é credor da companhia e recebe antes dos bancos na falência.',0,'O acionista é sócio e recebe por último, se sobrar algo.'),
lM('O direito de comprar ações de nova emissão antes de terceiros chama-se:',['direito de subscrição.','bonificação.','dividendo.','grupamento.'],'Ele evita que o sócio seja diluído sem ter chance de acompanhar o aumento de capital.')]);

/* ---------- contabilidade ---------- */
aulaL('co2.5','co','Patrimônio e componentes patrimoniais',[
['Os três componentes','Bens e direitos formam o ativo. Obrigações formam o passivo. A diferença é o patrimônio líquido, a parte dos sócios.'],
['Bens','Podem ser tangíveis, como prédio e estoque, ou intangíveis, como marca, patente e software. Dinheiro em caixa também é bem.'],
['Definições do CPC 00','Ativo é recurso econômico presente, controlado pela entidade, fruto de evento passado. Passivo é obrigação presente de transferir recurso econômico, também fruto de evento passado. Controlar importa mais do que ser dono no papel.'],
['Situações líquidas','Positiva: ativo maior que passivo. Nula: iguais. Negativa: passivo maior que ativo, também chamada de passivo a descoberto.'],
['Fatos contábeis','Permutativo: troca elementos e não muda o patrimônio líquido, como comprar à vista. Modificativo: muda, como pagar salário do mês. Misto: faz os dois, como pagar dívida com juros.']],
'Ativo de 400 e passivo de 500: situação líquida de −100. Mesmo vendendo tudo pelo valor contábil, faltaria dinheiro para pagar as dívidas.',
'Ativo não exige propriedade. Um bem arrendado, controlado pela empresa, pode estar no ativo dela.',[
lN('Ativo de 900 e patrimônio líquido de 250. Qual é o passivo?',650,'','Passivo = ativo − patrimônio líquido = 900 − 250 = 650.'),
lM('Comprar um veículo à vista é um fato:',['permutativo.','modificativo aumentativo.','modificativo diminutivo.','misto.'],'Sai caixa e entra veículo, no mesmo valor. O patrimônio líquido não muda.'),
lM('Pagar uma dívida de 100 com 5 de juros é um fato:',['misto diminutivo.','permutativo.','modificativo aumentativo.','sem efeito no patrimônio.'],'A quitação dos 100 é troca. Os 5 de juros são despesa e reduzem o patrimônio líquido.'),
lV('Passivo a descoberto ocorre quando o passivo supera o ativo.',1,'O patrimônio líquido fica negativo.'),
lV('Pelo CPC 00, só pode ser ativo o bem que a empresa possui com escritura ou nota em seu nome.',0,'O critério é o controle do recurso econômico, não a propriedade formal.')]);

aulaL('co2.54','co','Demonstrações contábeis',[
['O conjunto completo','Pelo CPC 26: balanço patrimonial, demonstração do resultado, resultado abrangente, mutações do patrimônio líquido, fluxos de caixa e notas explicativas. A demonstração do valor adicionado entra quando a lei ou o regulador exige.'],
['O que cada uma responde','Balanço: o que tenho e devo hoje? DRE: tive lucro? Fluxos de caixa: de onde veio e para onde foi o dinheiro? Mutações: por que o patrimônio líquido mudou? Valor adicionado: como a riqueza foi dividida?'],
['Notas explicativas','Fazem parte do conjunto. Trazem políticas contábeis, detalhes de saldos e riscos. Não servem para consertar um tratamento contábil errado.'],
['Regras de apresentação','Continuidade: supõe que a empresa seguirá funcionando. Comparação: mostra também o período anterior. Compensação: em regra, não se junta ativo com passivo nem receita com despesa.'],
['Lei e CPC','A Lei 6.404 obriga a DVA para companhias abertas. A demonstração dos fluxos de caixa é dispensada para companhia fechada com patrimônio líquido menor que R$ 2 milhões.']],
'O lucro foi alto, mas a empresa atrasou salários. A resposta não está na DRE, e sim nos fluxos de caixa.',
'Nota explicativa não corrige erro de reconhecimento. Se o registro está errado, a demonstração está errada.',[
lM('Qual demonstração explica a variação do caixa no período?',['Demonstração dos fluxos de caixa.','Demonstração do resultado.','Balanço patrimonial.','Demonstração do valor adicionado.'],'Ela separa o caixa em atividades operacionais, de investimento e de financiamento.'),
lM('Pela Lei 6.404, a demonstração do valor adicionado é obrigatória para:',['companhias abertas.','todas as empresas.','só microempresas.','só bancos públicos.'],'A lei exige a DVA das companhias abertas.'),
lV('Uma boa nota explicativa corrige uma política contábil inadequada.',0,'O CPC 26 diz que divulgar em nota não conserta o tratamento errado.'),
lV('Em regra, não se compensam ativos com passivos.',1,'Só se compensa quando um pronunciamento exige ou permite.'),
lM('O balanço patrimonial apresenta a situação da empresa:',['em uma data.','ao longo de um ano.','só no futuro.','em média mensal.'],'É a foto de um dia. Resultado e fluxos de caixa cobrem um período.')]);

aulaL('co2.57','co','Balanço patrimonial',[
['Os dois lados','Ativo: aplicações, onde o dinheiro está. Passivo e patrimônio líquido: origens, de onde veio. Os totais são sempre iguais.'],
['Ativo circulante','Caixa, o que será realizado em até 12 meses após a data do balanço, o que é mantido para negociar e o que gira no ciclo operacional. A Lei 6.404 ordena o ativo por liquidez decrescente.'],
['Ativo não circulante','Realizável a longo prazo, investimentos, imobilizado e intangível. Esses quatro grupos estão na lei. O antigo grupo diferido não existe mais.'],
['Passivo','Circulante: vence em até 12 meses. Não circulante: vence depois. Se o ciclo operacional passar de 12 meses, o ciclo serve de critério.'],
['Patrimônio líquido','Capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros, ações em tesouraria, que diminuem, e prejuízos acumulados. Em sociedade anônima, o lucro do ano precisa ser destinado.'],
['Um detalhe da lei','Adiantamento ou empréstimo a sócio, diretor ou empresa ligada, fora do negócio normal, vai para o realizável a longo prazo, mesmo que o prazo seja curto.']],
'Terreno comprado para valorizar vai em investimentos. Terreno onde funciona a fábrica vai no imobilizado. O uso decide, não o tipo de bem.',
'Ação em tesouraria não é ativo. É conta que reduz o patrimônio líquido.',[
lM('Uma marca comprada por uma empresa é classificada em:',['intangível.','imobilizado.','estoques.','realizável a longo prazo.'],'Marca não tem forma física e é usada no negócio. É ativo intangível.'),
lM('Pela Lei 6.404, empréstimo a diretor, fora do negócio usual e com vencimento em 3 meses, vai para:',['ativo não circulante, realizável a longo prazo.','ativo circulante.','passivo circulante.','patrimônio líquido.'],'A lei manda para o longo prazo os créditos com partes ligadas que não sejam negócio usual, qualquer que seja o prazo.'),
lV('Ações em tesouraria aparecem reduzindo o patrimônio líquido.',1,'A empresa recomprou as próprias ações, e isso diminui o capital dos sócios.'),
lM('Os grupos do ativo não circulante são:',['realizável a longo prazo, investimentos, imobilizado e intangível.','investimentos, imobilizado, diferido e estoques.','caixa, clientes, estoques e imobilizado.','imobilizado, intangível e capital social.'],'O diferido foi extinto, e caixa, clientes e estoques costumam ser circulantes.'),
lN('Ativo circulante de 300, não circulante de 700 e passivo total de 640. Qual é o patrimônio líquido?',360,'','300 + 700 − 640 = 360.')]);

aulaL('co2.34','co','Regimes contábeis e apuração do resultado',[
['Competência','Receita e despesa entram no período em que ocorrem, com ou sem pagamento. É a regra das demonstrações, com exceção da demonstração dos fluxos de caixa.'],
['Caixa','Registra só quando o dinheiro entra ou sai. É útil para controlar o dia a dia, mas não mostra o desempenho verdadeiro.'],
['Antecipações','Pagou antes de usar: despesa antecipada, no ativo. Recebeu antes de entregar: receita antecipada, uma obrigação no passivo. Com o tempo, cada parte vira despesa ou receita.'],
['Usou e não pagou','Salário de dezembro pago em janeiro é despesa de dezembro e passivo no balanço de 31/12.'],
['Apurar o resultado','No fim do período, zeram-se receitas e despesas contra a conta de resultado. Saldo credor é lucro, devedor é prejuízo. Depois, o valor vai para o patrimônio líquido.']],
'Seguro de R$ 1.200 pago em 1º de outubro, por 12 meses. Em 31/12, a despesa é de R$ 300, e R$ 900 ficam no ativo.',
'Receber adiantado não é ter lucro. Enquanto não entregar, a empresa deve.',[
lN('Aluguel anual de R$ 2.400 pago em 1º de setembro. Qual é a despesa até 31/12, pela competência?',800,'reais','São 200 por mês, por 4 meses: setembro a dezembro.'),
lM('Uma escola recebeu em dezembro a mensalidade de janeiro. Em 31/12, o valor é:',['passivo.','receita.','despesa.','patrimônio líquido.'],'O serviço ainda não foi prestado. A escola deve as aulas.'),
lN('Em março: vendas de 500, das quais 300 recebidas, e despesas de 200, das quais 50 pagas. Qual é o lucro pela competência?',300,'','500 − 200 = 300. Pelo caixa seriam 300 − 50 = 250.'),
lV('A demonstração dos fluxos de caixa segue o regime de competência.',0,'É a exceção: ela mostra entradas e saídas de dinheiro.'),
lV('Conta de luz de dezembro, paga em janeiro, é despesa de dezembro.',1,'O consumo ocorreu em dezembro. O pagamento só baixa a dívida.')]);

aulaL('y:co1','co','Cosif I: o que é e quem usa',[
['O que é','Cosif é o Padrão Contábil das Instituições Reguladas pelo Banco Central. Reúne os critérios contábeis, o elenco de contas e os modelos de documentos que as instituições autorizadas devem seguir.'],
['Para que serve','Uniformizar os registros, permitir comparar instituições e dar ao Banco Central informação para acompanhar cada uma. É uma ferramenta de supervisão.'],
['Quem dita as regras','O Conselho Monetário Nacional e o Banco Central, cada um na sua competência. Os pronunciamentos do CPC valem para as instituições na medida em que são recepcionados por esses reguladores.'],
['Quem segue','Bancos, cooperativas de crédito, financeiras, corretoras, distribuidoras, administradoras de consórcio, instituições de pagamento e outras autorizadas pelo Banco Central.'],
['Cosif e contabilidade comum','A base é a mesma: partidas dobradas, competência, ativo igual a passivo mais patrimônio líquido. Muda o elenco de contas, os documentos enviados e algumas regras próprias do sistema financeiro.']],
'Dois bancos concedem o mesmo empréstimo. Com o Cosif, os dois usam a mesma rubrica, e o Banco Central consegue somar e comparar.',
'O CPC não vale automaticamente para bancos. Depende de recepção pelo CMN ou pelo Banco Central.',[
lM('A principal finalidade do Cosif é:',['padronizar os registros das instituições reguladas pelo Banco Central.','calcular o imposto de renda dos bancos.','fixar a taxa de juros dos empréstimos.','substituir a auditoria independente.'],'A padronização permite comparar e supervisionar.'),
lM('Um pronunciamento do CPC passa a valer para bancos quando:',['é recepcionado pelo CMN ou pelo Banco Central.','é publicado pelo próprio CPC.','a Receita Federal autoriza.','os bancos votam a adoção.'],'O regulador decide o que adota e como.'),
lV('Cooperativas de crédito estão dispensadas do Cosif por não serem bancos.',0,'Elas são autorizadas pelo Banco Central e seguem o padrão.'),
lV('O Cosif abrange critérios contábeis, elenco de contas e documentos.',1,'Não é só uma lista de contas.')]);

aulaL('y:co2','co','Cosif II: como o elenco de contas se organiza',[
['Contas em níveis','Cada conta tem um código. O primeiro número indica o grupo, e os seguintes vão detalhando: do geral para o específico. Quem conhece o grupo já sabe a natureza da conta.'],
['Grupos patrimoniais','Ativo realizável: disponibilidades, aplicações, títulos e crédito. Ativo permanente: investimentos, imobilizado e intangível. Passivo: depósitos e outras obrigações. Patrimônio líquido: capital, reservas e lucros.'],
['Grupos de resultado','O resultado credor reúne as receitas. O resultado devedor reúne as despesas. No encerramento, a diferença vai para o patrimônio líquido.'],
['Contas de compensação','Controlam atos que ainda não mudam o patrimônio, mas podem mudar, como garantias prestadas e títulos em custódia. Há um lado ativo e um passivo, sempre de mesmo valor.'],
['O que é próprio de banco','No comércio, o ativo principal é estoque. No banco, é operação de crédito e título. O passivo principal são os depósitos do público.']],
'O banco dá uma fiança a um cliente. Ainda não deve nada, então não há passivo comum. O valor fica controlado em conta de compensação.',
'Conta de compensação não entra no total do ativo nem do passivo patrimonial. É controle.',[
lM('Depósitos à vista de clientes, no elenco de contas de um banco, ficam no grupo do:',['passivo.','ativo realizável.','resultado credor.','ativo permanente.'],'São obrigações com o cliente.'),
lM('As contas de compensação servem para:',['controlar atos que podem afetar o patrimônio no futuro.','registrar o lucro do semestre.','somar dívidas com créditos do mesmo cliente.','guardar o capital social.'],'Garantias e custódia são exemplos. Não alteram o patrimônio de hoje.'),
lM('Juros recebidos de empréstimos são registrados no grupo de:',['resultado credor.','resultado devedor.','patrimônio líquido.','compensação.'],'São receitas, e receita tem natureza credora.'),
lV('O primeiro dígito da conta já permite saber o grupo a que ela pertence.',1,'O código vai do geral para o detalhe.')]);

aulaL('y:co3','co','Cosif III: escrituração, critérios e documentos',[
['Regras de escrituração','A instituição registra tudo no período certo, pela competência, com documento que comprove. Não pode usar conta genérica para esconder a natureza da operação.'],
['Classificação pela essência','Vale o que a operação é, não o nome dado a ela. Um empréstimo disfarçado de venda com recompra garantida deve ser tratado como empréstimo.'],
['Balancete e balanço','O balancete é a posição de todas as contas em um mês e serve à supervisão. O balanço traz as demonstrações do semestre e do exercício. No sistema financeiro, o resultado é apurado por semestre, em 30 de junho e 31 de dezembro.'],
['Responsáveis','Administradores e o contador respondem pela escrituração. Falha ou fraude pode gerar processo no Banco Central, além de outras consequências legais.'],
['Auditoria','As demonstrações de instituições reguladas passam por auditor independente, segundo as regras do CMN e do Banco Central. A auditoria não tira a responsabilidade dos administradores.']],
'Em 30 de junho, a loja comum pode seguir sem encerrar o resultado. O banco apura o resultado do semestre.',
'A apuração semestral é regra própria do sistema financeiro. Empresa comum apura, em regra, uma vez por ano.',[
lM('Com que frequência as instituições financeiras apuram resultado para as demonstrações?',['A cada semestre.','Só a cada dois anos.','Só quando o Banco Central pede.','A cada semana.'],'As datas são 30 de junho e 31 de dezembro.'),
lM('Venda de crédito com recompra garantida pelo próprio banco deve ser registrada olhando:',['a essência econômica da operação.','só o nome do contrato.','o valor do imposto.','o cargo de quem assinou.'],'Se o risco continua no banco, a operação funciona como captação de dinheiro.'),
lV('A contratação de auditor independente transfere a ele a responsabilidade pelos números.',0,'Os administradores continuam responsáveis. O auditor responde pela opinião que emite.'),
lV('Escriturar com atraso ou em conta genérica para esconder uma operação contraria o padrão.',1,'O registro precisa ser fiel, no tempo certo e na conta certa.')]);

aulaL('y:co4','co','Cosif IV: instrumentos financeiros',[
['Três categorias','Desde 2025, pela Resolução CMN 4.966, o ativo financeiro é classificado em custo amortizado, valor justo em outros resultados abrangentes ou valor justo no resultado.'],
['O que decide','Dois testes: o modelo de negócios da instituição e se os fluxos são só pagamento de principal e juros. A vontade de um operador isolado não basta.'],
['Custo amortizado','Para ativo mantido para receber os fluxos, com pagamentos só de principal e juros. O juro é reconhecido pela taxa efetiva, e o preço de mercado não mexe no valor.'],
['Valor justo','Se a instituição recebe fluxos e também vende, com fluxos só de principal e juros, a variação vai para outros resultados abrangentes, no patrimônio líquido. No resto dos casos, como na negociação, vai direto ao resultado.'],
['Perda esperada','A provisão olha para a frente: não espera o cliente atrasar. O ativo passa por estágios. No primeiro, risco normal. No segundo, o risco aumentou de forma relevante. No terceiro, há problema de recuperação.']],
'Um título é comprado para ficar até o vencimento, recebendo juros: custo amortizado. O mesmo título, comprado para vender na semana seguinte: valor justo no resultado.',
'O mesmo papel pode ter classificações diferentes em bancos diferentes. O modelo de negócios é que decide.',[
lM('Ativo mantido só para receber principal e juros é medido por:',['custo amortizado.','valor justo no resultado.','custo histórico sem juros.','valor de liquidação.'],'Os dois testes foram atendidos: modelo de receber fluxos e fluxos só de principal e juros.'),
lM('Título mantido para negociação tem a variação de preço lançada:',['no resultado do período.','em reserva de capital.','só na venda.','em conta de compensação.'],'É a categoria valor justo no resultado.'),
lV('Na perda esperada, a provisão só é feita depois do primeiro atraso.',0,'Esse era o raciocínio da perda incorrida. A perda esperada começa já na concessão.'),
lV('No segundo estágio, houve aumento relevante do risco de crédito desde o início.',1,'O ativo ainda não está com problema de recuperação, que é o terceiro estágio.')]);

/* ---------- raciocínio lógico ---------- */
aulaL('rl1.1','rl','Proposições e tabela-verdade I',[
['O que é proposição','Frase declarativa que pode ser verdadeira ou falsa, uma coisa só. “Brasília é a capital do Brasil” é proposição.'],
['O que não é','Pergunta, ordem, exclamação e frase sem verbo não são. Sentença aberta, como “x é maior que 3”, também não, porque depende do valor de x.'],
['Os princípios','Identidade: o que é verdadeiro é verdadeiro. Não contradição: nada é verdadeiro e falso ao mesmo tempo. Terceiro excluído: ou é verdadeiro ou é falso, sem meio-termo.'],
['Simples e composta','A simples tem uma ideia. A composta junta ideias com conectivos: e, ou, se então, se e somente se.'],
['Número de linhas','A tabela-verdade lista todos os casos. São 2ⁿ linhas, em que n é o número de proposições simples diferentes.']],
'“O banco abriu e a fila cresceu” tem 2 proposições simples, então a tabela tem 2² = 4 linhas.',
'Não conte a mesma proposição duas vezes. Em “se chove, então chove ou venta”, há só 2 proposições simples.',[
lM('Qual destas frases é uma proposição?',['O Brasil fica na Europa.','Feche a porta!','Que horas são?','x + 2 = 5'],'É declarativa e pode ser julgada: é falsa. As outras são ordem, pergunta e sentença aberta.'),
lN('Quantas linhas tem a tabela-verdade com 4 proposições simples diferentes?',16,'linhas','2 × 2 × 2 × 2 = 16.'),
lV('Uma frase falsa não pode ser proposição.',0,'Proposição pode ser verdadeira ou falsa. O que importa é poder ser julgada.'),
lM('“Ou é verdadeiro ou é falso, sem outra opção” é o princípio:',['do terceiro excluído.','da identidade.','da não contradição.','da contraposição.'],'A não contradição proíbe ser os dois ao mesmo tempo. O terceiro excluído nega o meio-termo.')]);

aulaL('rl1.2','rl','Proposições e tabela-verdade II',[
['Montar as colunas','Com duas proposições, P recebe V, V, F, F, e Q recebe V, F, V, F. Com três, a primeira muda a cada 4 linhas, a segunda a cada 2 e a terceira a cada 1.'],
['Resolver por partes','Primeiro as negações, depois o que está entre parênteses, depois o conectivo principal. A última coluna é a resposta.'],
['Tautologia','A última coluna é toda verdadeira. Exemplo: “chove ou não chove”.'],
['Contradição e contingência','Contradição: tudo falso, como “chove e não chove”. Contingência: há V e F na coluna final. É o caso mais comum.'],
['Atalho','Para saber se é tautologia, tente deixar a frase falsa. Se for impossível, é tautologia.']],
'“Se P, então P ou Q”. Para ser falsa, P teria de ser V e “P ou Q”, F. Mas com P verdadeira, “P ou Q” é V. É tautologia.',
'Uma única linha falsa já derruba a tautologia. Não é preciso preencher o resto.',[
lM('“P e não P” é um exemplo de:',['contradição.','tautologia.','contingência.','sentença aberta.'],'P e a negação dela nunca são verdadeiras juntas. O resultado é sempre falso.'),
lM('Uma proposição composta com valores V, V, F, V na última coluna é:',['uma contingência.','uma tautologia.','uma contradição.','uma negação.'],'Há verdadeiro e falso na coluna final.'),
lV('“P ou não P” é tautologia.',1,'Um dos dois sempre é verdadeiro.'),
lM('Sendo P verdadeira e Q falsa, qual é verdadeira?',['P ou Q','P e Q','não P','não P ou Q'],'No “ou”, basta uma verdadeira. “Não P” é falsa, e Q também.')]);

aulaL('rl2.1','rl','Conectivos lógicos I: e, ou, ou… ou',[
['Conjunção: e','P ∧ Q só é verdadeira se as duas forem. Uma falsa já derruba. “Mas” e “porém” também funcionam como “e” na lógica.'],
['Disjunção: ou','P ∨ Q é verdadeira se ao menos uma for. Só é falsa quando as duas são falsas. Aceita as duas verdadeiras.'],
['Disjunção exclusiva: ou… ou','É verdadeira quando só uma é verdadeira. Se as duas são iguais, é falsa.'],
['Negação','¬P troca o valor. A negação de “todos” não é “nenhum”: é “algum não”.'],
['Descobrir valores','Se “P e Q” é verdadeira, as duas são V. Se “P ou Q” é falsa, as duas são F. Comece a questão por essas frases, que dão certeza.']],
'“Ana é auditora ou Bia é advogada” é falsa. Logo, Ana não é auditora e Bia não é advogada.',
'“Ou” sozinho inclui o caso em que as duas acontecem. Só “ou… ou” exclui.',[
lM('“P ou Q” é falsa apenas quando:',['as duas são falsas.','as duas são verdadeiras.','P é falsa.','uma é verdadeira.'],'Basta uma verdadeira para o “ou” ser verdadeiro.'),
lM('Sendo P e Q verdadeiras, “ou P, ou Q” é:',['falsa.','verdadeira.','indefinida.','tautologia.'],'A exclusiva não aceita as duas ao mesmo tempo.'),
lV('Se “o juro caiu e o crédito subiu” é verdadeira, então o crédito subiu.',1,'No “e” verdadeiro, as duas partes são verdadeiras.'),
lM('“O banco é grande, mas é seguro” tem, na lógica, a mesma estrutura de:',['P e Q','P ou Q','ou P, ou Q','não P'],'“Mas” afirma as duas partes. O contraste não muda o valor lógico.')]);

aulaL('rl2.2','rl','Conectivos lógicos II: se… então, se e somente se',[
['Condicional','P → Q só é falsa em um caso: P verdadeira e Q falsa. Se P é falsa, a condicional é verdadeira, seja qual for Q.'],
['Suficiente e necessária','Em “se P, então Q”, P é suficiente para Q, e Q é necessária para P. Pense: ter 30 anos é suficiente para ser adulto, e ser adulto é necessário para ter 30 anos.'],
['Formas disfarçadas','“Quando P, Q”, “P implica Q”, “Q, se P” e “todo P é Q” são condicionais. Em “P somente se Q”, Q é a necessária: P → Q.'],
['Bicondicional','P ↔ Q é verdadeira quando as duas têm o mesmo valor: VV ou FF. Cada uma é necessária e suficiente para a outra.'],
['Encadear','Se P → Q é verdadeira e P é verdadeira, então Q é verdadeira. Se P → Q é verdadeira e Q é falsa, então P é falsa.']],
'“Se o capital cai, o Banco Central age” é verdadeira, e o Banco Central não agiu. Logo, o capital não caiu.',
'Saber que Q é verdadeira não prova P. O Banco Central pode ter agido por outro motivo.',[
lM('“Se P, então Q” é falsa quando:',['P é verdadeira e Q é falsa.','P é falsa e Q é verdadeira.','as duas são falsas.','as duas são verdadeiras.'],'É o único caso. Lembre: verdadeiro que leva a falso.'),
lM('“Só aprovo se houver garantia” quer dizer que a garantia é:',['necessária para aprovar.','suficiente para aprovar.','indiferente.','proibida.'],'Sem garantia não há aprovação, mas ela sozinha pode não bastar.'),
lV('Se “se chove, há trânsito” é verdadeira e há trânsito, então chove.',0,'O trânsito pode ter outra causa. Só dá para concluir quando a primeira é V ou a segunda é F.'),
lV('“P se e somente se Q” é verdadeira quando as duas são falsas.',1,'A bicondicional pede valores iguais.'),
lM('É verdade que “se Ana viaja, Beto trabalha”. Beto não trabalhou. Então:',['Ana não viajou.','Ana viajou.','Beto viajou.','nada se conclui.'],'Com o fim falso, o começo também precisa ser falso, senão a condicional seria falsa.')]);
