

document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.slider-image');
    let currentIndex = 0;

   
    function changeImage() {
      
        images.forEach((image, index) => {
            image.style.opacity = 0;
        });


        images[currentIndex].style.opacity = 1;


        currentIndex = (currentIndex + 1) % images.length;
    }

    setInterval(changeImage, 3000);

  
    changeImage();
});

let produtos = [];

const tabela = document.getElementById("tabela-produtos").getElementsByTagName("tbody")[0];
const btnAdicionar = document.getElementById("btn-adicionar");

btnAdicionar.addEventListener("click", () => {
    const nome = document.getElementById("nome-produto").value.trim();
    const quantidade = parseInt(document.getElementById("quantidade-produto").value);
    const preco = parseFloat(document.getElementById("preco-produto").value);

    if(nome && quantidade && preco){
        produtos.push({ nome, quantidade, preco });
        atualizarTabela();
        limparForm();
    } else {
        alert("Preencha todos os campos!");
    }
});

function atualizarTabela(){
    tabela.innerHTML = "";
    produtos.forEach((produto, index) => {
        let row = tabela.insertRow();
        row.insertCell(0).innerText = produto.nome;
        row.insertCell(1).innerText = produto.quantidade;
        row.insertCell(2).innerText = `R$ ${produto.preco.toFixed(2)}`;
        row.insertCell(3).innerHTML = `
            <button onclick="editarProduto(${index})">Editar</button>
            <button onclick="excluirProduto(${index})">Excluir</button>
        `;
    });
}

function limparForm(){
    document.getElementById("nome-produto").value = "";
    document.getElementById("quantidade-produto").value = "";
    document.getElementById("preco-produto").value = "";
}

function excluirProduto(index){
    produtos.splice(index, 1);
    atualizarTabela();
}

function editarProduto(index){
    const p = produtos[index];
    document.getElementById("nome-produto").value = p.nome;
    document.getElementById("quantidade-produto").value = p.quantidade;
    document.getElementById("preco-produto").value = p.preco;
    produtos.splice(index, 1);
    atualizarTabela();
}

