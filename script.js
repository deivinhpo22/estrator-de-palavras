const botaoMostraPalavras = document.querySelector('#botao-palavrachave');

botaoMostraPalavras.addEventListener('click', mostraPalavrasChave);

function mostraPalavrasChave() {
    const texto = document.querySelector('#entrada-de-texto').value;
    const campoResultado = document.querySelector('#resultado-palavrachave');
    const palavraschave = (texto)

    campoResultado.textContent = palavras.join(", ");
}

function processoTexto(texto) {
    let palavras = texto.split(/\P{L}+/u);
    return palavras;
}
