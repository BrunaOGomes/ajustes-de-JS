const idade = 18
const maiorIdade = idade >= 18
const possuiCnh = false

const podeDirigir = maiorIdade && possuiCnh

console.log('Pode dirigir?', podeDirigir)

const podeViajrSozinha = maiorIdade || possuiCnh

console.log('Pode viajar sozinha?', podeViajrSozinha)

// !maiorIdade = é tipo colocar um inversor, ou seja, se maiorIdade for true, !maiorIdade será false ou seja o NOT 
const precisadeAcompanhante = !maiorIdade