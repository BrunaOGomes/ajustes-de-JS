const camila1 = {
  nome: 'Camila',
  idade: 30,
  profissao: 'Designer'
}

//Spread operator faz literalmente o clone de tudo do operador
/*const camila2 = { ...camila1 }
camila2.idade = 30

console.log('Camila 1:', camila1);
console.log('Camila 2:', camila2);

camila1 = {
  ...camila1,
  profissao: 'Desenvolvedora Senior',
  possuiCNH: true
}
console.log('Camila 1:', camila1);*/

const { nome, ...resto } = camila1
console.log('Nome:', nome);
console.log('Resto:', resto);