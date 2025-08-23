const type = require("readline-sync");


const salario = type.questionFloat("Qual seu salrio? ");
const noturno = type.questionFloat("quanto é seu adicional noturno? ");
const horas = type.questionFloat("Quantas horas extras você fez? ");
const descontos = type.questionFloat("Qual o valor dos descontos? ");

const salarioLiquido =    salario + noturno + (horas * 5) - descontos;
console.log("Seu salário líquido é: R$" + salarioLiquido);
