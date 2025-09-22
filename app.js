// Declaração do array para armazenar os nomes dos amigos
let amigos = [];

// Função para adicionar amigos ao array e exibir na lista
function adicionarAmigo() {
  const inputAmigo = document.getElementById("amigo");
  const nomeAmigo = inputAmigo.value.trim();

  // Validação do campo
  if (nomeAmigo === "") {
    alert("Por favor, insira um nome.");
    return;
  }

  // Adiciona o nome ao array
  amigos.push(nomeAmigo);

  // Limpa o campo e coloca o foco de volta
  inputAmigo.value = "";
  inputAmigo.focus();

  // Atualiza a lista exibida
  exibirListaDeAmigos();
}

// Função para exibir a lista de amigos na tela
function exibirListaDeAmigos() {
  const lista = document.getElementById("listaAmigos");

  // Limpa o conteúdo atual da lista
  lista.innerHTML = "";

  // Adiciona cada amigo como um <li>
  for (let i = 0; i < amigos.length; i++) {
    const item = document.createElement("li");
    item.textContent = amigos[i];
    lista.appendChild(item);
  }
}

// Função para sortear um amigo aleatório
function sortearAmigo() {
  // Verifica se o array está vazio
  if (amigos.length === 0) {
    alert("A lista de amigos está vazia!");
    return;
  }

  // Gera um índice aleatório
  const indiceSorteado = Math.floor(Math.random() * amigos.length);

  // Obtém o nome sorteado
  const amigoSorteado = amigos[indiceSorteado];

  // Exibe o resultado na tela
  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `🎉 O amigo sorteado foi: <strong>${amigoSorteado}</strong>`;
}
