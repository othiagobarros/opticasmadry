/* =========================================
   ÓTICAS MADRY
   Cadastro das unidades e contatos oficiais
   (js/unidades.js)

   É AQUI que o formulário de agendamento
   busca o WhatsApp de cada loja.
   Se um número ou endereço mudar, atualizar:
   1) neste arquivo (telefone/endereco abaixo);
   2) no index.html, seção 7 "Localização"
      (texto do endereço e links wa.me).
========================================= */

// Dados das duas unidades da ótica.
// Campos de cada unidade:
//   id ....... número usado no formulário e nos
//              botões dos optometristas (data-unit).
//              Não repetir nem trocar a ordem.
//   nome ..... como a loja aparece na mensagem
//              de WhatsApp do agendamento.
//   endereco . endereço completo da unidade.
//   telefone . WhatsApp só com números, com
//              código do país (55) e DDD (61),
//              sem espaços nem traços.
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

// Instagram oficial da marca (também aparece
// na seção 8 e no rodapé do index.html)
const instagram = "https://www.instagram.com/opticasmadry/";

// Gera o link de WhatsApp da unidade escolhida,
// já com a mensagem do agendamento preenchida.
// Usada pelo formulário em js/main.js (seção 3).
function gerarLinkWhatsApp(unidade, mensagem) {

    const texto = encodeURIComponent(mensagem);

    return `https://wa.me/${unidade.telefone}?text=${texto}`;
}
