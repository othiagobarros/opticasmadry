/* =========================================
   ÓTICAS MADRY
   Funcionalidades principais do site
   (js/main.js)

   O QUE TEM NESTE ARQUIVO:
   1. Menu mobile (abrir/fechar no celular)
   2. Data mínima do agendamento
   3. Formulário de agendamento -> WhatsApp
      3.1 Botões dos optometristas (pré-seleção
          da unidade no formulário)
   4. Ano automático no rodapé
   5. Mini álbum das categorias (lightbox)
      -> as fotos de cada álbum ficam na lista
         "albuns", logo no começo da seção 5
   6. Animação de entrada das seções ao rolar

   A faixa de marcas é só CSS (animação no
   css/style.css, seção 20) e as logos dela
   ficam no index.html, na "Faixa de marcas".
   Os telefones das lojas ficam em
   js/unidades.js.
========================================= */


/* =========================================
   1. MENU MOBILE
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

// Abre e fecha o menu no celular
if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const menuAberto = navigation.classList.toggle("active");

        // Atualiza o estado de acessibilidade
        menuToggle.setAttribute("aria-expanded", menuAberto);

    });

    // Fecha o menu ao clicar em algum link
    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    // Fecha o menu ao pressionar ESC
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* =========================================
   2. DATA MÍNIMA DO AGENDAMENTO
========================================= */

const dateInput = document.getElementById("appointment-date");

// Impede a seleção de datas anteriores ao dia atual
if (dateInput) {

    const hoje = new Date();

    // Monta a data no formato YYYY-MM-DD usando o horário local
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    dateInput.min = `${ano}-${mes}-${dia}`;

}


/* =========================================
   3. FORMULÁRIO DE AGENDAMENTO
========================================= */

const appointmentForm = document.getElementById("appointment-form");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", event => {

        // Evita o envio tradicional do formulário
        event.preventDefault();

        // Captura os campos preenchidos
        const nome = document.getElementById("client-name").value.trim();
        const telefone = document.getElementById("client-phone").value.trim();
        const unidadeId = document.getElementById("unit-select").value;
        const data = document.getElementById("appointment-date").value;
        const horario = document.getElementById("appointment-time").value;

        // Procura a unidade selecionada no cadastro unidades.js
        const unidadeSelecionada = unidades.find(unidade => {
            return unidade.id === Number(unidadeId);
        });

        // Verifica se a unidade existe
        if (!unidadeSelecionada) {

            const unitSelect = document.getElementById("unit-select");
            unitSelect.setCustomValidity("Por favor, selecione uma unidade válida.");
            unitSelect.reportValidity();
            unitSelect.addEventListener("change", () => unitSelect.setCustomValidity(""), { once: true });
            return;

        }

        // Formata a data para o padrão brasileiro
        const dataFormatada = data.split("-").reverse().join("/");

        // Monta a mensagem que será enviada pelo WhatsApp.
        // Para mudar o texto que chega na loja, editar aqui.
        const mensagem = `
Olá! Gostaria de solicitar um agendamento de exame de vista.

*Nome:* ${nome}
*Meu WhatsApp:* ${telefone}
*Unidade:* ${unidadeSelecionada.nome}
*Data preferida:* ${dataFormatada}
*Horário preferido:* ${horario}

Aguardo a confirmação da disponibilidade. Obrigado!
        `.trim();

        // Gera o link de WhatsApp da unidade escolhida
        const linkWhatsApp = gerarLinkWhatsApp(
            unidadeSelecionada,
            mensagem
        );

        // Abre o WhatsApp em uma nova aba
        window.open(linkWhatsApp, "_blank", "noopener,noreferrer");

    });

}


/* =========================================
   3.1 BOTÕES DOS OPTOMETRISTAS
   Hélio Gomes: data-unit="1" (Loja 1, Quadra
   205). Mércia Gomes: data-unit="2" (Loja 2,
   Quadra 109). Ao clicar, o formulário já
   fica com a unidade do card selecionada.
========================================= */

document.querySelectorAll("[data-optometrist-book]").forEach(function (botao) {

    botao.addEventListener("click", function () {

        var unidade = botao.getAttribute("data-unit");
        var unitSelect = document.getElementById("unit-select");

        if (unidade && unitSelect) {
            unitSelect.value = unidade;
            unitSelect.setCustomValidity("");
        }

    });

});


