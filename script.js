const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function(event) {
        const destino = document.querySelector(this.getAttribute("href"));

        if (!destino) return;

        event.preventDefault();

        const inicio = window.scrollY;
        const final = destino.getBoundingClientRect().top + inicio;
        const distancia = final - inicio;
        const duracao = 1500;
        let tempoInicial = null;

        function animacao(tempoAtual) {
            if (tempoInicial === null) {
                tempoInicial = tempoAtual;
            }

            const tempo = tempoAtual - tempoInicial;
            const progresso = Math.min(tempo / duracao, 1);
            const suavidade = progresso * progresso * (3 - 2 * progresso);

            window.scrollTo(0, inicio + distancia * suavidade);

            if (progresso < 1) {
                requestAnimationFrame(animacao);
            }
        }

        requestAnimationFrame(animacao);
    });
});