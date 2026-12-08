const parametros = new URLSearchParams(window.location.search);

const perfil = parametros.get('perfil');
const interesse = parametros.get('interesse');
const atividade = parametros.get('atividade');
const sugestoes = parametros.get('sugestoes');

console.log(perfil, interesse, atividade, sugestoes);
const resultado = document.querySelector('#dados-participacao');

const campos = [
    ['Perfil do participante', perfil],
    ['Área de interesse', interesse],
    ['Atividade preferida', atividade],
    ['Sugestões', sugestoes]
];

campos.forEach(([titulo, valor]) => {
    const paragrafo = document.createElement('p');

    paragrafo.textContent = `${titulo}: ${valor || 'Não informado'}`;

    resultado.appendChild(paragrafo);
});