/* =========================================
   4. ANO AUTOMÁTICO NO RODAPÉ
========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   5. MINI ÁLBUM DAS CATEGORIAS (LIGHTBOX)
   Janela que abre ao clicar em "Ver mais"
   ou na foto de um card da vitrine.

   PARA TROCAR/ADICIONAR FOTOS:
   - Coloque o arquivo em
     assets/img/albuns/<categoria>/ e
     acrescente um item { src, alt } na lista
     "fotos" da categoria abaixo.
   - A capa do card é o <img> da categoria no
     index.html (seção 4), separada daqui.
   - O aviso "Prévia de modelos" fica no
     index.html (abaixo da vitrine e dentro
     da janela do álbum).
========================================= */

// Fotos de cada categoria do álbum.
// "titulo" é o nome que aparece no topo da janela.


var albuns = {

    femininos: {
        titulo: "Femininos",
        fotos: [
            { src: "assets/img/albuns/femininos/feminino-1.jpg", alt: "Modelo com armação feminina preta segurando a lente solar removível" },
            { src: "assets/img/albuns/femininos/feminino-2.jpg", alt: "Modelo sorrindo com óculos de sol feminino redondo" },
            { src: "assets/img/albuns/femininos/feminino-3.jpg", alt: "Modelo com armação feminina redonda segurando a lente solar removível" },
            { src: "assets/img/albuns/femininos/feminino-4.jpg", alt: "Modelo sorrindo com armação feminina preta" },
            { src: "assets/img/albuns/femininos/feminino-5.jpg", alt: "Modelo com armação feminina preta quadrada" },
            { src: "assets/img/albuns/femininos/feminino-6.jpg", alt: "Modelo com armação feminina quadrada translúcida" }
        ]
    },

    masculinos: {
        titulo: "Masculinos",
        fotos: [
            { src: "assets/img/albuns/masculinos/masculino-1.jpg", alt: "Óculos de sol masculinos pretos expostos na vitrine da loja" },
            { src: "assets/img/albuns/masculinos/masculino-2.jpg", alt: "Óculos de sol masculinos esportivos e redondos expostos na vitrine" },
            { src: "assets/img/albuns/masculinos/masculino-3.jpg", alt: "Óculos de sol masculinos aviador e quadrados expostos na vitrine" },
            { src: "assets/img/albuns/masculinos/masculino-4.jpg", alt: "Armações masculinas de grau em metal expostas na vitrine" },
            { src: "assets/img/albuns/masculinos/masculino-5.jpg", alt: "Cartaz com modelo masculino de armação de grau, com armações expostas à frente" },
            { src: "assets/img/albuns/masculinos/masculino-6.jpg", alt: "Armações masculinas pretas expostas na vitrine" },
            { src: "assets/img/albuns/masculinos/masculino-7.jpg", alt: "Armações masculinas pretas e vermelhas expostas na vitrine" }
        ]
    },

    infantil: {
        titulo: "Infantil",
        fotos: [
            { src: "assets/img/albuns/infantil/infantil-1.jpg", alt: "Menino de moletom vermelho de perfil com armação infantil redonda preta" },
            { src: "assets/img/albuns/infantil/infantil-2.jpg", alt: "Menino de moletom vermelho sorrindo com armação infantil transparente" },
            { src: "assets/img/albuns/infantil/infantil-3.jpg", alt: "Menino de moletom vermelho de perfil com armação infantil quadrada translúcida" },
            { src: "assets/img/albuns/infantil/infantil-4.jpg", alt: "Menino de moletom vermelho sorrindo com armação infantil quadrada preta" }
        ]
    },

    sol: {
        titulo: "Óculos de sol",
        fotos: [
            { src: "assets/img/albuns/sol/sol-1.jpg", alt: "Modelo com óculos de sol hexagonal de lente degradê" },
            { src: "assets/img/albuns/sol/sol-2.jpg", alt: "Modelo com óculos de sol hexagonal preto" },
            { src: "assets/img/albuns/sol/sol-3.jpg", alt: "Modelo com óculos de sol redondo dourado de lente espelhada" },
            { src: "assets/img/albuns/sol/sol-4.jpg", alt: "Modelo com óculos de sol aviador de lente degradê" },
            { src: "assets/img/albuns/sol/sol-5.jpg", alt: "Modelo com óculos de sol redondo tartaruga" },
            { src: "assets/img/albuns/sol/sol-6.jpg", alt: "Modelo com óculos de sol quadrado preto de lente degradê" },
            { src: "assets/img/albuns/sol/sol-7.jpg", alt: "Modelo sorrindo com óculos de sol redondo dourado" },
            { src: "assets/img/albuns/sol/sol-8.jpg", alt: "Modelo com óculos de sol quadrado preto" },
            { src: "assets/img/albuns/sol/sol-9.jpg", alt: "Modelo sorrindo com óculos de sol de armação transparente" },
            { src: "assets/img/albuns/sol/sol-10.jpg", alt: "Modelo com óculos de sol de armação transparente e camiseta da Óticas Madry" },
            { src: "assets/img/albuns/sol/sol-11.jpg", alt: "Mão segurando dois óculos de sol quadrados, tartaruga e preto" }
        ]
    }

};

