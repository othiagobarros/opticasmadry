
/* =========================================
   ÓTICAS MADRY
   Cadastro das unidades e contatos oficiais
========================================= */

// Dados das duas unidades da ótica
const unidades = [
    {
        id: 1,
        nome: "Loja 1",
        endereco: "Quadra 205, Conjunto 04, Recanto das Emas, DF, CEP 72610-504",
        telefone: "556136866855"
    },

    {
        id: 2,
        nome: "Loja 2",
        endereco: "Quadra 109, próxima ao Setor Hospitalar / Avenida Recanto das Emas, Brasília - DF, CEP 72621-102",
        telefone: "556133330261"
    }
];

// Instagram oficial da marca
const instagram = "https://www.instagram.com/opticasmadry/";

// Gera o link de WhatsApp da unidade escolhida
function gerarLinkWhatsApp(unidade, mensagem) {

    const texto = encodeURIComponent(mensagem);

    return `https://wa.me/${unidade.telefone}?text=${texto}`;
}
