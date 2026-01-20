const numeros = [1, 2, 3, 4, 5];
const numerosPares = numeros.filter((numero) => {
  return numero % 2 === 0;
})
const numerosImpares = numeros.filter((numero) => {
  return numero % 2 !== 0;
})
console.log('Números Todos:', numeros);
console.log('Números pares:', numerosPares);
console.log('Números ímpares:', numerosImpares);