// Exercícios curtos do modo Jogar. Originais. Tipos: v certo ou errado, l completar, p ligar pares, o ordenar, n digitar o número.
const JOGO=[];
const jV=(u,t,c,x)=>JOGO.push({u,k:'v',t,c,x}), jL=(u,t,o,x)=>JOGO.push({u,k:'l',t,o,x}), jP=(u,t,p)=>JOGO.push({u,k:'p',t,p}), jO=(u,t,o,x)=>JOGO.push({u,k:'o',t,o,x}), jN=(u,t,r,un,x)=>JOGO.push({u,k:'n',t,r,un,x});

/* raciocínio lógico */
jV('rl','A negação de “Todo auditor é contador” é “Nenhum auditor é contador”.',0,'Basta uma exceção: “Algum auditor não é contador”.');
jV('rl','Se P é falsa, a frase “Se P, então Q” é verdadeira.',1,'A condicional só é falsa quando a primeira parte é verdadeira e a segunda é falsa.');
jV('rl','Um preço que sobe 10% e depois cai 10% volta ao valor inicial.',0,'1,10 × 0,90 = 0,99. Ele termina 1% abaixo do início.');
jV('rl','A mediana de 3, 9 e 4 é 9.',0,'Primeiro ordene: 3, 4, 9. O do meio é 4.');
jV('rl','Se A e B são independentes, a chance de os dois ocorrerem é o produto das chances.',1,'P(A e B) = P(A) × P(B), só quando são independentes.');
jV('rl','A frase “P ou Q” só é falsa quando as duas partes são falsas.',1,'Basta uma parte verdadeira para o “ou” ser verdadeiro.');
jV('rl','Todo número divisível por 2 e por 3 é divisível por 6.',1,'2 e 3 não têm fator em comum, então o produto também divide.');
jL('rl','“Se A, então B” equivale a “Se não B, então ___”.',['não A','A','B','não B'],'É a contrapositiva: inverte a ordem e nega as duas partes.');
jL('rl','Uma torneira enche o tanque em 3 h e outra em 6 h. Juntas, elas enchem em ___.',['2 h','4 h 30','9 h','3 h'],'1/3 + 1/6 = 1/2 do tanque por hora.');
jN('rl','Quanto é 20% de 350?',70,'','350 × 0,20 = 70.');
jN('rl','Quantos anagramas tem a palavra ROMA?',24,'','4 letras diferentes: 4 × 3 × 2 × 1 = 24.');
jN('rl','Qual é a média de 4, 8 e 12?',8,'','(4 + 8 + 12) ÷ 3 = 8.');
jN('rl','Qual é o próximo número? 2, 6, 18, …',54,'','Cada termo é o anterior vezes 3.');
jN('rl','Um triângulo retângulo tem catetos 6 e 8. Quanto mede a hipotenusa?',10,'','36 + 64 = 100, e a raiz é 10.');
jN('rl','R$ 1.000 a juros simples de 2% ao mês, por 5 meses. Quanto rende de juros?',100,'reais','1.000 × 0,02 × 5 = 100.');
jN('rl','Em um dado comum, qual é a chance de sair número par, em %?',50,'%','São 3 casos em 6.');
jP('rl','Ligue cada frase à sua negação',[['Todo A é B','Algum A não é B'],['Algum A é B','Nenhum A é B'],['A e B','Não A ou não B'],['Se A, então B','A e não B']]);
jP('rl','Ligue o conectivo à regra',[['e','Verdadeiro só se as duas partes forem'],['ou','Falso só se as duas partes forem falsas'],['se… então','Falso só de verdadeiro para falso'],['se e somente se','Verdadeiro quando as partes têm o mesmo valor']]);
jO('rl','Do menor para o maior',['0,3','1/3','0,35','2/5'],'1/3 é cerca de 0,333 e 2/5 é 0,4.');

