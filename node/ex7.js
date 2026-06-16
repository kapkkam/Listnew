const prompt = require("prompt-sync")();

const cidades = [];

for (let i = 0; i < 5; i++) {
    let cidade = prompt(`Digite a ${i + 1}ª cidade: `);

    cidades.push(cidade);
}

let novaCidade = prompt("Digite mais uma cidade: ");

cidades.unshift(novaCidade);

console.log("Array atualizado:");
console.log(cidades);