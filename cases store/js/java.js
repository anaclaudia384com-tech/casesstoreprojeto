const celulares = [

    {
        id: 1,
        marca: "Apple",
        nome: "iPhone 17 Pro Max",
        preco: 9999,
        imagem: "📱",
        nota: 4.9,
        ram: "12 GB",
        armazenamento: "256 GB",
        camera: "48 MP",
        bateria: "4685 mAh"
    },

    {
        id: 2,
        marca: "Samsung",
        nome: "Galaxy S26 Ultra",
        preco: 7499,
        imagem: "📱",
        nota: 4.8,
        ram: "12 GB",
        armazenamento: "256 GB",
        camera: "200 MP",
        bateria: "5000 mAh"
    },

    {
        id: 3,
        marca: "Xiaomi",
        nome: "Xiaomi 16 Pro",
        preco: 4999,
        imagem: "📱",
        nota: 4.7,
        ram: "12 GB",
        armazenamento: "512 GB",
        camera: "50 MP",
        bateria: "6000 mAh"
    },

    {
        id: 4,
        marca: "Motorola",
        nome: "Motorola Edge 70",
        preco: 3999,
        imagem: "📱",
        nota: 4.6,
        ram: "12 GB",
        armazenamento: "256 GB",
        camera: "50 MP",
        bateria: "5200 mAh"
    },

    {
        id: 5,
        marca: "Google",
        nome: "Pixel 10 Pro",
        preco: 5799,
        imagem: "📱",
        nota: 4.8,
        ram: "16 GB",
        armazenamento: "256 GB",
        camera: "50 MP",
        bateria: "5000 mAh"
    },

    {
        id: 6,
        marca: "Samsung",
        nome: "Galaxy Z Fold",
        preco: 8999,
        imagem: "📱",
        nota: 4.7,
        ram: "12 GB",
        armazenamento: "512 GB",
        camera: "50 MP",
        bateria: "4400 mAh"
    },

    {
        id: 7,
        marca: "Apple",
        nome: "iPhone 17",
        preco: 6999,
        imagem: "📱",
        nota: 4.8,
        ram: "8 GB",
        armazenamento: "256 GB",
        camera: "48 MP",
        bateria: "4000 mAh"
    },

    {
        id: 8,
        marca: "Xiaomi",
        nome: "Redmi Note Pro",
        preco: 2499,
        imagem: "📱",
        nota: 4.5,
        ram: "8 GB",
        armazenamento: "256 GB",
        camera: "200 MP",
        bateria: "5100 mAh"
    }

];


function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


function criarCard(celular) {

    return `

        <article class="produto">

            <div class="produto-img">
                ${celular.imagem}
            </div>

            <span class="marca">
                ${celular.marca}
            </span>

            <h3>
                ${celular.nome}
            </h3>

            <div class="avaliacao">
                ⭐ ${celular.nota} / 5
            </div>

            <div class="preco">
                ${formatarPreco(celular.preco)}
            </div>

            <div class="produto-botoes">

                <button onclick="verDetalhes(${celular.id})">
                    Detalhes
                </button>

                <button onclick="favoritar(${celular.id})">
                    ♡
                </button>

            </div>

        </article>

    `;

}


function carregarProdutos() {

    const destaque =
        document.getElementById("produtosDestaque");

    if (destaque) {

        destaque.innerHTML =
            celulares
            .slice(0,4)
            .map(criarCard)
            .join("");

    }


    const lancamentos =
        document.getElementById("lancamentos");

    if (lancamentos) {

        lancamentos.innerHTML =
            celulares
            .slice(4,8)
            .map(criarCard)
            .join("");

    }

}


function favoritar(id) {

    let favoritos =
        JSON.parse(
            localStorage.getItem("favoritos")
        ) || [];

    if (!favoritos.includes(id)) {

        favoritos.push(id);

        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );

        alert("Celular adicionado aos favoritos!");

    } else {

        alert("Esse celular já está nos favoritos.");

    }

}


function mostrarFavoritos() {

    const favoritos =
        JSON.parse(
            localStorage.getItem("favoritos")
        ) || [];

    if (favoritos.length === 0) {

        alert("Você ainda não possui favoritos.");

        return;

    }

    alert(
        `Você possui ${favoritos.length} celular(es) favorito(s).`
    );

}


function mostrarCarrinho() {

    alert(
        "O carrinho está disponível para a próxima versão do CellTech."
    );

}


function abrirBusca() {

    const pesquisa =
        prompt("Digite o nome do celular que você procura:");

    if (!pesquisa) return;

    const resultado =
        celulares.filter(celular =>
            celular.nome
            .toLowerCase()
            .includes(pesquisa.toLowerCase())
        );

    if (resultado.length === 0) {

        alert("Nenhum celular encontrado.");

        return;

    }

    alert(
        resultado
        .map(c =>
            `${c.nome} - ${formatarPreco(c.preco)}`
        )
        .join("\n")
    );

}


function filtrarMarca(marca) {

    const resultado =
        celulares.filter(
            celular => celular.marca === marca
        );

    if (resultado.length === 0) {

        alert("Nenhum aparelho encontrado.");

        return;

    }

    alert(
        resultado
        .map(c =>
            `${c.nome} - ${formatarPreco(c.preco)}`
        )
        .join("\n")
    );

}


function verDetalhes(id) {

    const celular =
        celulares.find(c => c.id === id);

    if (!celular) return;

    alert(

        `${celular.nome}

Marca: ${celular.marca}

Preço: ${formatarPreco(celular.preco)}

RAM: ${celular.ram}

Armazenamento: ${celular.armazenamento}

Câmera: ${celular.camera}

Bateria: ${celular.bateria}

Avaliação: ⭐ ${celular.nota}/5`

    );

}


document.addEventListener(
    "DOMContentLoaded",
    carregarProdutos
);