/*
 * Bloque común "Otras webs de ZonaPeligros".
 *
 * Es el ÚNICO sitio donde está el listado de webs. Lo cargan las 4 webs
 * (zonapeligros.com, cesta., ruta. y aula.) desde
 * https://zonapeligros.com/assets/otras-webs.js
 *
 * Uso en cualquier web:
 *   <script src="https://zonapeligros.com/assets/otras-webs.js?v=1" defer></script>
 *   <zp-otras-webs actual="cesta"></zp-otras-webs>
 *
 * El atributo "actual" oculta la web en la que estás (zonapeligros, cesta,
 * ruta o aula). Los colores salen del pie de cada web (currentColor), así
 * que vale para fondo claro y oscuro. Si cambias este archivo, sube el
 * número de "?v=" en las webs o purga la caché de Cloudflare.
 */
(function () {
  var WEBS = [
    { id: 'cesta', nombre: 'Mi Mejor Cesta', texto: 'Compara precios del súper y ahorra', url: 'https://cesta.zonapeligros.com' },
    { id: 'ruta', nombre: 'Mi Mejor Ruta', texto: 'Rutas de senderismo, bici, moto y 4x4 por España', url: 'https://ruta.zonapeligros.com' },
    { id: 'aula', nombre: 'Mi Aula de Oposiciones', texto: 'Prepara tu oposición con método', url: 'https://aula.zonapeligros.com' },
    { id: 'zonapeligros', nombre: 'ZonaPeligros Tech', texto: 'Consultoría en datos, BI e IA', url: 'https://zonapeligros.com' }
  ];
  var LINKEDIN = 'https://www.linkedin.com/in/gpeligros';

  if (!window.customElements || customElements.get('zp-otras-webs')) return;

  var CSS =
    ':host{display:block;color:inherit;font:inherit;text-align:inherit;margin:28px 0}' +
    '.titulo{font-size:.95em;font-weight:700;margin:0 0 12px;opacity:.9}' +
    '.lista{list-style:none;margin:0;padding:0;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}' +
    'a{display:block;height:100%;box-sizing:border-box;padding:10px 14px;border:1px solid currentColor;border-radius:8px;color:inherit;text-decoration:none;opacity:.85;transition:opacity .15s}' +
    'a:hover,a:focus-visible{opacity:1;text-decoration:underline}' +
    '.nombre{display:block;font-weight:700;font-size:.95em}' +
    '.texto{display:block;font-size:.85em;opacity:.8}' +
    '.pie{margin:12px 0 0;font-size:.85em;opacity:.85}' +
    '.pie a{display:inline;border:0;padding:0;opacity:1;text-decoration:underline}';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  customElements.define('zp-otras-webs', class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      var actual = (this.getAttribute('actual') || '').toLowerCase();
      var items = WEBS.filter(function (w) { return w.id !== actual; }).map(function (w) {
        return '<li><a href="' + w.url + '" rel="noopener"><span class="nombre">' + esc(w.nombre) +
          '</span><span class="texto">' + esc(w.texto) + '</span></a></li>';
      }).join('');
      var raiz = this.attachShadow({ mode: 'open' });
      raiz.innerHTML =
        '<style>' + CSS + '</style>' +
        '<nav aria-label="Otras webs de ZonaPeligros">' +
        '<p class="titulo">Otras webs de ZonaPeligros</p>' +
        '<ul class="lista">' + items + '</ul>' +
        '<p class="pie">Un proyecto de David González Peligros · ' +
        '<a href="https://zonapeligros.com">zonapeligros.com</a> · ' +
        '<a href="' + LINKEDIN + '" target="_blank" rel="noopener">LinkedIn</a></p>' +
        '</nav>';
    }
  });
})();
