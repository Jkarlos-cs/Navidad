(() => {
  // Agrega una línea por foto. La fecha y el texto son opcionales.
  const fotos = [
    { archivo: "foto1.jpeg", 
      texto: "Nuestra primera reu. Aquí comenzó todo :'v", 
      fecha: "" },
    // { archivo: "fo1to2.jpg", texto: "Nuestra segunda reunión", fecha: "" },
    // { archivo: "foto3.jpg", texto: "Cantando juntos", fecha: "" },
    
    {
        archivo: "foto2.jpeg",
        texto: "La foto antes del concierto. Todavía teníamos voz y estabilidad emocional xd (foto en 4K)",
        fecha: ""
    },
    
    {
        archivo: "foto2.1.jpeg",
        texto: "Esperando al PP",
        fecha: ""
    },
     
    {
        archivo: "foto2.2.jpeg",
        texto: "Tanto esperar al PP para casi desmayarme cuando apareció :'v",
        fecha: ""
    },

    {
        archivo: "foto2.3.jpeg",
        texto: "Los cuatro migajeros supremos xd",
        fecha: ""
    },
    {
        archivo: "foto2.4.jpeg",
        texto: "El techo parecía un cielo lleno de estrellas… se veía muy bonito:'v",
        fecha: ""
    },

    {
        archivo: "foto3.jpeg",
        texto: "La gente pensaba que pertenecíamos a alguna religión, testigos del pp",
        fecha: ""
    },
    
    {
        archivo: "foto4.jpeg",
        texto: "Foto oficial en la playa. Primera convención de los Testigos del PP :v",
        fecha: ""
    },
    
    {
        archivo: "foto4.1.jpeg",
        texto: "Una de las tantas reus en Sacsayhuamán. Ya deberían darnos un terreno ahí xd",
        fecha: ""
    },
    
    {
        archivo: "foto5.jpeg",
        texto: "¡Por fin llegaron las poleras! Ya teníamos hasta uniforme oficial",
        fecha: ""
    },
    
    {
        archivo: "foto6.jpeg",
        texto: "Posando estratégicamente para que se vea el logo de José Madero",
        fecha: ""
    },
    
    {
        archivo: "foto7.jpeg",
        texto: "Uno de nuestros primeros pícnics maderistas",
        fecha: ""
    },
    
    {
        archivo: "foto8.jpeg",
        texto: "Una reu por el centro",
        fecha: ""
    },
    
    {
        archivo: "foto9.jpeg",
        texto: "Aquí ya aparecieron más músicos. Poco faltaba para formar PXNDX",
        fecha: ""
    },
    
    {
        archivo: "foto10.jpeg",
        texto: "Celebrando el cumpleaños del PP. El único ausente fue el cumpleañero",
        fecha: ""
    },
    
    {
        archivo: "foto11.jpeg",
        texto: "El hermano James poniéndose meloso con el PP. Lo que hace el alcohol :u",
        fecha: ""
    },
    
    {
        archivo: "foto12.jpeg",
        texto: "Karaokeada maderista. Mucho sentimiento, poca afinación",
        fecha: ""
    },
    
    {
        archivo: "foto13.jpeg",
        texto: "Trekking maderista, Qué ganas de volver a subir cerros escuchando al PP",
        fecha: ""
    },
    
    {
        archivo: "foto13.1.jpeg",
        texto: "Jugando UNO después de una caminata cortita",
        fecha: ""
    },
    
    {
        archivo: "foto14.jpeg",
        texto: "Otra reu en el bosque de eucaliptos, nuestra segunda sede oficial",
        fecha: ""
    },
    
    {
        archivo: "foto15.jpeg",
        texto: "La reu de colores",
        fecha: ""
    },
    
    {
        archivo: "foto16.jpeg",
        texto: "Campamento en casa de la hermana Yuly",
        fecha: ""
    },
    
    {
        archivo: "foto17.jpeg",
        texto: "Nuevamente en el bosque de eucaliptos. A estas alturas, los árboles ya se sabían las canciones del PP :'v",
        fecha: ""
    },
    
    {
        archivo: "foto18.jpeg",
        texto: "Noche de brujas en la casa maderista",
        fecha: ""
    },
    
    {
        archivo: "foto19.jpeg",
        texto: "Chocolatada maderista y última reu del año. Esta vez me tocó faltar, pero qué bonito haber coincidido con todos ustedes. Por más reus y menos ausencias en 2027 :'v PP VEN AL CUSCO!!",
        fecha: ""
    },
    
   
    
  ];

  const logo = document.querySelector('.floating-logo');
  if (!logo || document.getElementById('album-club')) return;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'Galeria/album.css';
  document.head.append(css);
  const panel = document.createElement('dialog');
  panel.id = 'album-club';
  panel.setAttribute('aria-labelledby','nombre-album');
  panel.innerHTML = `
    <section>
      <button class="salir" type="button" aria-label="Cerrar álbum">×</button>
     
<h2 id="nombre-album">Nuestros recuerdos maderistas</h2>

<figure>

    <!-- Descripción y fecha -->
    <figcaption></figcaption>

    <!-- Fotografía -->
    <img draggable="false" alt="">

    <!-- Video -->
    <video controls playsinline preload="metadata" hidden></video>

    <p class="aviso" role="alert" hidden></p>

</figure>

      <div class="controles">
        <button type="button" aria-label="Foto anterior">←</button>
        <output aria-live="polite"></output>
        <button type="button" aria-label="Foto siguiente">→</button>
      </div>
    </section>`;
  document.body.append(panel);
  const el = selector => panel.querySelector(selector);
  const foto = el('img');
  const video = el('video');
  const aviso = el('.aviso');
  const [atras, adelante] = panel.querySelectorAll('.controles button');
  let indice = 0;

  // Las fotos nuevas siguen funcionando con su ruta original.
  const optimizadas = new Set(['foto1.jpeg', 'foto10.jpeg', 'foto11.jpeg', 'foto12.jpeg', 'foto13.1.jpeg', 'foto13.jpeg', 'foto14.jpeg', 'foto15.jpeg', 'foto16.jpeg', 'foto17.jpeg', 'foto18.jpeg', 'foto19.jpeg', 'foto2.1.jpeg', 'foto2.2.jpeg', 'foto2.3.jpeg', 'foto2.4.jpeg', 'foto2.jpeg', 'foto3.jpeg', 'foto4.1.jpeg', 'foto4.jpeg', 'foto5.jpeg', 'foto6.jpeg', 'foto7.jpeg', 'foto8.jpeg', 'foto9.jpeg']);
  function rutaFoto(nombre) {
    return optimizadas.has(nombre)
      ? 'Galeria/Img/WebP/' + encodeURIComponent(nombre.replace(/\.jpeg$/i, '.webp'))
      : 'Galeria/Img/Recuerdos/' + encodeURIComponent(nombre);
  }
  const anticipo = new Image();
  anticipo.fetchPriority = 'low';
  function anticipar(posicion) {
    if (navigator.connection?.saveData) return;
    const nombre = fotos[posicion % fotos.length].archivo;
    if (optimizadas.has(nombre)) anticipo.src = rutaFoto(nombre);
  }
  function iniciarPrecarga() {
    if (!panel.open && !foto.hasAttribute('src')) anticipar(0);
  }
  if (document.readyState === 'complete') iniciarPrecarga();
  else window.addEventListener('load', iniciarPrecarga, {once:true});

  function mostrar(numero) {

    indice = (numero + fotos.length) % fotos.length;

    const item = fotos[indice];

    const ruta = 'Galeria/Img/Recuerdos/' +
                 encodeURIComponent(item.archivo);

    // Detectar automáticamente si es un video
    const esVideo = /\.(mp4|webm|m4v)$/i.test(item.archivo);

    aviso.hidden = true;

    // Detener el video anterior
    video.pause();
    video.removeAttribute('src');
    video.load();

    if (esVideo) {

        // Mostrar video
        foto.hidden = true;
        video.hidden = false;
        video.src = ruta;

    } else {

        // Mostrar fotografía
        video.hidden = true;
        foto.hidden = false;

        foto.alt = item.texto || 'Reunión maderista';
        foto.dataset.original = ruta;
        foto.src = rutaFoto(item.archivo);
    }

    // Mostrar descripción y fecha
    el('figcaption').textContent =
        [item.fecha, item.texto].filter(Boolean).join(' · ');

    // Contador de recuerdos
    el('output').textContent =
        (indice + 1) + ' / ' + fotos.length;

    atras.hidden = adelante.hidden = fotos.length < 2;
}

  foto.onerror = () => {
    if (!video.hidden) return;
    if (foto.getAttribute('src') !== foto.dataset.original) {
      foto.src = foto.dataset.original;
      return;
    }
    foto.hidden = true;
    aviso.textContent = 'No se pudo abrir ' + fotos[indice].archivo + '. Revisa el nombre y la extensión.';
    aviso.hidden = false;
  };
  foto.onload = () => {
    if (!panel.open || !video.hidden) return;
    anticipar(indice + 1);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      foto.animate([{opacity:.4},{opacity:1}],{duration:260});
  };
  logo.style.pointerEvents = 'auto';
  logo.style.cursor = 'pointer';
  logo.tabIndex = 0;
  logo.setAttribute('role','button');
  logo.setAttribute('aria-label','Abrir recuerdos maderistas');
  logo.setAttribute('aria-haspopup','dialog');
  logo.title = 'Ver recuerdos maderistas';
  function abrirAlbum() {
    mostrar(0);
    panel.showModal();
    panel.scrollTop = 0;
  }
  logo.addEventListener('click', abrirAlbum);
  logo.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      abrirAlbum();
    }
  });
  el('.salir').onclick = () => panel.close();
  // Detener el video al cerrar la galería
panel.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
});

// Avisar si el video no se puede reproducir
video.onerror = () => {
    if (!video.hasAttribute('src')) return;

    video.hidden = true;
    aviso.textContent = 'No se pudo reproducir el video.';
    aviso.hidden = false;
};

  panel.onclick = e => { if (e.target === panel) panel.close(); };
  atras.onclick = () => mostrar(indice - 1);
  adelante.onclick = () => mostrar(indice + 1);
  panel.onkeydown = e => {
    if (e.target === video) return;
    if (e.key === 'ArrowRight') mostrar(indice + 1);
    if (e.key === 'ArrowLeft') mostrar(indice - 1);
  };
  let inicio;
  const marco = el('figure');
  marco.ontouchstart = e => { inicio = e.touches.length === 1 ? e.touches[0] : null; };
  marco.ontouchend = e => {
    if (!inicio || fotos.length < 2) return;
    const dx = e.changedTouches[0].clientX - inicio.clientX;
    const dy = e.changedTouches[0].clientY - inicio.clientY;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) mostrar(indice + (dx<0 ? 1 : -1));
    inicio = null;
  };
})();
