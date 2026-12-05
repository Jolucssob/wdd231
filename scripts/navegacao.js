const botao = document.querySelector("#menu-toggle");
const elemento = document.querySelector("nav");
botao.addEventListener("click", function () {
    elemento.classList.toggle("aberto");
});