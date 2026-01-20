function saudacao() {
  console.log('beleza?')
}
setTimeout(saudacao, 2000)

let contador = 0
const id = setInterval(() => {
  contador++
  console.log('contador é:', contador)
  if (contador == 10) {
    clearInterval(id)
  }
}, 1000)