const prompt = require("prompt-sync")();

const produtos = [];

for (let i = 0; i < 5; i++) {
    let produto = prompt(`Digite o ${i + 1}º produto: `);

    produtos.push(produto);
}

produtos.pop();

console.log("Array atualizado:");
console.log(produtos);