// Rellena los precios de las ofertas (medalla y páginas de ofertas) desde precios.js
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-oferta-precio]").forEach(el => {
    el.textContent = OFERTAS[el.dataset.ofertaPrecio].precio + " €";
  });
  medallaTemporada();
});

// Medalla de temporada: alterna con la de la escapada romántica hasta la fecha indicada.
// Cada campaña tiene sus fechas (desde / hasta). Para una nueva basta con añadir otra entrada a CAMPANAS.
function medallaTemporada() {
  const INTERVALO = 3000;   // milisegundos entre un cambio y otro (3000 = 3 segundos)
  const PRECIO = "desde " + BONOS.uno.precio + " €";
  const CAMPANAS = [
    { desde: "2000-01-01", hasta: "2027-01-05", href: "bono-regalo.html", icono: "🎁",
      aria: "Regala un día de Reyes inolvidable: bono regalo " + PRECIO,
      linea1: "Regala un día de Reyes inolvidable", grande: PRECIO },
    { desde: "2027-01-06", hasta: "2027-02-14", href: "bono-regalo.html", icono: "💝",
      aria: "Regala un San Valentín inolvidable: bono regalo " + PRECIO,
      linea1: "Regala un San Valentín inolvidable", grande: PRECIO }
  ];
  const m = document.querySelector(".medalla");
  if (!m) return;
  const d = new Date();
  const hoy = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const activa = CAMPANAS.find(c => hoy >= c.desde && hoy <= c.hasta && !location.pathname.includes(c.href.replace(".html", "")));
  if (!activa) return;

  const st = document.createElement("style");
  st.textContent = ".medalla{transition:opacity .35s}.medalla.m-fade{opacity:0}" +
    ".medalla .m-ico{position:absolute;left:-20px;bottom:-14px;width:50px;height:50px;border-radius:50%;background:#7a1f2b;color:#fff;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.45);transform:rotate(-8deg);display:flex;align-items:center;justify-content:center;font-size:24px}" +
    ".medalla b.m-b2{font-size:.9rem;margin-top:.2rem;white-space:nowrap}";
  document.head.appendChild(st);

  const original = { href: m.getAttribute("href"), aria: m.getAttribute("aria-label"), html: m.innerHTML };
  const reyes = { href: activa.href, aria: activa.aria,
    html: '<span class="m-txt"><small>' + activa.linea1 + '</small><b class="m-b2">' + activa.grande + '</b></span><span class="m-ico" aria-hidden="true">' + activa.icono + '</span>' };
  let enReyes = false;
  function poner(est) {
    m.setAttribute("href", est.href); m.setAttribute("aria-label", est.aria); m.innerHTML = est.html;
    if (est === original) {
      const img = m.querySelector("img"); if (img) img.onerror = function () { this.remove(); };
    }
  }
  setInterval(() => {
    m.classList.add("m-fade");
    setTimeout(() => { enReyes = !enReyes; poner(enReyes ? reyes : original); m.classList.remove("m-fade"); }, 380);
  }, INTERVALO);
}
