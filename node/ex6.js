const prompt = require("prompt-sync")();

const tarefas = [];

for (let i = 0; i < 5; i++) {
    let tarefa = prompt(`Digite a ${i + 1}ª tarefa: `);

    tarefas.push(tarefa);
}

tarefas.shift();

console.log("Array atualizado:");
console.log(tarefas);