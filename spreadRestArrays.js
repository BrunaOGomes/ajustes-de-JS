const frutas = ['maçã', 'banana', 'laranja'];
const maisFrutas = ['uva', 'abacaxi', 'manga'];
const todasFrutas = [...frutas, ...maisFrutas];
console.log(todasFrutas);

const clone = [...frutas];
frutas.push('pera');
console.log(frutas);
console.log(maisFrutas);
console.log(clone);

const [primeiraFruta, segundaFruta, ...outrasFrutas] = todasFrutas;
console.log('Primeira fruta:', primeiraFruta);
console.log('Segunda fruta:', segundaFruta);
console.log('Outras frutas:', outrasFrutas);