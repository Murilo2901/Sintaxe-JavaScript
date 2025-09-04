// 11 - Exiba os números de 1 a 30 com as seguintes regras:
// Se divisível por 3, exiba "Fizz".
// Se divisível por 5, exiba "Buzz".
// Se divisível por 3 e 5, exiba "FizzBuzz".
// Caso contrário, exiba o número.

for (let i = 1; i <= 30; i++) {
    if (i % 15 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}