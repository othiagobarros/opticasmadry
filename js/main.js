
/* =========================================
   ÓTICAS MADRY
   Funcionalidades principais do site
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

            alert("Por favor, selecione uma unidade válida.");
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
   4. ANO AUTOMÁTICO NO RODAPÉ
========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}
