// Vídeo de YouTube: no se carga hasta que se pulsa (así la página no pesa).
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".yt-fac[data-yt]").forEach(b => {
    const abrir = () => {
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + b.dataset.yt + "?autoplay=1&rel=0&playsinline=1";
      f.title = "Vídeo de las cabañas para 6 personas en Ézaro";
      f.allow = "autoplay; encrypted-media; picture-in-picture";
      f.allowFullscreen = true;
      b.innerHTML = "";
      b.appendChild(f);
    };
    b.addEventListener("click", abrir, { once: true });
    b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); } }, { once: true });
  });
});

