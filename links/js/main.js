/* ==========================================================
   SCRIPT — PÁGINA DE LINKS ÓTICAS MADRY
   Única função: enquanto o botão "Ver o site completo"
   estiver com href="#" (link final ainda não definido),
   mostrar um aviso simpático em vez de não fazer nada.
   Quando o link real for colocado, este aviso some sozinho.
   ========================================================== */
(function () {
  var linkSite = document.getElementById("link-site");
  var aviso = document.getElementById("aviso");
  var temporizador = null;

  linkSite.addEventListener("click", function (evento) {
    // Se o href ainda for "#", bloqueia o clique e mostra o aviso
    if (linkSite.getAttribute("href") === "#") {
      evento.preventDefault();
      aviso.classList.add("visivel");
      clearTimeout(temporizador);
      temporizador = setTimeout(function () {
        aviso.classList.remove("visivel");
      }, 3400);
    }
  });
})();
