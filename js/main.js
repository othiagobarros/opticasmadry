/* =========================================
   ÓTICAS MADRY
   Funcionalidades principais do site
   (js/main.js)

   O QUE TEM NESTE ARQUIVO:
   1. Menu mobile (abrir/fechar no celular)
   2. Data mínima do agendamento
   3. Formulário de agendamento -> WhatsApp
      (todos os campos obrigatórios, nome com
      sobrenome, máscara (61) 90000-0000 e
      mensagens de erro em português)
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
   Todos os campos são obrigatórios: nome
   (com sobrenome), WhatsApp do cliente,
   unidade, data preferida e período.
   Se faltar algo, mostra a mensagem em
   português embaixo do campo e NÃO abre
   o WhatsApp.
========================================= */

const appointmentForm = document.getElementById("appointment-form");
const nameInput = document.getElementById("client-name");
const phoneInput = document.getElementById("client-phone");
const unitSelect = document.getElementById("unit-select");
const timeSelect = document.getElementById("appointment-time");

// Mostra a mensagem de erro embaixo do campo e marca a borda vermelha
function mostrarErro(campo, mensagem) {

    const erro = document.getElementById(campo.id + "-error");

    campo.classList.add("is-invalid");
    campo.setAttribute("aria-invalid", "true");

    if (erro) {
        erro.textContent = mensagem;
        erro.classList.add("is-visible");
    }

}

// Limpa a mensagem de erro e a borda vermelha do campo
function limparErro(campo) {

    const erro = document.getElementById(campo.id + "-error");

    campo.classList.remove("is-invalid");
    campo.removeAttribute("aria-invalid");
    campo.setCustomValidity("");

    if (erro) {
        erro.textContent = "";
        erro.classList.remove("is-visible");
    }

}

/* -----------------------------------------
   3.0.1 NOME COM SOBRENOME
   Exige pelo menos duas palavras (nome +
   sobrenome), aceita nomes compostos e
   ignora espaços extras. Ex.: "Maria
   Silva" e "Maria de Souza" passam;
   só "Maria" não passa.
----------------------------------------- */

// Devolve o nome com espaços normalizados (sem espaços extras)
function normalizarNome(valor) {

    return valor.trim().replace(/\s+/g, " ");

}

// Confere se o nome tem nome + sobrenome
function nomeTemSobrenome(valor) {

    // Palavras só com letras (acentos e hífen são aceitos)
    const palavras = normalizarNome(valor)
        .split(" ")
        .filter(palavra => /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(palavra));

    if (palavras.length < 2) {
        return false;
    }

    const conectores = ["de", "da", "do", "das", "dos", "e"];

    // Palavras significativas: pelo menos 2 letras e sem ser conector.
    // Assim "Maria e Silva" e "Maria de Souza" passam normalmente.
    const significativas = palavras.filter(palavra => {
        const letras = palavra.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, "");
        return letras.length >= 2 && !conectores.includes(palavra.toLowerCase());
    });

    // Não aceita terminar em conector ("Maria de" ainda falta o sobrenome)
    const ultimaPalavra = palavras[palavras.length - 1].toLowerCase();

    return significativas.length >= 2 && !conectores.includes(ultimaPalavra);

}

/* -----------------------------------------
   3.0.2 MÁSCARA DO WHATSAPP
   Formata enquanto digita no padrão
   (61) 90000-0000: DDD entre parênteses,
   espaço, 5 dígitos, hífen, 4 dígitos.
   Aceita colar com ou sem formatação e
   com ou sem o DDI 55. Limite: 11 dígitos.
----------------------------------------- */

// Extrai só os dígitos, removendo o DDI 55 quando ele vem colado
function extrairDigitosTelefone(valor) {

    let digitos = valor.replace(/\D/g, "");

    // Colou com DDI (ex.: +55 61 90000-0000): remove o 55 do início
    if (digitos.length > 11 && digitos.startsWith("55")) {
        digitos = digitos.slice(2);
    }

    // Limita a 11 dígitos (DDD + celular com 9 dígitos)
    return digitos.slice(0, 11);

}

// Monta a máscara progressiva (61) 90000-0000 a partir dos dígitos
function formatarTelefone(digitos) {

    if (digitos.length === 0) {
        return "";
    }

    if (digitos.length <= 2) {
        return "(" + digitos;
    }

    if (digitos.length <= 7) {
        return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2);
    }

    return "(" + digitos.slice(0, 2) + ") " +
        digitos.slice(2, 7) + "-" + digitos.slice(7);

}

