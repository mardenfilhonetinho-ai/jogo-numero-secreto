let numeroSecreto = gerarNumeroAleatorio();

function exibirTextoNaTela(tag) {
    let campo = document.querySelector (tag)
campo.innerHTML = texto
}

exibirTextoNaTela('h1', 'Jogo do numero secreto')
exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10')

function verificarChute() {
    let chute = document.querySelector('input').value
    console.log(numeroSecreto);
}

function gerarNumeroAleatorio() {
    return parseInt(Math.random() * 10 + 1);
}