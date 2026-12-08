export async function buscarEspecies() {
    const resposta = await fetch('dados/especies.json');

    if (!resposta.ok) {
        throw new Error('Erro ao carregar os dados');
    }

    return await resposta.json();
}