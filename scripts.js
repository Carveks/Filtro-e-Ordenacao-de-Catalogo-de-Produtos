const produtos = [
    {
        id: 1,
        nome: "Notebook Dell",
        preco: 3500
    },
    {
        id: 2,
        nome: "Mouse Gamer",
        preco: 120
    },
    {
        id: 3,
        nome: "Teclado Mecânico",
        preco: 280
    },
    {
        id: 4,
        nome: "Monitor LG 24",
        preco: 900
    },
    {
        id: 5,
        nome: "Headset HyperX",
        preco: 350
    },
    {
        id: 6,
        nome: "Webcam Full HD",
        preco: 220
    }
];

const listaProdutos = document.getElementById("listaProdutos");
const buscar = document.getElementById("buscar");
const ordenacao = document.getElementById("ordenacao");

function renderizarProdutos(lista) {

    listaProdutos.innerHTML = "";

    lista.forEach(produto => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <h3>${produto.nome}</h3>
            <p>R$ ${produto.preco.toFixed(2)}</p>
        `;

        listaProdutos.appendChild(card);
    });
}

function atualizarLista() {

    let produtosFiltrados = [...produtos];

    const textoBusca = buscar.value.toLowerCase();

    produtosFiltrados = produtosFiltrados.filter(produto =>
        produto.nome.toLowerCase().includes(textoBusca)
    );

    switch (ordenacao.value) {

        case "az":
            produtosFiltrados.sort((a, b) =>
                a.nome.localeCompare(b.nome)
            );
            break;

        case "za":
            produtosFiltrados.sort((a, b) =>
                b.nome.localeCompare(a.nome)
            );
            break;

        case "menorPreco":
            produtosFiltrados.sort((a, b) =>
                a.preco - b.preco
            );
            break;

        case "maiorPreco":
            produtosFiltrados.sort((a, b) =>
                b.preco - a.preco
            );
            break;
    }

    renderizarProdutos(produtosFiltrados);
}

buscar.addEventListener("input", atualizarLista);

ordenacao.addEventListener("change", atualizarLista);

renderizarProdutos(produtos);