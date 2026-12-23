// La estrella y los regalos conservan los textos del proyecto.
(() => {
  const arbol = document.getElementById('arbol');
  const cuadro = document.getElementById('titulo')?.closest('dialog');
  if (!arbol || !cuadro || document.getElementById('estilo-sorpresas')) return;
  const css = document.createElement('link');
  css.id = 'estilo-sorpresas';
  css.rel = 'stylesheet';
  css.href = new URL('sorpresas.css', document.currentScript.src).href;
  document.head.append(css);

  const temas = {17:'verde',18:'marfil',19:'rojo',20:'estrella'};
  function elegir(evento) {
    if (evento.type === 'keydown' && !['Enter',' '].includes(evento.key)) return;
    const punto = evento.target.closest('.punto[data-id]');
    if (!punto) return;
    const tema = temas[punto.dataset.id];
    if (tema) cuadro.dataset.sorpresa = tema;
    else delete cuadro.dataset.sorpresa;
  }
  // Capturar antes de que script.js abra el cuadro. También sirve tras redibujar.
  arbol.addEventListener('click', elegir, true);
  arbol.addEventListener('keydown', elegir, true);
  cuadro.addEventListener('close', () => {
    if (!cuadro.open) delete cuadro.dataset.sorpresa;
  });
})();
