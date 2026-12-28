// Provas reais da FGV: só o endereço do caderno oficial e o gabarito definitivo. Os textos das questões não são copiados.
// Só acrescente blocos no fim: o progresso é salvo pelo código de cada um. q: números das questões; pg: página em que começa.
const FGV_='https://conhecimento.fgv.br/sites/default/files/concursos/';
const CAD={
 cm:{n:'CVM 2024, Inspetor, manhã',u:'manha-inspetor-cvm-perfil-1-mercado-de-capitaisperfil-1-tipo-1.pdf',s:'cvm2024_gabarito_definitivo_manha_asdas5c.pdf',g:'ADCBDBEDBCEEAABCBEBADEECEEEDBEDBBDABACCB'},
 ct:{n:'CVM 2024, Inspetor de Mercado de Capitais, tarde',u:'tarde-inspetor-cvm-perfil-1-mercado-de-capitaisperfil-1-tipo-1.pdf',s:'cvm2024_gabarito_definitivo_tarde_asdas5c.pdf',g:'BCCCCBBADADBEADEADAADE*ACABCEECCEBDDBCBEBCDDBAAADAEBCEAEBDDBBBEDDD*DBE'},
 cc:{n:'CVM 2024, Inspetor de Contabilidade, tarde',u:'tarde-inspetor-cvm-perfil-3-contabilidade-e-auditoriaperfil-3-tipo-1.pdf',s:'cvm2024_gabarito_definitivo_tarde_asdas5c.pdf',g:'DCABADEEECBBBDCABADD'},
 bf:{n:'Banestes 2023, Analista de Gestão Financeira',u:'cns103-analista-economico-financeiro-gestao-financeiracns103-tipo-1.pdf',s:'banestes-gabaritos-definitivos_0.pdf',g:'BDBEACDEAADBADCCAEDDACBDADEBCEECDAACBBCDDBCCADAADCDCA*EDBEAEBEBDEDEECCEBEDA*BBBC'},
 bc:{n:'Banestes 2023, Analista de Gestão Contábil',u:'cns102-analista-economico-financeiro-gestao-contabilcns102-tipo-1.pdf',s:'banestes-gabaritos-definitivos_0.pdf',g:'BDBEACDEAADBADCCAEDDACBDADEBCEECDAACBBCDDBCCADAADCDEEEBDCABCADCCEBDCCBAAAEDABEBD'},
 rm:{n:'Receita Federal 2023, Auditor-Fiscal, manhã',u:'cns101-auditor-fiscal-da-receita-federal-do-brasil-afrfbcns101-tipo-1.pdf',s:'serfb-gabarito-defintivo-auditor-_0.pdf',g:'CBBDADCAEECAEBADCDDA**CAECCBDCEDBCAECDCAEDEBABBCCAECDABBECDAECDAAEBCCBBACEADECCD'},
 rt:{n:'Receita Federal 2023, Auditor-Fiscal, tarde',u:'cns201-auditor-fiscal-da-receita-federal-do-brasil-afrfbcns201-tipo-1.pdf',s:'serfb-gabarito-defintivo-auditor-_0.pdf',g:'CBCCAEDD'}};
const fx=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
// a ordem é a sugestão de uma prova por semana, a partir da semana 2
const REAIS=[
 {id:'bf-su',c:'bf',m:'su',t:'Sistema financeiro, CMN, Banco Central e Pix',pg:8,q:[31,32,...fx(34,42),...fx(45,50)]},
 {id:'bf-pt',c:'bf',m:'pt',t:'Língua portuguesa',pg:3,q:fx(1,15)},
 {id:'cm-di',c:'cm',m:'di',t:'Sistema financeiro e papel da CVM',pg:5,q:[11,13,15,17,20]},
 {id:'bf-rl',c:'bf',m:'rl',t:'Raciocínio lógico',pg:4,q:fx(16,30)},
 {id:'bc-co',c:'bc',m:'co',t:'Contabilidade de bancos e Basileia',pg:10,q:fx(51,60)},
 {id:'rm-en',c:'rm',m:'en',t:'Língua inglesa',pg:5,q:fx(11,18)},
 {id:'bf-fi',c:'bf',m:'fi',t:'Mercado financeiro, juros e VaR',pg:11,q:[52,53,66,67,68,69,75]},
 {id:'ct-su',c:'ct',m:'su',t:'Securitização, pagamentos e lavagem de dinheiro',pg:4,q:[7,10,17,19,20]},
 {id:'bc-co2',c:'bc',m:'co',t:'Contabilidade geral e análise de balanços',pg:12,q:fx(61,80)},
 {id:'cm-pt',c:'cm',m:'pt',t:'Língua portuguesa',pg:3,q:fx(1,10)},
 {id:'ct-fi',c:'ct',m:'fi',t:'Carteiras, eficiência de mercado, renda fixa e hedge',pg:10,q:[25,26,27,28,33,34,35]},
 {id:'ct-co',c:'ct',m:'co',t:'CPCs em casos práticos',pg:13,q:fx(36,50)},
 {id:'cm-rl',c:'cm',m:'rl',t:'Raciocínio lógico',pg:13,q:fx(36,40)},
 {id:'cc-co',c:'cc',m:'co',t:'CPCs, nível difícil',pg:3,q:fx(1,19)},
 {id:'rm-pt',c:'rm',m:'pt',t:'Língua portuguesa',pg:3,q:fx(1,10)},
 {id:'rm-rl',c:'rm',m:'rl',t:'Raciocínio lógico',pg:7,q:fx(19,26)},
 {id:'rt-le',c:'rt',m:'le',t:'Servidores, improbidade e concurso',pg:2,q:[1,2,3]}];
const DISCUR=[['CVM 2024, Inspetor: caderno, página 14',CAD.cm.u],['CVM 2024: o que a banca esperava',"espelho-para-publicacao.pdf"],['Receita Federal 2023: o que a banca esperava','rfb2022_espelhodiscursiva.pdf']];
