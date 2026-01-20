let alturaBruna = 1.57

console.log('Altura da bruna é: ' + alturaBruna + 'metros')

//////////////////
//LISTA DE EXERCICIOS

//1 - Boas-vindas personalizadas

let nome = 'Bruna Gomes'

console.log('Olá ' + nome + '! Seja bem-vindo(a) ao curso de JavaScript!')

//2 - Cálculo de idade

let anoAtual = 2026
let anoNascimento = 2004

let idade = anoAtual - anoNascimento
console.log('Voçê te' + idade + 'anos')

//3 - Mensagem de localização

let cidade = 'São Paulo'
let estado = 'Sp'
let pais = 'Brasil'

console.log('Voce está' + cidade + ' - ' + estado + ',' + pais)

//4 - Tipo da variável:

let temCarteira = true
console.log(typeof temCarteira)

//5 - Simulação bancária simples:

let saldoInicial = null
let saldo = saldoInicial + 200 - 50
console.log('Seu saldo final é R$' + saldo)

//6 - Média de notas:

let mat = 7
let port = 9
let ciencia = 80
let media = (port + mat + ciencia) / 3
console.log('Media final: ' + media)

//7 - Reajuste de salário:
let salario = 3000
let clique = 0
salario = salario * 1.1
console.log('Salario final: R$' + salario)

// 8. Contador de cliques 

let cliques = 0;

cliques++;

cliques++;

cliques++;

console.log("O botão foi clicado " + cliques + " vezes.");



// 9. Constantes não podem ser alteradas 

const PI = 3.14;

// PI = 3.1415; // ❌ Isso causaria erro pois constantes não podem ser modificadas 

console.log("PI é uma constante e não pode ser alterada: " + PI);



// 10. Concatenando tipos diferentes 

let mensagem = "O número é ";

let numero = 42;

let combinado = mensagem + numero;

console.log(combinado); // "O número é 42" 

console.log(typeof combinado); // string 