// Lógica da janela do álbum (abrir, fechar, navegar).
// Fica isolada nesta função para não misturar com o resto.
(function () {

    // Elementos da janela do álbum (HTML no fim do index.html)
    var album = document.getElementById("album");
    if (!album) { return; }

    var titulo = document.getElementById("album-title");
    var contador = document.getElementById("album-counter");
    var fotoGrande = document.getElementById("album-photo");
    var vazio = document.getElementById("album-empty");
    var miniaturas = document.getElementById("album-thumbs");
    var botaoFechar = document.getElementById("album-close");
    var botaoAnterior = document.getElementById("album-prev");
    var botaoProxima = document.getElementById("album-next");
    var palco = document.getElementById("album-stage");

    var fotosAtuais = [];
    var indiceAtual = 0;
    var aberto = false;
    var ultimoFoco = null;

    // Mostra a foto do índice (dando a volta nas pontas)
    function mostrarFoto(indice) {

        if (!fotosAtuais.length) { return; }

        indiceAtual = (indice + fotosAtuais.length) % fotosAtuais.length;

        var foto = fotosAtuais[indiceAtual];

        fotoGrande.classList.add("is-switching");
        fotoGrande.src = foto.src;
        fotoGrande.alt = foto.alt;
        window.setTimeout(function () {
            fotoGrande.classList.remove("is-switching");
        }, 120);

        contador.textContent = (indiceAtual + 1) + " / " + fotosAtuais.length;

        miniaturas.querySelectorAll(".album-thumb").forEach(function (miniatura, i) {
            miniatura.classList.toggle("is-active", i === indiceAtual);
            miniatura.setAttribute("aria-current", i === indiceAtual ? "true" : "false");
        });

    }

    // Monta as miniaturas clicáveis do álbum aberto
    function montarMiniaturas() {

        miniaturas.innerHTML = "";

        fotosAtuais.forEach(function (foto, i) {

            var botao = document.createElement("button");
            botao.type = "button";
            botao.className = "album-thumb";
            botao.setAttribute("aria-label", "Ver foto " + (i + 1) + " de " + fotosAtuais.length);

            var img = document.createElement("img");
            img.src = foto.src;
            img.alt = "";
            img.loading = "lazy";

            botao.appendChild(img);
            botao.addEventListener("click", function () { mostrarFoto(i); });
            miniaturas.appendChild(botao);

        });

    }

    // Abre o álbum da categoria clicada (femininos, masculinos,
    // infantil ou sol), monta as miniaturas e mostra a 1ª foto.
    // "origem" é o botão clicado, para devolver o foco ao fechar.
    function abrirAlbum(chave, origem) {

        var dados = albuns[chave];
        if (!dados) { return; }

        fotosAtuais = dados.fotos;
        ultimoFoco = origem || document.activeElement;

        titulo.textContent = dados.titulo;

        var temFotos = fotosAtuais.length > 0;
        fotoGrande.hidden = !temFotos;
        botaoAnterior.hidden = !temFotos;
        botaoProxima.hidden = !temFotos;
        contador.hidden = !temFotos;
        miniaturas.hidden = !temFotos;
        vazio.hidden = temFotos;

        if (temFotos) {
            montarMiniaturas();
            mostrarFoto(0);
        }

        album.classList.add("is-open");
        album.setAttribute("aria-hidden", "false");
        document.body.classList.add("album-open");
        aberto = true;

        botaoFechar.focus();

    }

    // Fecha a janela do álbum e devolve o foco ao botão
    // que abriu (importante para quem navega por teclado).
    function fecharAlbum() {

        if (!aberto) { return; }

        album.classList.remove("is-open");
        album.setAttribute("aria-hidden", "true");
        document.body.classList.remove("album-open");
        aberto = false;

        if (ultimoFoco && ultimoFoco.focus) {
            ultimoFoco.focus();
        }

    }

    // "Ver mais" e foto do card abrem o álbum da categoria
    document.querySelectorAll("[data-album]").forEach(function (botao) {
        botao.addEventListener("click", function () {
            abrirAlbum(botao.dataset.album, botao);
        });
    });

    // Botão X fecha a janela
    botaoFechar.addEventListener("click", fecharAlbum);

    // Link do aviso: fecha o álbum e segue para as unidades
    var linkAviso = document.getElementById("album-note-link");
    if (linkAviso) {
        linkAviso.addEventListener("click", function () {
            fecharAlbum();
        });
    }
    // Setas de anterior/próxima foto
    botaoAnterior.addEventListener("click", function () { mostrarFoto(indiceAtual - 1); });
    botaoProxima.addEventListener("click", function () { mostrarFoto(indiceAtual + 1); });

    // Clique fora do painel fecha
    album.addEventListener("click", function (evento) {
        if (evento.target === album) { fecharAlbum(); }
    });

    // Teclado: Esc fecha, setas navegam, Tab fica dentro do álbum
    document.addEventListener("keydown", function (evento) {

        if (!aberto) { return; }

        if (evento.key === "Escape") {
            fecharAlbum();
        } else if (evento.key === "ArrowLeft") {
            mostrarFoto(indiceAtual - 1);
        } else if (evento.key === "ArrowRight") {
            mostrarFoto(indiceAtual + 1);
        } else if (evento.key === "Tab") {

            var focaveis = album.querySelectorAll("button:not([hidden]), a[href]");
            if (!focaveis.length) { return; }

            var primeiro = focaveis[0];
            var ultimo = focaveis[focaveis.length - 1];

            if (evento.shiftKey && document.activeElement === primeiro) {
                evento.preventDefault();
                ultimo.focus();
            } else if (!evento.shiftKey && document.activeElement === ultimo) {
                evento.preventDefault();
                primeiro.focus();
            }

        }

    });

    // Toque: deslizar para o lado troca de foto
    var toqueInicialX = null;

    palco.addEventListener("touchstart", function (evento) {
        toqueInicialX = evento.changedTouches[0].clientX;
    }, { passive: true });

    palco.addEventListener("touchend", function (evento) {

        if (toqueInicialX === null || fotosAtuais.length < 2) {
            toqueInicialX = null;
            return;
        }

        var deslocamento = evento.changedTouches[0].clientX - toqueInicialX;
        toqueInicialX = null;

        if (Math.abs(deslocamento) < 45) { return; }

        mostrarFoto(indiceAtual + (deslocamento < 0 ? 1 : -1));

    }, { passive: true });

})();


