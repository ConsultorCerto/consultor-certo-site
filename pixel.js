/* Pixel da Meta (anúncios do Facebook e Instagram) – Consultor Certo
   Só carrega depois que a pessoa toca em "Aceitar". Não envia nome, idades, cidade nem mensagens. */
(function () {
  "use strict";
  var ID = "1215187401966016", CHAVE = "cc-anuncios", escolha = null;
  try { escolha = localStorage.getItem(CHAVE); } catch (_) {}

  function ligar() {
    if (window.fbq) return;
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    window._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    var s = document.createElement("script");
    s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    fbq("set", "autoConfig", false, ID); // sem coleta automática de botões e formulários
    fbq("init", ID);
    fbq("track", "PageView");
  }
  function guardar(v) { try { localStorage.setItem(CHAVE, v); } catch (_) {} }

  function aviso() {
    if (document.getElementById("cc-aviso")) return;
    var d = document.createElement("div");
    d.id = "cc-aviso"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "Aviso de cookies");
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#0c1838;border:1px solid #dfe4f0;border-radius:14px;padding:14px 16px;box-shadow:0 12px 34px rgba(12,24,56,.28);font:400 14px/1.45 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif";
    var b = "flex:1;min-height:44px;border-radius:999px;font:600 15px/1 inherit;font-family:inherit;cursor:pointer;border:1px solid #1f56d6;";
    d.innerHTML = 'Posso usar o Pixel da Meta para medir meus anúncios? Seu nome, idades e mensagens não são enviados. <a href="/politica-de-privacidade" style="color:#1f56d6">Saiba mais</a>' +
      '<div style="display:flex;gap:10px;margin-top:10px"><button type="button" data-v="nao" style="' + b + 'background:#fff;color:#1f56d6">Recusar</button><button type="button" data-v="sim" style="' + b + 'background:#1f56d6;color:#fff">Aceitar</button></div>';
    d.addEventListener("click", function (e) {
      var v = e.target.getAttribute("data-v"); if (!v) return;
      var antes = escolha; escolha = v; guardar(v); d.remove();
      if (v === "sim") ligar(); else if (antes === "sim") location.reload();
    });
    document.body.appendChild(d);
  }
  function iniciar() {
    if (!escolha) aviso();
    var t = document.getElementById("cc-mudar"); if (t) t.addEventListener("click", aviso);
  }
  if (escolha === "sim") ligar();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
