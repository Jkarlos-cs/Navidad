const buscar = id => document.getElementById(id);
const ventana = buscar('mensaje').closest('dialog');
function abrir(titulo, texto) {
  buscar('titulo').textContent = titulo;
  buscar('mensaje').textContent = texto;
  buscar('mensaje').classList.toggle('carta', titulo === regalos[0][0]);
  ventana.showModal();
  ventana.scrollTop = 0;
}
buscar('cerrar').onclick = () => ventana.close();
ventana.onclick = evento => {
  if (evento.target === ventana) {
    const r = ventana.getBoundingClientRect();
    if (evento.clientX < r.left || evento.clientX > r.right || evento.clientY < r.top || evento.clientY > r.bottom) ventana.close();
  }
};

function dibujar(){
  const svg = buscar('arbol');
  svg.innerHTML = ilustracion();
  svg.querySelectorAll('.punto').forEach(p => {
    const i = Number(p.dataset.id);
    
    p.onclick = () => {
      if(i<17){
        const [album,n]=piezas[i];
        abrir(album,frases[album][n]);
      } else if(i===20){
abrir('¡Feliz Navidad, familia maderista!',

`Quizás José Madero nunca sepa cuántas amistades nacieron gracias a su música. Nosotros somos una de esas bonitas historias.

Gracias por compartir canciones, recuerdos y momentos inolvidables.

Que nunca dejemos de coincidir.

Con cariño,
José Madero Fan Club Oficial Cusco`);
      } else abrir(...regalos[i-17]);
    };
    p.onkeydown = e => {
      if(e.key==='Enter' || e.key===' '){e.preventDefault(); p.onclick();}
    };
  });
}
dibujar();
buscar('repetir').onclick = dibujar;

const audio = buscar('audio');
const musica = buscar('musica');
musica.onclick = async () => {
  if (!audio.paused) return audio.pause();
  try { await audio.play(); }
  catch { abrir('Música','Revisa que el archivo sin-ampersand.mp3 esté dentro de la carpeta Music.'); }
};
audio.onplay = () => musica.textContent = 'Ⅱ  Pausar música';
audio.onpause = () => musica.textContent = '♫  Escuchar música';
for (let i=0;i<55;i++){
  const copo = document.createElement('i');
  const tam = 1+Math.random()*3;
  Object.assign(copo.style,{left:Math.random()*97+'%',width:tam+'px',height:tam+'px',opacity:0.2+Math.random()*0.5,animationDuration:8+Math.random()*14+'s',animationDelay:-Math.random()*20+'s'});
  buscar('nieve').append(copo);
}

// DEDICATORIA NAVIDEÑA
const mensajeNavidad = [
    { texto: "Que esta Navidad nos regale un nuevo " },
    { texto: "Alba", clase: "alba" },
    { texto: ", momentos de color " },
    { texto: "Giallo", clase: "giallo" },
    { texto: ", emociones " },
    { texto: "Carmesí", clase: "carmesi" },
    { texto: " y abrazos de quienes más hemos " },
    { texto: "Querido", clase: "querido" },
    { texto: "." }
];

let temporizadorMensaje;

function escribirDedicatoria() {

    const contenedor = document.getElementById("dedicatoria");

    clearTimeout(temporizadorMensaje);
    contenedor.innerHTML = "";

    let parte = 0;
    let letra = 0;
    let span;

    function escribir() {

        if (parte >= mensajeNavidad.length) return;

        const actual = mensajeNavidad[parte];

        if (letra === 0) {
            span = document.createElement("span");

            if (actual.clase) {
                span.className = actual.clase;
            }

            contenedor.appendChild(span);
        }

        span.textContent += actual.texto[letra];
        letra++;

        if (letra >= actual.texto.length) {
            parte++;
            letra = 0;
        }

        temporizadorMensaje = setTimeout(escribir, 55);
    }

    escribir();
}

// Mostrar el mensaje al terminar de dibujar la estrella
document.getElementById("arbol").addEventListener("animationend", (evento) => {

    if (
        evento.animationName === "pintar" &&
        evento.target.closest(".estrella")
    ) {
        escribirDedicatoria();
    }
});

// Limpiar el mensaje al volver a dibujar
document.getElementById("repetir").addEventListener("click", () => {
    clearTimeout(temporizadorMensaje);
    document.getElementById("dedicatoria").innerHTML = "";
});

// Mostrar el mensaje si las animaciones están desactivadas
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.getElementById("dedicatoria").textContent =
        mensajeNavidad.map(parte => parte.texto).join("");
}