//HOF -> Funcao de alta ordem  === funcao que recebe outra funcao como parametro
function calcular(numeroUm, numeroDois, operacao) {
  return operacao(numeroUm, numeroDois)
}

function soma(num1, num2) {
  return num1 + num2
}
function divisao(num1, num2) {
  return num1 / num2
}

const resultadoSoma = calcular(4, 8, soma)
console.log('Resultado da soma é:', resultadoSoma)
const resultadoDivisao = calcular(16, 8, divisao)
console.log('Resultado da divisão é:', resultadoDivisao)