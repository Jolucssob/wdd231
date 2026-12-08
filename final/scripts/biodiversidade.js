import { buscarEspecies } from './dados-especies.js';

async function carregarEspecies() {
    try {
        const dados = await buscarEspecies();

        console.log(dados);

        const catalogo = document.querySelector('#catalogo-especies');

        const modal = document.querySelector('#modal-especie');
        const conteudoModal = document.querySelector('#conteudo-modal');
        const fecharModal = document.querySelector('#fechar-modal');
        const ultimaConsulta = document.querySelector('#ultima-consulta');
        const ultimaEspecie = localStorage.getItem('ultimaEspecie');

        if (ultimaEspecie) {
            ultimaConsulta.textContent = `Última espécie consultada: ${ultimaEspecie}`;
        }

        dados.forEach(especie => {
            const cartao = document.createElement('article');

            cartao.classList.add('especie-card');


            cartao.innerHTML = `
                <h3>${especie.nome}</h3>
                <p>Nome científico: ${especie.nomeCientifico}</p>
                <p>Categoria: ${especie.categoria}</p>
                <p>Habitat: ${especie.habitat}</p>
                <button type="button">Ver detalhes</button>
            `;
            const botao = cartao.querySelector('button');

            botao.addEventListener('click', () => {
                conteudoModal.innerHTML = `
                    <h3>${especie.nome}</h3>
                    <p>Nome científico: ${especie.nomeCientifico}</p>
                    <p>Categoria: ${especie.categoria}</p>
                    <p>Habitat: ${especie.habitat}</p>
                `;
                localStorage.setItem('ultimaEspecie', especie.nome);
                modal.showModal();
            });
            catalogo.appendChild(cartao);
        });

        fecharModal.addEventListener('click', () => {
            modal.close();
        });

    } catch (erro) {
        console.error(erro);
    }
}

carregarEspecies();
