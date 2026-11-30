// Importação dos dados dos lugares de Salvador
import { lugares } from "../dados/lugares.mjs";

// Seleção dos elementos HTML
const gradeLugares = document.querySelector("#lugares");
const mensagemVisita = document.querySelector("#mensagem-visita");

// Criação dos cartões
function exibirLugares() {
    lugares.forEach((lugar) => {

        const cartao = document.createElement("article");
        cartao.classList.add("cartao-lugar");
        cartao.style.gridArea = `lugar${lugar.id}`;

        const titulo = document.createElement("h2");
        titulo.textContent = lugar.nome;

        const figura = document.createElement("figure");

        const imagem = document.createElement("img");
        imagem.src = lugar.imagem;

        // Texto alternativo personalizado para acessibilidade
        imagem.alt = lugar.alt || lugar.nome;

        imagem.width = 300;
        imagem.height = 200;
        imagem.loading = "lazy";

        figura.appendChild(imagem);

        const endereco = document.createElement("address");
        endereco.textContent = lugar.endereco;

        const descricao = document.createElement("p");
        descricao.textContent = lugar.descricao;

        const botao = document.createElement("button");
        botao.textContent = "Saiba mais";
        botao.type = "button";
        botao.classList.add("botao-saiba-mais");

        botao.setAttribute(
            "aria-label",
            `Saiba mais sobre ${lugar.nome}`
        );

        botao.addEventListener("click", () => {
            const pesquisa = encodeURIComponent(
                `${lugar.nome} Salvador Bahia`
            );

            window.open(
                `https://www.google.com/search?q=${pesquisa}`,
                "_blank",
                "noopener,noreferrer"
            );
        });

        cartao.append(
            titulo,
            figura,
            endereco,
            descricao,
            botao
        );

        gradeLugares.appendChild(cartao);
    });
}

// Controle da última visita
function verificarUltimaVisita() {

    const agora = Date.now();

    const ultimaVisita = localStorage.getItem(
        "ultimaVisitaCamara"
    );

    const milissegundosPorDia = 86400000;

    if (ultimaVisita === null) {

        mensagemVisita.textContent =
            "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";

    } else {

        const diferenca = agora - Number(ultimaVisita);

        const dias = Math.floor(
            diferenca / milissegundosPorDia
        );

        if (dias < 1) {

            mensagemVisita.textContent =
                "Já voltou? Que legal!";

        } else if (dias === 1) {

            mensagemVisita.textContent =
                "Seu último acesso foi há 1 dia.";

        } else {

            mensagemVisita.textContent =
                `Seu último acesso foi há ${dias} dias.`;
        }
    }

    localStorage.setItem("ultimaVisitaCamara", agora);
}

// Execução das funções
exibirLugares();
verificarUltimaVisita();