/* legislação e ética */
jV('le','Depois de nomeado, o servidor tem 30 dias para tomar posse.',1,'Lei 8.112: posse em até 30 dias da publicação da nomeação.');
jV('le','Depois da posse, o servidor tem 30 dias para entrar em exercício.',0,'São 15 dias, contados da posse.');
jV('le','Hoje, todo ato de improbidade exige dolo.',1,'Desde a Lei 14.230/2021, não há improbidade por culpa.');
jV('le','Pela Lei Anticorrupção, a empresa só responde se houver culpa dos donos.',0,'A responsabilidade da empresa é objetiva: não depende de dolo ou culpa.');
jV('le','Punir a empresa pela Lei Anticorrupção livra os seus dirigentes.',0,'Os dirigentes respondem também, na medida da sua culpabilidade.');
jV('le','A advertência da Lei 8.112 pode ser só verbal.',0,'Ela é aplicada por escrito.');
jV('le','O acordo de leniência livra a empresa de reparar o dano.',0,'O dever de reparar integralmente o dano continua.');
jV('le','A suspensão do servidor não pode passar de 90 dias.',1,'É o limite da Lei 8.112.');
jV('le','Abandono de cargo é a ausência intencional por mais de 30 dias seguidos.',1,'A pena é de demissão.');
jL('le','Inassiduidade habitual é faltar sem justificativa por ___ dias, interpolados, em 12 meses.',['60','30','15','90'],'São 60 dias não seguidos no período de 12 meses.');
jL('le','Na Lei Anticorrupção, a multa vai de 0,1% a ___ do faturamento bruto.',['20%','10%','30%','50%'],'E nunca é inferior à vantagem auferida, quando for possível estimá-la.');
jL('le','O “E” de LIMPE é ___.',['eficiência','economia','equidade','ética'],'Legalidade, impessoalidade, moralidade, publicidade e eficiência.');
jN('le','Qual é o prazo do processo disciplinar comum, em dias, antes da prorrogação?',60,'dias','São 60 dias, prorrogáveis por igual prazo.');
jP('le','Ligue o princípio ao sentido',[['Legalidade','Agir conforme a lei'],['Impessoalidade','Não favorecer nem perseguir'],['Publicidade','Divulgar os atos'],['Eficiência','Bom resultado com bom uso dos recursos']]);
jP('le','Prescrição da punição na Lei 8.112',[['Advertência','180 dias'],['Suspensão','2 anos'],['Demissão','5 anos']]);
jP('le','Ligue o tipo de improbidade ao exemplo',[['Enriquecimento ilícito','Receber vantagem para favorecer alguém'],['Prejuízo ao erário','Causar perda efetiva aos cofres públicos'],['Contra os princípios','Fraudar o caráter concorrencial de um concurso']]);
jO('le','Ordem do processo disciplinar',['Portaria instaura a comissão','Instrução','Defesa','Relatório','Julgamento'],'A instrução, a defesa e o relatório formam o inquérito administrativo.');

/* inglês */
jV('en','“Actually” significa “atualmente”.',0,'Significa “na verdade”. “Atualmente” é “currently”.');
jV('en','“Unless” tem sentido de “a menos que”.',1,'“Unless rates fall” = a menos que os juros caiam.');
jV('en','“Eventually” significa “de vez em quando”.',0,'Significa “por fim, mais cedo ou mais tarde”.');
jV('en','“To hedge” é proteger-se de um risco.',1,'Em finanças, hedge é proteção.');
jV('en','“To resume” significa “resumir”.',0,'Significa “retomar”. Resumir é “to summarize”.');
jV('en','“Withdrawals” podem ser saques de dinheiro.',1,'“To withdraw” é retirar ou sacar.');
jL('en','Banks must hold enough ___ to absorb losses.',['capital','furniture','weather','advice'],'Capital absorve perdas inesperadas.');
jL('en','The loan was not repaid, so the borrower is in ___.',['default','surplus','profit','charge'],'“In default” é inadimplente.');
jL('en','___ the crisis, the bank remained solvent.',['Despite','Although','Because','Unless'],'“Despite” vem antes de substantivo. “Although” pede uma oração.');
jL('en','Interest rates rose; ___, demand fell.',['therefore','although','unless','despite'],'Há relação de consequência: portanto.');
jP('en','Ligue o conector à tradução',[['however','porém'],['therefore','portanto'],['although','embora'],['unless','a menos que']]);
jP('en','Vocabulário do balanço',[['assets','ativos'],['liabilities','passivos'],['equity','patrimônio líquido'],['losses','perdas']]);
jP('en','Verbos da supervisão',[['to assess','avaliar'],['to enforce','fazer cumprir'],['to mitigate','reduzir'],['to disclose','divulgar']]);
jP('en','Falsos amigos',[['actually','na verdade'],['eventually','por fim'],['to pretend','fingir'],['to resume','retomar']]);
jO('en','Monte a frase',['The central bank','raised','interest rates','last week'],'Sujeito, verbo, objeto e tempo.');
jO('en','Monte a frase',['Supervisors','should assess','the bank’s risks','every year'],'“Should” vem antes do verbo principal.');

