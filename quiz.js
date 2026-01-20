const rl = require('readline')
const leitor = rl.createInterface({
  input: process.stdin,
  output: process.stdout
})

console.log('Bem vindo ao Quiz da Brubs!')

let score = 0

leitor.question('1 - Quantos anos eu tenho?\n1. 10\n2. 20\n3. 30\n', (answer1) => {
  if (answer1 === '2') {
    score++
  }
  leitor.question('2 - Qual minha cor favorita?\n1. Roxo\n2. Verde\n3. Rosa\n', (answer2) => {
    if (answer2 === '1') {
      score++
    }
    leitor.question('3 - Qual minha comida favorita?\n1. Pizza\n2. Hamburguer\n3. Sushi\n', (answer3) => {
      if (answer3 === '3') {
        score++
      }

      console.log('Seu score final é:', score)
      console.log('--- Fim do Quiz ---')
      // Pontuação:
      // 0 - 1: Você precisa me conhecer melhor!
      // 2: Quase lá!
      // 3: Parabéns! Você me conhece muito bem!
      if (score <= 1) {
        console.log('Você precisa me conhecer melhor!')
      } else if (score === 2) {
        console.log('Quase lá!')
      } else if (score === 3) {
        console.log('Parabéns! Você me conhece muito bem!')
      }

      leitor.close()
    })
  })
})
