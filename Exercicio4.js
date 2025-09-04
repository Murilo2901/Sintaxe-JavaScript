// 4 - Calcular o fatorial de um número.

let num = 5;
let resultado = 1;

for (let i = 1; i <= num; i++) {
    resultado *= i;
}
console.log(`Fatorial de ${num} é ${resultado}`);