/* português */
jV('pt','“Fazem dois anos que estudo” está correta.',0,'“Fazer” com sentido de tempo não vai ao plural: “Faz dois anos”.');
jV('pt','“Houve muitos erros” está correta.',1,'“Haver” com sentido de existir fica no singular.');
jV('pt','Uma vírgula pode separar o sujeito do verbo.',0,'Entre sujeito e verbo, na ordem direta, não há vírgula.');
jV('pt','Em “Refiro-me à lei”, a crase está correta.',1,'“Referir-se a” mais o artigo “a” de “a lei”.');
jV('pt','Em “Os bancos que faliram foram vendidos”, a oração do meio é explicativa.',0,'Sem vírgulas, ela é restritiva: só os que faliram.');
jV('pt','“Onde” deve ser usado para lugar.',1,'Para outras relações, use “em que” ou “no qual”.');
jL('pt','Obedeça ___ normas do edital.',['às','as','a','nas'],'“Obedecer a” mais “as normas” dá “às”.');
jL('pt','Não sei ___ ele faltou.',['por que','porque','porquê','por quê'],'Equivale a “por qual motivo”, no meio da frase.');
jL('pt','___ dez anos não vou lá.',['Há','A','À','Ah'],'Tempo passado se indica com “há”.');
jL('pt','Agora ___ dez horas.',['são','é','está','há'],'O verbo “ser” concorda com o número de horas.');
jL('pt','Segue ___ a planilha.',['anexa','anexo','anexos','anexado'],'“Anexo” concorda com o nome: planilha anexa.');
jP('pt','Ligue o conectivo ao sentido',[['portanto','conclusão'],['embora','concessão'],['porque','causa'],['a fim de que','finalidade']]);
jP('pt','Palavras parecidas',[['ratificar','confirmar'],['retificar','corrigir'],['iminente','prestes a acontecer'],['eminente','ilustre']]);
jP('pt','Tipos de texto',[['Narração','Conta fatos no tempo'],['Descrição','Mostra características'],['Argumentação','Defende uma opinião'],['Injunção','Dá instruções']]);
jO('pt','Ordem mais comum de um parágrafo argumentativo',['Ideia central','Argumento','Exemplo','Fechamento'],'A ideia abre o parágrafo, e o fechamento retoma o que foi provado.');

/* contabilidade */
jV('co','Ativo é igual a passivo mais patrimônio líquido.',1,'É a equação fundamental do patrimônio.');
jV('co','O aumento de um ativo é lançado a crédito.',0,'Ativo aumenta a débito e diminui a crédito.');
jV('co','A perda por redução do ágio pode ser revertida depois.',0,'O CPC 01 proíbe reverter perda de ágio.');
jV('co','Uma obrigação possível, mas não provável, deve virar provisão.',0,'Ela só é divulgada em nota, como passivo contingente.');
jV('co','Estoque fica pelo menor valor entre custo e valor realizável líquido.',1,'Assim o ativo não fica acima do que se espera recuperar.');
jV('co','Mudança de estimativa contábil é aplicada de forma retrospectiva.',0,'É prospectiva. Retrospectiva é a correção de erro e, em regra, a mudança de política.');
jV('co','Na Resolução 4.966, o estágio 3 reúne ativos com problema de recuperação de crédito.',1,'Nele, a perda esperada considera a vida toda do ativo.');
jV('co','Pelo CPC 47, a receita é reconhecida quando o cliente obtém o controle.',1,'O controle pode passar em um momento ou ao longo do tempo.');
jV('co','Terrenos, em regra, são depreciados.',0,'Terrenos têm vida útil ilimitada, em regra.');
jL('co','Valor recuperável é o maior entre o valor justo menos despesas de venda e o valor em ___.',['uso','livros','garantia','dólar'],'Valor em uso é o valor presente dos fluxos futuros do ativo.');
jL('co','No CPC 06, o arrendatário reconhece o direito de uso e o ___.',['passivo de arrendamento','capital social','ajuste de avaliação','estoque de bens'],'O ativo e a dívida entram no balanço.');
jL('co','No estágio 1, a perda esperada considera os próximos ___.',['12 meses','30 dias','6 meses','5 anos'],'Nos estágios 2 e 3, considera a vida toda.');
jL('co','A DFC separa os fluxos em operacional, de investimento e de ___.',['financiamento','provisão','resultado','tributação'],'Financiamento trata de capital próprio e de terceiros.');
jN('co','Ativo de 500 e passivo de 320. Qual é o patrimônio líquido?',180,'','500 − 320 = 180.');
jN('co','Máquina de 12.000, residual de 2.000 e vida de 5 anos. Qual é a depreciação anual, em linha reta?',2000,'','(12.000 − 2.000) ÷ 5 = 2.000.');
jN('co','Ativo circulante 300 e passivo circulante 200. Qual é a liquidez corrente?',1.5,'','300 ÷ 200 = 1,5.');
jN('co','Coligada com 30% de participação lucrou 200. Qual é o resultado de equivalência?',60,'','200 × 30% = 60.');
jP('co','Ligue o CPC ao tema',[['CPC 01','Redução ao valor recuperável'],['CPC 06','Arrendamentos'],['CPC 25','Provisões'],['CPC 46','Valor justo']]);
jP('co','Ligue o CPC ao tema',[['CPC 03','Fluxos de caixa'],['CPC 05','Partes relacionadas'],['CPC 23','Políticas, estimativas e erros'],['CPC 24','Evento subsequente']]);
jP('co','Ligue o CPC ao tema',[['CPC 10','Pagamento baseado em ações'],['CPC 33','Benefícios a empregados'],['CPC 41','Resultado por ação'],['CPC 47','Receita de contrato com cliente']]);
jP('co','Ligue o índice à conta',[['Liquidez corrente','Ativo circulante ÷ passivo circulante'],['Liquidez imediata','Disponível ÷ passivo circulante'],['Endividamento geral','Passivo total ÷ ativo total'],['Retorno do patrimônio','Lucro ÷ patrimônio líquido']]);
jO('co','Os cinco passos da receita no CPC 47',['Identificar o contrato','Identificar as obrigações','Determinar o preço','Dividir o preço','Reconhecer a receita'],'O preço é dividido entre as obrigações de desempenho.');

