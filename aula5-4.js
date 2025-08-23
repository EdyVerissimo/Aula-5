const type = require("readline-sync");

let n1 = type.questionFloat("Digite o numero 1: ");
let n2 = type.questionFloat("Digite o numero 2: ");
let n3 = type.questionFloat("Digite o numero 3: ");
let n4 = type.questionFloat("Digite o numero 4: ");

const calculo = (n1 * n2) - (n3 * n4);

console.log("a difrença entre n1*n2 para n3*n4 é: " + calculo);
