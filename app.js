function sortear() {
    let listaDeNumerosSorteados = [];
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);
    
    //Validação de entrada
    if (isNaN(quantidade) || isNaN(de) || isNaN(ate) || de > ate || quantidade <= 0){
        document.getElementById('resultado').innerHTML = `<label class="texto_paragrafo">Por favor, insira valores válidos.</label>`;
        return;
    }

    for (let i = 0; i < quantidade; i++) {
        numeroSorteado = gerarNumeroAleatorio(de, ate);

        while(listaDeNumerosSorteados.includes(numeroSorteado)) {
            numeroSorteado = gerarNumeroAleatorio(de, ate);
        }

        listaDeNumerosSorteados.push(numeroSorteado);
    }

    let elementoResultado = document.getElementById('resultado');
    elementoResultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${listaDeNumerosSorteados}</label>`;

    alterarStatusBotao();
}

function gerarNumeroAleatorio(max, min) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatusBotao() {
    let botaoReiniciar =  document.getElementById('btn-reiniciar');
    if (botaoReiniciar.classList.contains('container__botao-desabilitado')) {
        botaoReiniciar.classList.remove('container__botao-desabilitado');
        botaoReiniciar.classList.add('container__botao');
    } else {
        botaoReiniciar.classList.remove('container__botao');
        botaoReiniciar.classList.add('container__botao-desabilitado');
    }
}

function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterarStatusBotao();
}
    