/* supervisão */
jV('su','O capital principal é a parte de melhor qualidade do patrimônio de referência.',1,'É a primeira a absorver perdas, com ações e lucros retidos.');
jV('su','O LCR mede a resistência a 30 dias de estresse.',1,'Compara ativos líquidos com as saídas líquidas de caixa do período.');
jV('su','A razão de alavancagem pondera os ativos pelo risco.',0,'Ela não pondera. Por isso complementa o índice de Basileia.');
jV('su','O Pilar 3 de Basileia trata da divulgação de informações.',1,'É a disciplina de mercado.');
jV('su','O banco deve avisar o cliente de que o comunicou ao Coaf.',0,'A comunicação é sigilosa.');
jV('su','No Open Finance, os dados são compartilhados sem consentimento.',0,'O consentimento do cliente é a base do sistema.');
jV('su','O saldo em conta de pagamento se confunde com o patrimônio da instituição de pagamento.',0,'A Lei 12.865 separa esses recursos do patrimônio da instituição.');
jV('su','O NSFR tem horizonte de um ano.',1,'Ele estimula captação estável para ativos de prazo longo.');
jL('su','O mínimo de capital principal é de ___ do RWA.',['4,5%','6%','8%','2,5%'],'Nível I: 6%. Patrimônio de referência: 8%.');
jL('su','O adicional de conservação de capital é de ___ do RWA.',['2,5%','4,5%','1%','8%'],'Ele é cumprido com capital principal.');
jL('su','LCR = ativos de alta liquidez ÷ ___ em 30 dias.',['saídas líquidas de caixa','depósitos totais','perdas de crédito','ativos ponderados'],'O mínimo é de 100%.');
jN('su','PR de 90 e RWA de 1.000. Qual é o índice de Basileia, em %?',9,'%','90 ÷ 1.000 = 9%.');
jN('su','RWA de 2.000 e mínimo de 8%. Qual é o PR mínimo?',160,'','2.000 × 8% = 160.');
jN('su','Ativos líquidos de 150 e saídas líquidas de 120. Qual é o LCR, em %?',125,'%','150 ÷ 120 = 1,25.');
jP('su','Ligue o risco ao problema',[['Crédito','O devedor não paga'],['Mercado','Preços e taxas mudam'],['Liquidez','Falta dinheiro na hora certa'],['Operacional','Falha de pessoas, processos ou sistemas']]);
jP('su','Os três pilares de Basileia',[['Pilar 1','Requerimentos mínimos'],['Pilar 2','Revisão pelo supervisor'],['Pilar 3','Divulgação ao mercado']]);
jP('su','Ligue o sistema à função',[['STR','Transferência de reservas'],['SPI','Liquidação do Pix'],['DICT','Chaves do Pix'],['Selic','Títulos públicos federais']]);
jP('su','Fases da lavagem',[['Colocação','Pôr o dinheiro no sistema'],['Ocultação','Esconder a origem com várias operações'],['Integração','Devolver à economia com aparência legal']]);
jO('su','Fases da lavagem de dinheiro',['Colocação','Ocultação','Integração'],'Primeiro entra, depois se esconde, por fim parece legal.');
jO('su','Capital, do que absorve perdas primeiro ao último',['Capital principal','Capital complementar','Nível II'],'O principal absorve perdas com o banco em funcionamento.');

