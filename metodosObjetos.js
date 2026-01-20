const pessoa = {
  nome: 'Bruna',
  idade: 26,
  profissao: 'Desenvolvedora Frontend',
  pets: ['Luck']
}

for (const key in pessoa) {
  console.log('Chave:', key);
  console.log('Valor:', pessoa[key]);
}
const chaves =Object.keys(pessoa);
const valores =Object.values(pessoa);
const entradas =Object.entries(pessoa);

console.log('Entradas:', entradas);
console.log('Chaves:', chaves);
console.log('Valores:', valores);