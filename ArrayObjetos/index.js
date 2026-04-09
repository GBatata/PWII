let novoConteudo = '';
let dados = [];
const inputN = document.getElementById("entrada");
const inputV = document.getElementById("valor");
const inputQ = document.getElementById("qtd");


function verificar(nome, preco, qtd) {
    if (nome.trim() === "") return "Informe o nome do produto.";
    if (!Number.isFinite(preco) || preco <= 0) return "Informe um preço válido (maior que 0).";
    if (!Number.isInteger(qtd) || qtd <= 0) return "Informe uma quantidade inteira válida (maior que 0).";
  return null;
}

function adicionar() {
  const nome = inputN.value;
  const preco = Number(inputV.value);
  const qtd = Number(inputQ.value);

  const erro = verificar(nome, preco, qtd);
  if (erro) {
    alert(erro);
    return;
  }

  const jaExiste = dados.find(p => p.produto.toLowerCase() === nome.trim().toLowerCase());
  if (jaExiste) {
    jaExiste.qtd += qtd;
    jaExiste.preco = preco;
    novoConteudo = `<p>Produto ${jaExiste.produto} atualizado. Total cadastrados: ${dados.length}</p>`;
    document.getElementById("conteudo").innerHTML = novoConteudo;
  } else {
    dados.push({produto: nome.trim(), preco, qtd});

    novoConteudo = `<p>Produto adicionado. Total cadastrados: ${dados.length}</p>`;
    document.getElementById("conteudo").innerHTML = novoConteudo;
  }
};

function listar() {
  let tabela = "<h3>Produtos cadastrados</h3>";
  tabela += `
  <table>
    <tr>
      <th>Índice</th>
      <th>Produto</th>
      <th>Preço(R$)</th>
      <th>Qtd</th>
      <th>Subtotal(R$)</th>
    </tr>
  `;

  for (let i = 0; i < dados.length; i++) {
    const produto = dados[i];
    const subtotal = produto.preco * produto.qtd;

    tabela += `
      <tr>
        <td>${i}</td>
        <td>${produto.produto}</td>
        <td>${produto.preco.toFixed(2)}</td>
        <td>${produto.qtd}</td>
        <td>${subtotal.toFixed(2)}</td>
      </tr>
    `;
  }
  tabela += '</table>';
  
  if (dados.length === 0) {
    tabela = "Não há produtos na lista.";
    document.getElementById("conteudo").innerHTML = tabela;
  }  
  document.getElementById("conteudo").innerHTML = tabela;
  limparInputs();
};

function resumir() {
  const somaQtd = dados.reduce((acc, p) => acc + p.qtd, 0);
  const somaValor = dados.reduce((acc, p) => acc + (p.preco * p.qtd), 0);
 
  novoConteudo = `<p>Resumo</p><p>Total de produtos (linhas): ${dados.length}<br><br>Total de itens (somando quantidades): ${somaQtd}<br><br>Valor total do estoque: R$ ${somaValor.toFixed(2)}</p>`;
  document.getElementById("conteudo").innerHTML = novoConteudo;
  
  limparInputs();
};


function limpar() {
  dados = [];
  novoConteudo = '';
  document.getElementById('conteudo').innerHTML = 'Todos os produtos foram removidos.';

  limparInputs();
};

function remover() {
  const indice = Number(document.getElementById("remover").value);
  const prodRemovido = dados.splice(indice, 1);

  indiceTitulo = `<p>Produto ${prodRemovido.nome} removido. Total cadastrados: ${dados.length}</p>`;
  document.getElementById("conteudo").innerHTML = indiceTitulo;
  
  limparInputs();
}

function limparInputs() {
  document.getElementById("entrada").value = '';
  document.getElementById("valor").value = '';
  document.getElementById("qtd").value = '';
  document.getElementById("remover").value = '';
}