/* direito */
jV('di','O CMN fixa a meta de inflação, e o Banco Central a persegue.',1,'A LC 179/2021 separa quem define a meta de quem a executa.');
jV('di','O Banco Central é subordinado ao Ministério da Fazenda.',0,'É autarquia especial, sem vinculação nem subordinação a Ministério.');
jV('di','Cooperativa de crédito pode falir.',0,'Ela não se sujeita à falência. Aplica-se, por exemplo, a liquidação extrajudicial.');
jV('di','O titular de debênture é sócio da companhia.',0,'Ele é credor.');
jV('di','Na Lei 9.784, a falta de defesa vale como confissão.',0,'O desatendimento da intimação não importa reconhecimento da verdade dos fatos.');
jV('di','A Administração tem 5 anos para anular ato favorável ao cidadão de boa-fé.',1,'Lei 9.784: o prazo decadencial não protege quem agiu de má-fé.');
jV('di','Para punir a lavagem, é preciso antes condenar alguém pelo crime anterior.',0,'Bastam indícios suficientes da infração penal antecedente.');
jV('di','No dolo eventual, a pessoa assume o risco de produzir o resultado.',1,'Na culpa consciente, ela confia que o resultado não virá.');
jV('di','Para o banco, o cheque é pagável à vista mesmo com data futura.',1,'Quem deposita antes do combinado pode ter de indenizar o emitente.');
jV('di','O mandato dos dirigentes do Banco Central é de 4 anos.',1,'Os mandatos não começam todos juntos. É permitida uma recondução.');
jL('di','Na cooperativa singular, o voto é por ___.',['pessoa','quota','capital','antiguidade'],'Cada associado tem um voto.');
jL('di','Na recuperação judicial, as execuções ficam suspensas por ___ dias, em regra.',['180','60','90','365'],'O prazo pode ser prorrogado uma vez, em caso excepcional.');
jL('di','Concluída a instrução, a Administração tem até ___ dias para decidir, prorrogáveis.',['30','10','60','90'],'Regra da Lei 9.784, com prorrogação por igual período, se motivada.');
jN('di','Na Lei 9.784, qual é o prazo geral para recorrer, em dias?',10,'dias','São 10 dias da ciência, salvo lei específica.');
jN('di','Pedido de falência por falta de pagamento: a dívida deve superar quantos salários mínimos?',40,'','Credores podem se unir para alcançar o valor.');
jP('di','Ligue o crime à conduta',[['Concussão','Exigir vantagem indevida'],['Corrupção passiva','Solicitar ou receber vantagem'],['Prevaricação','Não agir por interesse pessoal'],['Peculato','Desviar bem que tem pelo cargo']]);
jP('di','Quem faz o quê',[['CMN','Diretrizes gerais do sistema'],['Banco Central','Autoriza e fiscaliza instituições'],['CVM','Valores mobiliários'],['CRSFN','Julga recursos administrativos']]);
jP('di','Ligue o título à ideia',[['Cheque','Ordem de pagamento à vista'],['Nota promissória','Promessa de pagamento'],['Duplicata','Nasce de venda ou serviço'],['CPR','Promessa de entrega de produto rural']]);
jP('di','Reorganização societária',[['Fusão','Sociedades se unem e nasce outra'],['Incorporação','Uma absorve a outra'],['Cisão','O patrimônio é dividido'],['Transformação','Só muda o tipo societário']]);
jP('di','Ligue a lei ao tema',[['Lei 4.595','Sistema Financeiro Nacional'],['Lei 6.404','Sociedades anônimas'],['Lei 11.101','Recuperação e falência'],['Lei 7.492','Crimes contra o sistema financeiro']]);
jP('di','Ligue a lei ao tema',[['Lei 9.613','Lavagem de dinheiro'],['Lei 13.506','Processo sancionador'],['LC 105','Sigilo bancário'],['LC 130','Cooperativas de crédito']]);
jO('di','Caminho do crime',['Cogitação','Preparação','Execução','Consumação'],'Em regra, só se pune a partir da execução.');
jO('di','Quem recebe antes na falência',['Trabalhistas, até 150 salários','Garantia real','Tributários','Quirografários','Subordinados'],'É a ordem entre créditos concursais. Os extraconcursais vêm antes de todos.');

