const prompt = require("prompt-sync")();

const nomes = [];

for (let i = 0; i < 5; i++) {
    let nome = prompt(`Digite o ${i + 1}º nome: `);

    nomes.push(nome);
}

let novoNome = prompt("Digite mais um nome: ");

nomes.push(novoNome);

console.log("Array atualizado:");
console.log(nomes);