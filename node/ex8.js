const prompt = require("prompt-sync")();

const filmes = [];

for (let i = 0; i < 5; i++) {
    let filme = prompt(`Digite o ${i + 1}º filme: `);

    filmes.push(filme);
}

let posicao = Number(prompt("Digite a posição do filme que deseja alterar (0 a 4): "));
let novoFilme = prompt("Digite o novo nome do filme: ");

filmes[posicao] = novoFilme;

console.log("Array atualizado:");
console.log(filmes);