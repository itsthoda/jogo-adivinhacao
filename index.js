let numeroSecreto = Math.floor(Math.random() * 100) + 1;

const maxTentativas = 10;
let tentativas = 0;

const botaoChutar = document.getElementById("botaoChutar");
const inputPalpite = document.getElementById("palpite");

const mensagem = document.getElementById("mensagem");
const tentativasRestantes = document.getElementById("tentativasRestantes");

tentativasRestantes.textContent = `Tentativas restantes: ${maxTentativas - tentativas}`;

botaoChutar.addEventListener("click", function() {
    const palpite = parseInt(inputPalpite.value);

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Por favor, digite um número válido entre 1 e 100.";
        return;
    }

    tentativas++;

    if (palpite === numeroSecreto) {
        mensagem.textContent = `🎉 Parabéns! Você acertou o número ${numeroSecreto}!`;
        botaoChutar.disabled = true;
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior!";
    } else {
        mensagem.textContent = "O número secreto é menor!";
    }

    tentativasRestantes.textContent = `Tentativas restantes: ${maxTentativas - tentativas}`;

    if (tentativas >= maxTentativas && palpite !== numeroSecreto) {
        mensagem.textContent = `💥 Você perdeu! O número secreto era ${numeroSecreto}.`;
        botaoChutar.disabled = true;
    }

    inputPalpite.value = "";
    inputPalpite.focus();
});
