// Guided tour ("Guía"), shared by index.html, templates.html and batch.html.
// Each page loads it with <script src="guia.js" data-page="doc|tpl|batch">. A button with [data-guia] opens it.
// It opens by itself on the first visit to each page (localStorage "shantal-guia-<page>"); ?guia=1 always opens it,
// ?guia=0 never does. Steps with opt:true are skipped when their element is not on screen (narrow layouts).
(() => {
  const PAGE = document.currentScript?.dataset.page || 'doc';
  const STEPS = {
    doc: [
      { t: 'Te damos la bienvenida', next: 'Empezar', back: 'Saltar',
        p: 'Con esta página creas el plan mensual de Shantal Yoga y lo descargas como archivo Word. En unos minutos te mostramos cada opción. Sal cuando quieras con la X o con Esc.' },
      { at: '#title', t: 'Título del documento',
        p: 'Escribe el título del plan, por ejemplo «Marzo 2027». El archivo Word y el PDF llevan este mismo nombre.' },
      { at: '.js-tpl', t: 'Ejercicios por sección',
        p: 'Hay un botón para cada parte de la clase. El número indica cuántos ejercicios guardados tiene esa parte. Pulsa uno para verlos todos.' },
      { at: '.js-tpl', t: 'Elegir con tarjetas',
        p: 'Se abre una ventana grande con tarjetas, cada una con su foto y el nombre completo. Un clic añade el ejercicio al documento y lo marca en azul; otro clic lo quita. Arriba cambias de sección y buscas por nombre, con o sin acentos; al elegir un ejercicio la búsqueda se borra sola. Al terminar, pulsa «Listo» o la X.' },
      { at: '#sheet', t: 'Siempre en orden',
        p: 'Cada ejercicio entra en su sección, y las secciones siguen siempre el orden de la clase: Toma de contacto, Parte dinámica, Āsanas y Prānāyama. Añádelos en el orden que quieras.' },
      { at: '.adders', t: 'Añadir a mano',
        p: '«Título de sección» abre una parte nueva, en negrita y subrayada. «Ejercicio con fotos» añade un ejercicio que no está entre los guardados.' },
      { at: '#blocks .blk.vezba, .adders', t: 'Fotos de un ejercicio',
        p: 'Al pasar el ratón por un ejercicio aparecen sus opciones: tamaño Pequeño, Mediano o Grande y «Añadir fotos». También puedes soltar fotos sobre la página o pegarlas con ⌘V. Arrastra una foto para cambiar su orden.' },
      { at: '#blocks .blk, .adders', t: 'Mover, cambiar y borrar',
        p: 'A la derecha de cada línea, las flechas la suben o la bajan y la X la borra. A la izquierda, un botón convierte un ejercicio en título de sección y al revés. Si borras algo por error, pulsa «Deshacer» en el aviso de abajo.' },
      { at: '#outline', opt: true, t: 'Esquema',
        p: 'Todo el documento de un vistazo. Un clic te lleva a esa línea. Arrastra un ejercicio para cambiarlo de sitio, o selecciónalo y usa Alt con las flechas.' },
      { at: '.stats', opt: true, t: 'Resumen',
        p: 'Cuántas secciones, ejercicios y fotos tiene el documento ahora mismo.' },
      { at: '.seg[aria-label="Calidad de las fotos"]', t: 'Calidad de las fotos',
        p: '«Más ligero» (150 dpi) da un archivo pequeño, ideal para correo y pantalla. «Para imprimir» (300 dpi) se ve más nítido en papel. Cada foto se reduce al tamaño exacto con el que aparece.' },
      { at: '.kv:has(#nPages)', opt: true, t: 'Páginas y tamaño',
        p: 'Los saltos de página de la vista previa coinciden con los del Word. Debajo ves el tamaño aproximado del archivo.' },
      { at: '.js-save', t: 'Descargar Word',
        p: 'Crea el archivo .docx y lo descarga. Atajo: ⌘S.' },
      { at: '.js-pdf', t: 'Guardar como PDF',
        p: 'Abre la ventana de impresión con las mismas páginas que el Word. Elige «Guardar como PDF». Atajo: ⌘P.' },
      { at: '.saved', opt: true, t: 'Se guarda solo',
        p: 'Todo lo que haces se guarda en este navegador, con las fotos. Si cierras la página, al volver lo encuentras igual. En otro ordenador o navegador no aparece.' },
      { at: '.js-new', t: 'Documento nuevo',
        p: 'Empieza un plan en blanco. Si lo pulsas sin querer, «Deshacer» recupera el anterior.' },
      { at: '.js-open', t: 'Abrir archivo Word',
        p: 'Abre un .docx creado aquí o un plan antiguo para seguir editándolo. También puedes soltar el archivo sobre la página. Atajo: ⌘O.' },
      { at: 'a.btn[href="batch.html"]', opt: true, t: 'Reducir muchos archivos',
        p: 'Otra página que reduce el tamaño de muchos archivos Word u OpenDocument a la vez.' },
      { at: '.tpl-manage', opt: true, t: 'Gestionar ejercicios',
        p: 'Otra página donde editas los ejercicios guardados: nombre, sección, tamaño y fotos.' },
      { t: 'Teclado',
        p: 'Enter añade un ejercicio debajo. Retroceso en una línea vacía la borra. Las flechas arriba y abajo cambian de línea. ⌘S descarga el Word, ⌘P guarda el PDF y ⌘O abre un archivo.' },
      { at: '[data-guia]', t: '¡Ya está!', next: 'Terminar',
        p: 'Abre esta guía otra vez cuando quieras con este botón.' },
    ],
    tpl: [
      { t: 'Ejercicios guardados', next: 'Empezar', back: 'Saltar',
        p: 'Aquí están todos los ejercicios de los planes anteriores. Te mostramos cómo buscarlos, editarlos y crear nuevos.' },
      { at: '#q', t: 'Buscar',
        p: 'Escribe parte del nombre. Los acentos y las mayúsculas no importan. La X borra la búsqueda, y al abrir un ejercicio se borra sola.' },
      { at: '#sec', t: 'Sección',
        p: 'Muestra solo los ejercicios de una parte de la clase.' },
      { at: '#list .tpl', t: 'Tarjeta de ejercicio',
        p: 'Cada tarjeta muestra las fotos, el nombre y cuántas veces se usó en los planes. Haz clic en ella para editarla.' },
      { at: '#list .tpl', t: 'Editar un ejercicio',
        p: 'En la ventana de edición cambias el nombre, la sección y el tamaño de las fotos. Suelta o pega fotos para añadirlas y arrástralas para cambiar el orden. «Eliminar ejercicio» lo borra, y «Deshacer» lo recupera.' },
      { at: '#newBtn', t: 'Nuevo ejercicio',
        p: 'Crea un ejercicio desde cero: nombre, sección y fotos.' },
      { at: '#exportBtn', t: 'Exportar',
        p: 'Guarda todos los ejercicios en un archivo .zip, como copia de seguridad o para llevarlos a otro ordenador.' },
      { at: '#importBtn', t: 'Importar',
        p: 'Carga un archivo .zip de ejercicios. Puedes reemplazar todos o añadirlos a los tuyos.' },
      { t: 'Siempre al día',
        p: 'Cuando se publica una lista nueva de ejercicios en la web, esta página la carga sola. Los cambios que hagas aquí valen hasta entonces.' },
      { at: '.back', t: 'Volver al documento',
        p: 'Vuelve a la página del documento. Allí los ejercicios aparecen en sus secciones.' },
      { at: '[data-guia]', t: '¡Ya está!', next: 'Terminar',
        p: 'Abre esta guía otra vez cuando quieras con este botón.' },
    ],
    batch: [
      { t: 'Reducir documentos', next: 'Empezar', back: 'Saltar',
        p: 'Esta página reduce el tamaño de muchos archivos Word (.docx) y OpenDocument (.odt), uno tras otro. Los originales nunca cambian.' },
      { at: '#drop', t: '1 · Añadir archivos',
        p: 'Suelta aquí archivos o una carpeta entera, o usa los botones. Los archivos ya terminados se saltan, incluso después de cerrar la página.' },
      { at: '.seg[aria-label="Calidad de las fotos"]', t: 'Calidad de las fotos',
        p: '«Equilibrada» da archivos más pequeños. «Alta calidad» mantiene las fotos más nítidas para imprimir.' },
      { at: '.folder', t: 'Dónde se guardan',
        p: 'En Chrome y Edge eliges una carpeta vacía y se conservan las subcarpetas. En otros navegadores cada archivo se descarga al terminar.' },
      { at: '#start', t: 'Empezar',
        p: 'Empieza a reducir los archivos. Puedes pausar tras el archivo actual. Si la página se cierra, al volver continúa donde se quedó.' },
      { at: '.progress-card', t: 'Progreso',
        p: 'Arriba ves el progreso total. Debajo, el archivo actual y el paso en el que está.' },
      { at: 'section:has(#files)', t: 'Lista de archivos',
        p: 'Cada archivo muestra su estado: en espera, trabajando, terminado o fallido. Puedes reintentar los fallidos o vaciar la lista.' },
      { at: '.back', t: 'Volver al documento',
        p: 'Vuelve a la página del documento.' },
      { at: '[data-guia]', t: '¡Ya está!', next: 'Terminar',
        p: 'Abre esta guía otra vez cuando quieras con este botón.' },
    ],
  }[PAGE];
  const DONE = 'shantal-guia-' + PAGE;
  const X = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';

  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const clamp = (v, a, b) => Math.min(Math.max(v, a), Math.max(a, b));
  const sheet = matchMedia('(max-width: 640px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[inert],[hidden]');
  };
  const find = sel => sel && [...document.querySelectorAll(sel)].find(visible);

  const root = document.createElement('div');
  root.className = 'gd gd-off';
  root.hidden = true;
  root.innerHTML = `<div class="gd-block"></div><div class="gd-hole gd-none"></div>
<div class="gd-card" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="gd-t" aria-describedby="gd-p">
  <i class="gd-arrow"></i>
  <button class="gd-x" type="button" aria-label="Cerrar la guía">${X}</button>
  <p class="gd-over">Guía <span class="gd-n"></span></p>
  <div class="gd-body"><h2 id="gd-t"></h2><p id="gd-p"></p></div>
  <div class="gd-prog" aria-hidden="true"><i></i></div>
  <div class="gd-nav"><button class="gd-back" type="button"></button><button class="gd-next" type="button"></button></div>
</div>`;
  document.body.append(root);
  const $ = s => root.querySelector(s);
  const card = $('.gd-card'), hole = $('.gd-hole'), block = $('.gd-block');
  const back = $('.gd-back'), next = $('.gd-next');
  let steps = STEPS, i = -1, open = false, returnTo = null, swapT = 0;

  function render(n) {
    const s = steps[n];
    i = n;
    $('#gd-t').textContent = s.t;
    $('#gd-p').textContent = s.p;
    $('.gd-n').textContent = `${n + 1} de ${steps.length}`;
    $('.gd-prog i').style.transform = `scaleX(${(n + 1) / steps.length})`;
    back.textContent = s.back || 'Atrás';
    next.textContent = s.next || 'Siguiente';
  }

  function place(animate) {
    const el = find(steps[i].at), W = innerWidth, H = innerHeight, pad = 6;
    root.classList.toggle('gd-still', !animate);
    const r = el && el.getBoundingClientRect();
    hole.classList.toggle('gd-none', !r);
    // Keep the hole inside the window, so a very tall element (the page) still shows its outline
    const hx = r ? Math.max(r.left - pad, 4) : W / 2, hy = r ? Math.max(r.top - pad, 4) : H / 2;
    const hw = r ? Math.min(r.right + pad, W - 4) - hx : 0, hh = r ? Math.min(r.bottom + pad, H - 4) - hy : 0;
    hole.style.translate = `${Math.round(hx)}px ${Math.round(hy)}px`;
    hole.style.width = Math.max(0, Math.round(hw)) + 'px';
    hole.style.height = Math.max(0, Math.round(hh)) + 'px';
    // Clicks reach the page only through the hole
    block.style.clipPath = r ? `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${hx}px ${hy}px, ${hx + hw}px ${hy}px, ${hx + hw}px ${hy + hh}px, ${hx}px ${hy + hh}px, ${hx}px ${hy}px)` : 'none';
    // Phones: a sheet at the bottom, or at the top when the element sits low (the fixed bar)
    if (sheet.matches) { card.dataset.side = r && r.top + r.height / 2 > H / 2 ? 'sheet-top' : 'sheet'; card.style.translate = ''; return; }
    const cw = card.offsetWidth, ch = card.offsetHeight, gap = 16;
    let side = 'center', x = (W - cw) / 2, y = (H - ch) / 2;
    if (r) {
      const room = { below: H - (hy + hh) - gap - 16, above: hy - gap - 16, right: W - (hx + hw) - gap - 16, left: hx - gap - 16 };
      side = room.below >= ch ? 'below' : room.above >= ch ? 'above' : room.right >= cw ? 'right' : room.left >= cw ? 'left' : 'center';
      if (side === 'below' || side === 'above') {
        x = clamp(hx + hw / 2 - cw / 2, 16, W - cw - 16);
        y = side === 'below' ? hy + hh + gap : hy - gap - ch;
        card.style.setProperty('--ax', Math.round(clamp(hx + hw / 2 - x, 22, cw - 22)) + 'px');
      } else if (side === 'right' || side === 'left') {
        x = side === 'right' ? hx + hw + gap : hx - gap - cw;
        y = clamp(hy + Math.min(hh, H) / 2 - ch / 2, 16, H - ch - 16);
        card.style.setProperty('--ay', Math.round(clamp(hy + Math.min(hh, H - hy) / 2 - y, 22, ch - 22)) + 'px');
      }
    }
    card.dataset.side = side;
    card.style.translate = `${Math.round(x)}px ${Math.round(y)}px`;
  }

  // Brings the step's element into view (also inside scrolling side panels); above the bottom sheet on phones
  function reveal() {
    const el = find(steps[i].at);
    if (!el) return;
    const room = innerHeight - (sheet.matches && el.getBoundingClientRect().top < innerHeight / 2 ? card.offsetHeight : 0);
    let r = el.getBoundingClientRect();
    if (r.top < 8 || r.bottom > room - 8) {
      el.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      r = el.getBoundingClientRect();
      if (r.height < room - 16 && (r.top < 8 || r.bottom > room - 8)) scrollTo({ top: scrollY + r.top - Math.min(120, room / 3), behavior: 'instant' });
    }
  }

  function go(n) {
    if (n < 0 || n >= steps.length) return close();
    clearTimeout(swapT);
    if (!open) {
      open = true;
      steps = STEPS.filter(s => !s.opt || find(s.at));
      returnTo = document.activeElement;
      render(n);
      root.hidden = false;
      card.classList.add('gd-pop');
      reveal();
      place(false);
      requestAnimationFrame(() => requestAnimationFrame(() => { root.classList.remove('gd-off', 'gd-still'); card.classList.remove('gd-pop'); }));
      card.focus({ preventScroll: true });
      return;
    }
    root.classList.add('gd-swap');
    swapT = setTimeout(() => {
      render(n);
      reveal();
      place(true);
      root.classList.remove('gd-swap');
      if (!card.contains(document.activeElement)) card.focus({ preventScroll: true });
    }, calm.matches ? 0 : 120);
  }

  function close() {
    if (!open) return;
    open = false;
    set(DONE, '1');
    root.classList.add('gd-off');
    setTimeout(() => { if (!open) root.hidden = true; }, 200);
    const to = returnTo && returnTo !== document.body && document.contains(returnTo) ? returnTo : find('[data-guia]');
    to?.focus({ preventScroll: true });
  }

  next.addEventListener('click', () => go(i + 1));
  back.addEventListener('click', () => go(i - 1));
  $('.gd-x').addEventListener('click', close);

  let raf = 0;
  const follow = () => { if (open && !raf) raf = requestAnimationFrame(() => { raf = 0; place(false); }); };
  addEventListener('scroll', follow, { passive: true, capture: true });
  addEventListener('resize', follow);

  document.addEventListener('keydown', e => {
    if (!open || document.querySelector('dialog[open]')) return;   // a page dialog opened through the hole has the keys
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (!card.contains(e.target) && e.target.closest('input,textarea,select,[contenteditable]')) return;   // typing on the page
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
    else if (e.key === 'Enter' && !e.target.closest('.gd-card button')) { e.preventDefault(); go(i + 1); }
    else if (e.key === 'Tab') {
      const f = [...card.querySelectorAll('button')], a = f[0], z = f[f.length - 1];
      if (!card.contains(document.activeElement)) { e.preventDefault(); a.focus(); }
      else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }, true);

  document.addEventListener('click', e => { if (e.target.closest('[data-guia]') && !open) go(0); });

  const q = new URLSearchParams(location.search).get('guia');
  if (q === '1' || (q !== '0' && !get(DONE))) setTimeout(() => { if (!open && !document.querySelector('dialog[open]')) go(0); }, 900);
})();
