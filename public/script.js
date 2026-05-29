const catalogo = [
  { id: 1, titulo: "Interestelar", tipo: "filme", ano: 2014, generos: ["ficção científica", "aventura"], nota: 9.5, assistido: true },
  { id: 2, titulo: "Breaking Bad", tipo: "serie", ano: 2008, generos: ["drama", "crime"], nota: 9.8, assistido: true },
  { id: 3, titulo: "Inception", tipo: "filme", ano: 2010, generos: ["ação", "ficção científica"], nota: 9.2, assistido: false },
  { id: 4, titulo: "Stranger Things", tipo: "serie", ano: 2016, generos: ["terror"], nota: 8.7, assistido: false },
  { id: 5, titulo: "O Poderoso Chefão", tipo: "filme", ano: 1972, generos: ["drama", "crime"], nota: 9.7, assistido: true },
  { id: 6, titulo: "Dark", tipo: "serie", ano: 2017, generos: ["ficção científica", "mistério"], nota: 8.9, assistido: false },
];
console.log("Catálogo Completo:", catalogo);
console.log("Titulo do primeiro item:", catalogo[0].titulo);
console.log("Ano do ultimo item:", catalogo[catalogo.length - 1].ano);
const segundogenerodeterceiro = catalogo[1].generos[1];
if (segundogenerodeterceiro) {
  console.log("Segundo gênero do terceiro item:", segundogenerodeterceiro);
}
else {
  console.log("O terceiro item não possui um segundo gênero.");
}
console.log("/n --- lista de titulos ---");
catalogo.forEach(item => console.log(`- [${item.titulo}] (${item.tipo}) (${item.ano})`));
const titulosemcaixaalta = catalogo.map(item => item.titulo.toUpperCase());
console.log("/n --- titulos em Maiusculo ---");
titulosemcaixaalta.forEach(titulo => console.log(`- ${titulo}`));
const naoassistidos = catalogo.filter(item => item.assistido==false);
console.log("/n --- itens não assistidos ---", naoassistidos.length, "itens");
const melhornota=catalogo.find(item=>item.nota==9);
if(melhornota){
  console.log("/n --- primeiro item com nota 9 ---", melhornota.titulo,melhornota.nota);
}
else{  
    console.log("/n --- nenhum item com nota 9 encontrado ---");
}
const mediageral=catalogo.reduce((soma, item) => soma + item.nota, 0) / catalogo.length;
const assistidos = catalogo.filter(item => item.assistido===true);
const mediaassistidos = assistidos.reduce((soma, item) => soma + item.nota, 0) / assistidos.length;
console.log("/n --- médias ---");
console.log(`- Média geral: ${mediageral.toFixed(1)}`);
console.log(`- Média dos assistidos: ${mediaassistidos.toFixed(1)}`);

const temAntesde2000 = catalogo.some(item => item.ano < 2000);
const todostemgenero=catalogo.every(item => item.generos.length );
console.log("/n---checagem---");
console.log(`- Tem item lançado antes de 2000? ${temAntesde2000 ? "Sim" : "Não"}`);
console.log(`- Todos os itens possuem pelo menos um gênero? ${todostemgenero ? "Sim" : "Não"}`);
const ranking = [...catalogo].sort((a, b) => b.nota - a.nota).slice(0, 3);
const output=document.getElementById("output");
output.innerHTML = `
<h2>Resumo do Catálogo</h2>
<p>Total de itens: ${catalogo.length}</p>
<p>Filmes: ${catalogo.filter(i => i.tipo === "filme").length} | Séries: ${catalogo.filter(i => i.tipo === "serie").length}</p>
<p>Não assistidos: ${naoassistidos.length}</p>
<p>Média geral de notas: ${mediageral.toFixed(2)}</p>
<h3>Top 3:</h3>
<ul>${ranking.map(i => `<li>${i.titulo} - Nota: ${i.nota}</li>`).join("")}</ul>
`;