/* =========================================
   6. ANIMAÇÃO DE ENTRADA DAS SEÇÕES AO ROLAR
   Fade + subida leve com IntersectionObserver,
   escalonado nos cards. Sem JS ou com o
   aparelho pedindo movimento reduzido, o
   conteúdo já nasce visível (nada some).
   O visual da animação fica no css/style.css
   (classes .reveal / .is-visible).
========================================= */

(function () {

    var movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (movimentoReduzido || !("IntersectionObserver" in window)) {
        return;
    }

    var alvos = document.querySelectorAll(
        ".hero-text, .hero-image, .about-image, .about-text, " +
        ".section-heading, .collection-card, .benefit-card, " +
        ".optometrist-text, .optometrist-card, " +
        ".appointment-text, .appointment-form-container, " +
        ".store-card, .instagram-content"
    );

    // Escalonamento leve dentro de cada grade de cards
    document.querySelectorAll(".collection-card, .benefit-card, .store-card, .optometrist-card")
        .forEach(function (card, indice) {
            card.dataset.atraso = String((indice % 3) * 90);
        });

    alvos.forEach(function (alvo) {
        alvo.classList.add("reveal");
    });

    // Quem tem link ou formulário desliza sem ficar invisível
    document.querySelectorAll(
        ".about-text, .collection-card, .optometrist-text, .optometrist-card, .appointment-form-container, .store-card, .instagram-content"
    ).forEach(function (alvo) {
        alvo.classList.add("reveal--slide");
    });

    // Observa os elementos e revela cada um quando
    // ele entra na tela (com o atraso do escalonamento)
    var observador = new IntersectionObserver(function (entradas) {

        entradas.forEach(function (entrada) {

            if (!entrada.isIntersecting) {
                return;
            }

            var alvo = entrada.target;
            var atraso = Number(alvo.dataset.atraso || 0);

            window.setTimeout(function () {
                alvo.classList.add("is-visible");
            }, atraso);

            observador.unobserve(alvo);

        });

    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    alvos.forEach(function (alvo) {
        observador.observe(alvo);
    });

})();