// Aplica a máscara a cada digitação, mantendo o cursor no lugar
if (phoneInput) {

    phoneInput.addEventListener("input", () => {

        // Conta quantos dígitos havia antes do cursor
        const cursor = phoneInput.selectionStart || 0;
        const digitosAntesDoCursor = extrairDigitosTelefone(
            phoneInput.value.slice(0, cursor)
        ).length;

        const digitos = extrairDigitosTelefone(phoneInput.value);
        phoneInput.value = formatarTelefone(digitos);

        // Reposiciona o cursor depois do mesmo número de dígitos
        let posicao = 0;
        let contados = 0;

        while (posicao < phoneInput.value.length && contados < digitosAntesDoCursor) {
            if (/\d/.test(phoneInput.value[posicao])) {
                contados++;
            }
            posicao++;
        }

        phoneInput.setSelectionRange(posicao, posicao);

        // Se já completou os 11 dígitos, some o erro
        if (digitos.length === 11) {
            limparErro(phoneInput);
        }

    });

    // Ao sair do campo, deixa o número já formatado
    phoneInput.addEventListener("blur", () => {
        phoneInput.value = formatarTelefone(
            extrairDigitosTelefone(phoneInput.value)
        );
    });

}

// Ao corrigir um campo, o erro dele some na hora
[nameInput, unitSelect, dateInput, timeSelect].forEach(campo => {

    if (!campo) {
        return;
    }

    campo.addEventListener("input", () => limparErro(campo));
    campo.addEventListener("change", () => limparErro(campo));

});

// Valida todos os campos; devolve o primeiro campo inválido (ou null)
function validarFormulario() {

    let primeiroInvalido = null;

    // Registra o erro do campo e guarda o primeiro para focar nele
    function registrarErro(campo, mensagem) {
        mostrarErro(campo, mensagem);
        if (!primeiroInvalido) {
            primeiroInvalido = campo;
        }
    }

    // Nome: obrigatório e com sobrenome
    if (!nomeTemSobrenome(nameInput.value)) {
        registrarErro(
            nameInput,
            "Digite seu nome e sobrenome (ex.: Maria Silva)."
        );
    } else {
        limparErro(nameInput);
    }

    // WhatsApp: obrigatório e completo (11 dígitos com DDD)
    const digitosTelefone = extrairDigitosTelefone(phoneInput.value);

    if (digitosTelefone.length !== 11 || digitosTelefone.startsWith("0")) {
        registrarErro(
            phoneInput,
            "Digite seu WhatsApp completo com DDD, no padrão (61) 90000-0000."
        );
    } else {
        limparErro(phoneInput);
    }

    // Unidade: obrigatória
    if (!unitSelect.value) {
        registrarErro(
            unitSelect,
            "Selecione a unidade onde quer fazer o exame."
        );
    } else {
        limparErro(unitSelect);
    }

    // Data preferida: obrigatória e a partir de hoje
    if (!dateInput.value) {
        registrarErro(
            dateInput,
            "Escolha a data preferida para o exame."
        );
    } else if (dateInput.min && dateInput.value < dateInput.min) {
        registrarErro(
            dateInput,
            "Escolha uma data a partir de hoje."
        );
    } else {
        limparErro(dateInput);
    }

    // Período: obrigatório
    if (!timeSelect.value) {
        registrarErro(
            timeSelect,
            "Selecione o período preferido (manhã, tarde ou a combinar)."
        );
    } else {
        limparErro(timeSelect);
    }

    return primeiroInvalido;

}

// Envio do formulário: só abre o WhatsApp se estiver tudo preenchido
if (appointmentForm) {

    appointmentForm.addEventListener("submit", event => {

        // Evita o envio tradicional do formulário
        event.preventDefault();

        // Valida todos os campos obrigatórios antes de qualquer envio
        const campoInvalido = validarFormulario();

        if (campoInvalido) {

            // Leva a pessoa até o primeiro campo que falta corrigir
            campoInvalido.focus();
            campoInvalido.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            // Sem abrir o WhatsApp enquanto faltar algo
            return;

        }

        // Captura os campos já validados e normalizados
        const nome = normalizarNome(nameInput.value);
        const telefone = formatarTelefone(
            extrairDigitosTelefone(phoneInput.value)
        );
        const unidadeId = unitSelect.value;
        const data = dateInput.value;
        const horario = timeSelect.value;

        // Deixa o campo do telefone exibindo a máscara final
        phoneInput.value = telefone;

        // Procura a unidade selecionada no cadastro unidades.js
        const unidadeSelecionada = unidades.find(unidade => {
            return unidade.id === Number(unidadeId);
        });

        // Verifica se a unidade existe
        if (!unidadeSelecionada) {

            mostrarErro(unitSelect, "Por favor, selecione uma unidade válida.");
            unitSelect.focus();
            return;

        }

        // Formata a data para o padrão brasileiro
        const dataFormatada = data.split("-").reverse().join("/");

        // Monta a mensagem que será enviada pelo WhatsApp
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
            // Limpa qualquer erro da unidade ao pré-selecionar pelo card
            limparErro(unitSelect);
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
