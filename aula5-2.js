const type = require('readline-sync');

let nota1 = type.questionFloat('Digite a primeira nota do aluno: ');
let nota2 = type.questionFloat('Digite a segunda nota do aluno: ');
let nota3 = type.questionFloat('Digite a terceira nota do aluno: ');
let nota4 = type.questionFloat('Digite a quarta nota do aluno: ');

const media = (nota1 + nota2 + nota3 + nota4) / 4;

console.log("A média do aluno é: " + media);

if (media >= 7) {
    console.log("Aluno Aprovado!");
}   
else {
    console.log("Aluno Reprovado!");
}               