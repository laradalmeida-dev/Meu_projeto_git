function iniciarDesafio() {
    let pontuacao = 0;
    const record = 250;
    let contadorTentativas = 0;
    let historicoTentativas = [];
    const numeroTentativas = 5;

    while (pontuacao !== record) {
        contadorTentativas++;

        if (contadorTentativas === numeroTentativas) {
            alert("Suas chances acabaram! Tente novamente.");
            break;
        }
fdhnb rfvv
        let inputUsuario = prompt(
            "Bem-vindo ao verificador de pontuação 'Record Supremo'!\n" +
            "Essa é sua " + contadorTentativas + "ª tentativa.\n" +
            "Pontuações anteriores: " + (historicoTentativas.length ? historicoTentativas.join(", ") : "Nenhuma") +
            "\nDigite a sua pontuação:"
        );

        pontuacao = Number(inputUsuario);
        historicoTentativas.push(pontuacao);

        if (pontuacao < record) {
            alert("Você ainda não alcançou o recorde. Tente novamente e boa sorte!");
        } else if (pontuacao >= record) {
            alert("Parabéns! Você atingiu o recorde!");
            break;
        }
    }

    const maiorPontuacao = Math.max(...historicoTentativas);
    alert(
        " Fim do jogo!\nHistórico de pontuações: " +
        historicoTentativas.join(", ") +
        "\nMaior pontuação: " + maiorPontuacao
    );

    document.getElementById("resultadoFinal").textContent =
        "Histórico: " + historicoTentativas.join(", ") +
        " | Maior pontuação: " + maiorPontuacao;
}

//  Este trecho faz o botão funcionar
document.getElementById("btnIniciar").addEventListener("click", iniciarDesafio);