/* finanças */
jV('fi','Quando os juros sobem, o preço do título prefixado cai.',1,'O mesmo valor futuro é descontado por uma taxa maior.');
jV('fi','A diversificação elimina o risco sistemático.',0,'Ela reduz o risco específico. O do mercado permanece.');
jV('fi','O VaR mostra a maior perda possível.',0,'Mostra um limite para certo nível de confiança. A perda pode ser maior.');
jV('fi','Quem compra uma opção perde no máximo o prêmio.',1,'Quem vende é que assume obrigação.');
jV('fi','A duration de um título sem cupom é igual ao seu prazo.',1,'Só há um pagamento, no vencimento.');
jV('fi','A LFT é um título prefixado.',0,'Ela acompanha a taxa Selic.');
jV('fi','Exigir garantia reduz principalmente a chance de calote (PD).',0,'Reduz a perda em caso de calote, a LGD.');
jV('fi','O Expected Shortfall é maior ou igual ao VaR do mesmo nível de confiança.',1,'Ele é a média das perdas que passam do VaR.');
jV('fi','O contrato futuro tem ajuste diário.',1,'Ganhos e perdas são acertados todo dia.');
jL('fi','CAPM: retorno exigido = taxa livre de risco + beta × ___.',['prêmio de risco do mercado','inflação','desvio padrão','taxa de câmbio'],'Prêmio = retorno do mercado menos a taxa livre de risco.');
jL('fi','Quem vende uma opção de venda pode ser obrigado a ___.',['comprar o ativo','vender o ativo','pagar dividendos','emitir ações'],'O comprador da opção tem o direito de vender para ele.');
jL('fi','Taxa real = (1 + nominal) ÷ (1 + ___) − 1.',['inflação','Selic','beta','prazo'],'A divisão desconta a perda do poder de compra.');
jN('fi','CAPM: livre de risco 10%, mercado 16%, beta 0,5. Qual é o retorno exigido, em %?',13,'%','10 + 0,5 × 6 = 13.');
jN('fi','R$ 1.000 a 10% ao ano, juros compostos, 2 anos. Qual é o valor final?',1210,'reais','1.000 × 1,1 × 1,1 = 1.210.');
jN('fi','Opção de compra com exercício 100, prêmio 5 e ativo a 112 no vencimento. Qual é o ganho?',7,'reais','112 − 100 − 5 = 7.');
jN('fi','PD de 4%, LGD de 50% e exposição de 100.000. Qual é a perda esperada?',2000,'reais','0,04 × 0,50 × 100.000 = 2.000.');
jN('fi','Duration modificada 4 e alta de 1 ponto nos juros. De quantos % é a queda aproximada do preço?',4,'%','Variação aproximada = duration modificada × variação da taxa.');
jP('fi','Ligue o título à remuneração',[['LTN','Prefixada, sem cupom'],['NTN-F','Prefixada, com cupom'],['LFT','Taxa Selic'],['NTN-B','IPCA mais juros']]);
jP('fi','Ligue a grega à sensibilidade',[['Delta','Preço do ativo'],['Gama','Mudança do delta'],['Vega','Volatilidade'],['Teta','Passagem do tempo']]);
jP('fi','Medidas de risco de crédito',[['PD','Chance de calote'],['LGD','Parte que se perde no calote'],['EAD','Valor exposto no calote'],['Perda esperada','Produto das três medidas']]);
jP('fi','Ligue o derivativo à ideia',[['Futuro','Padronizado, com ajuste diário'],['Termo','Sob medida, acerto no fim'],['Opção','Direito em troca de prêmio'],['Swap','Troca de fluxos']]);
jO('fi','Securitização: quem absorve perdas primeiro',['Cota subordinada','Cota mezanino','Cota sênior'],'A subordinada protege as outras.');
