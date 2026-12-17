(function () {
  const enPaginas = window.location.pathname.includes("/paginas/");
  const raiz = enPaginas ? "../" : "";
  const carpeta = enPaginas ? "" : "paginas/";

  const enlaces = [
    ["Inicio", raiz + "index.html"],
    ["Calendario", carpeta + "calendario.html"],
    ["Tablero", carpeta + "tablero.html"],
    ["Competir", carpeta + "competir.html"],
    ["Juegos", raiz + "index.html#juegos"],
    ["Contacto", raiz + "index.html#contacto"]
  ];

  const forma = "clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);";

  const barra = document.createElement("div");
  barra.innerHTML = `
    <nav class="flex items-center justify-between px-6 py-4 bg-neutral-900 border-b border-neutral-800">
      <a href="${raiz}index.html" class="flex items-center gap-3 font-extrabold tracking-wide">
        <span>Rio Cuarto Fighting</span>
      </a>
      <button id="abrirMenu" aria-label="Abrir menú" class="px-4 py-2 bg-orange-600 hover:bg-orange-500 font-bold uppercase tracking-wider text-sm transition" style="${forma}">Menú</button>
    </nav>

    <div id="fondoMenu" class="fixed inset-0 bg-black/70 opacity-0 pointer-events-none transition-opacity duration-300 z-40"></div>

    <aside id="panelMenu" class="fixed top-0 right-0 h-full w-72 max-w-full bg-neutral-900 border-l-4 border-orange-600 translate-x-full transition-transform duration-300 z-50 p-6 flex flex-col gap-3">
      <button id="cerrarMenu" aria-label="Cerrar menú" class="self-end mb-4 text-neutral-400 hover:text-white text-2xl leading-none">×</button>
      ${enlaces.map(([texto, url]) => `
        <a href="${url}" class="px-5 py-3 bg-neutral-800 text-neutral-200 font-bold uppercase tracking-wider text-sm transition hover:translate-x-1 hover:bg-orange-600 hover:text-white" style="${forma}">${texto}</a>`).join("")}
    </aside>`;

  const destino = document.getElementById("menu");
  destino.replaceWith(...barra.childNodes);

  const panel = document.getElementById("panelMenu");
  const fondo = document.getElementById("fondoMenu");

  function abrir() {
    panel.classList.remove("translate-x-full");
    fondo.classList.remove("opacity-0", "pointer-events-none");
  }
  function cerrar() {
    panel.classList.add("translate-x-full");
    fondo.classList.add("opacity-0", "pointer-events-none");
  }

  document.getElementById("abrirMenu").addEventListener("click", abrir);
  document.getElementById("cerrarMenu").addEventListener("click", cerrar);
  fondo.addEventListener("click", cerrar);
  panel.querySelectorAll("a").forEach(a => a.addEventListener("click", cerrar));
  document.addEventListener("keydown", e => { if (e.key === "Escape") cerrar(); });
})();