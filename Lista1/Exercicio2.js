// 2 - Calcular a média de 3 notas e mostrar a situação do aluno (aprovado, reprovado ou em exame).

let n1 = 7, n2 = 8, n3 = 6;
let media = (n1 + n2 + n3) / 3;

console.log(`Média: ${media.toFixed(2)}`);

if (media >= 7) {
    console.log("Aluno aprovado!");
} else if (media >= 5) {
    console.log("Aluno em exame!");
} else {
    console.log("Aluno reprovado!");
}