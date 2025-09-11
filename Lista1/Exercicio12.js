// 12 - Exiba no console a sequência de números de 1 a 5 em uma única linha no formato "1-2-3-4-5".

let sequencia = "";

for (let i = 1; i <= 5; i++) {
    sequencia += i;
    if (i < 5) {
        sequencia += "-";
    }
}
console.log(sequencia);