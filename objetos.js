const pessoa ={
  nome: 'Bruna',
  idade: 26,
  profissao: 'Desenvolvedora Frontend'
}

console.log('Nome:', pessoa.nome);
console.log('Idade:', pessoa.idade);
console.log('Profissão:', pessoa.profissao);

const livro={
  titulo: 'O Senhor dos Anéis',
  autor: 'J.R.R. Tolkien',
  anoPublicacao: 1954,
  genero: 'Fantasia'
}
livro.publicado =true;
livro.idiomas=['Inglês', 'Português', 'Espanhol', 'Francês']
livro.idiomas.push('Alemão')
console.log('Título:', livro.titulo);
delete livro.genero;
console.log('Livro:', livro);

console.log('Autor:', livro.autor);