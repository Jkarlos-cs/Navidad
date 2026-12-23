// El árbol sigue leyendo las frases de Js/textos.js.
(() => {
  const titulo = document.getElementById('titulo');
  const panel = titulo?.closest('dialog');
  if (!panel || document.getElementById('estilo-discos')) return;
  const estilo = document.createElement('link');
  estilo.id = 'estilo-discos';
  estilo.rel = 'stylesheet';
  estilo.href = new URL('tarjetas.css', document.currentScript.src).href;
  document.head.append(estilo);
  const discos = new Map([
    ['Querido','querido'], ['Carmesí','carmesi'],
    ['Alba','alba'], ['Giallo','giallo']
  ]);
  function personalizar() {
    const disco = discos.get(titulo.textContent.trim());
    if (disco) panel.dataset.disco = disco;
    else delete panel.dataset.disco;
  }
  new MutationObserver(personalizar).observe(titulo, {
    childList:true, characterData:true, subtree:true
  });
  personalizar();
})();
