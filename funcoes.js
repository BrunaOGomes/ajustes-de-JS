
/*function saudacao(nome) { //nome parametro
  console.log('Olá ' + nome + ', seja bem-vindo(a)!')
}
const saudacao = (nome) => {
  console.log('Olá,' + nome + ' seja bem-vindo(a)!')
}*/
const saudacao =nome=> console.log('Olá,' + nome + ' seja bem-vindo(a)!')
saudacao('Bruna') //Bruna é o argumento

//funcao retornando um valor 
const calcDobro =numero => numero *2 
/*const calcDobro = (numero) => {
  return numero * 2
}*/
/*function calcDobro(numero) {
  return numero * 2
}*/
const numeroDobrado = calcDobro(5)
console.log('Número dobrado é:', numeroDobrado)