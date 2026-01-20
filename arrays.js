const frutas = ['Uva', 'Mango', 'Banana', 'Laranja'];
//console.log(frutas[1]);
console.log(frutas);

//console.log('Quantidade de frutas:', frutas.length);
//frutas.push('Melancia')
console.log(frutas);

//console.log('Fruta Final:', fruta[frutas.length-1]);
frutas.splice(2, 1)
console.log('Depois de remover :' + frutas);

for (let i = 1; i < frutas.length; i++) {
  console.log('indice' + i);
  console.log(frutas[i]);
}


console.log('--- For Each ---');
frutas.forEach((fruta, indice) => {
  console.log(indice + ' - ' + fruta);
});

console.log('--- For  of ---');
for (let fruta of frutas) {
  console.log(fruta);
} 