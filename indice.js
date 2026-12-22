// Marca no índice a seção que está sendo lida.
const itens = [...document.querySelectorAll(".indice a")];
const secoes = itens.map((a) => document.querySelector(a.getAttribute("href")));
function marcar() {
  let atual = 0;
  secoes.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 160) atual = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) atual = itens.length - 1;
  itens.forEach((a, i) => (i === atual ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
}
addEventListener("scroll", marcar, { passive: true });
marcar();
