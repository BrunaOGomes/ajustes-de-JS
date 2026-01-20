import { createInterface } from 'readline';
import{soma,subtracao} from './operacoesmatematicas.js'

 const leitor = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})
leitor.question('Digite o primeiro numero: ', (num1) => {
  leitor.question('Digite a operacao?', (operacao) => {
    leitor.question('Digite o segundo numero', (num2) => {
      const num1 = Number(num1);
      const num2 = Number(num2);
      let resultado = null;
      if (operacao == '+') {
        resultado = num1 + num2;
      } else if (operacao == '-') {
        resultado = num1 - num2;
      } else {
        console.log('Operação invalida');
      }
      if (resultado !== null) {
        console.log('O resultado é: ' + resultado);
      }
      leitor.close()
    })
  });
});