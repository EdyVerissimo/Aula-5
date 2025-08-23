
const type = require('readline-sync');

const salario = (type.questionFloat('Digite o seu Salario: '));

const abono = (type.questionFloat('Digite o Abono: '));

const nsalario = salario + abono;

console.log("Novo Salário: R$" + nsalario )