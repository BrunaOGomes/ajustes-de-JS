const agora = new Date();
console.log(agora);
console.log('Ano:', agora.getFullYear());
console.log('Mês:', agora.getMonth() + 1);
console.log('Dia:', agora.getDate());
console.log('Hora:', agora.getHours());
console.log('Minutos:', agora.getMinutes());
console.log('Segundos:', agora.getSeconds());

const nascimento = new Date('1997-07-10:03:00:00.000Z');
console.log('Data de Nascimento:', nascimento);

//exibindo datas em maneiras diferentes
console.log('Data formatada (pt-BR):', agora.toLocaleDateString('pt-BR'));
console.log('Data formatada (en-US):', agora.toLocaleDateString('en-US')); 