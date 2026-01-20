for (let cont = 1; cont <= 10; cont++) {
  console.log('Contador é: ' + cont)
}
console.log('---')
for (let numero = 0; numero < 15; numero++) {
  if (numero % 2 == 0) {
    console.log('Nummero par:' + numero)
  }
  console.log('---')
  if (numero % 2 > 0) {
    console.log('Nummero impar:' + numero)
  }

}

const palavra = 'calopsita'

//palavra.length = tamanho da palavra
//palavra[0] = pega a letra na posição 0
for (let cont = 0; cont < palavra.length; cont++) {
  console.log(palavra[cont])
}
console.log('---')
console.log(palavra[3])
