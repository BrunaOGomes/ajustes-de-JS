const pessoa = {
  nome: 'Bruna',
  idade: 26,
  profissao: 'Desenvolvedora Frontend'
}
//console.log('Nome:', pessoa.nome);
//console.log('Idade:', pessoa.idade);
const { nome, idade } = pessoa
console.log('Nome:', nome);
console.log('Idade:', idade);

function saudacao(nome) {
  console.log(`Olá,`, nome);
  if (idade >= 18) {
    console.log('Você é maior de idade.');
  }
}
saudacao(pessoa)