// Cada silueta se dibuja en coordenadas SVG. La imagen solo aporta el arte interior.
const piezas = [
 ['Alba',2,'M297 818 C244 795 197 771 212 730 C222 700 256 695 276 714 C291 686 327 683 344 708 C362 734 326 790 297 818Z'],
 ['Alba',3,'M815 824 C784 785 746 744 764 714 C782 688 813 690 833 714 C861 690 898 704 905 734 C916 775 860 803 815 824Z'],
 ['Carmesí',4,'M445 721 C397 701 365 674 377 647 C384 628 406 625 421 637 C439 613 475 618 480 644 Q484 667 445 721Z'],
 ['Carmesí',5,'M674 713 C722 690 748 665 735 642 C725 625 703 625 688 638 C669 613 639 624 634 646 Q631 672 674 713Z'],
 ['Giallo',3,'M270 677 C210 644 150 620 165 580 C172 554 200 547 222 554 C229 516 274 508 298 533 C326 562 299 620 270 677Z'],
 ['Giallo',4,'M839 677 C812 623 778 555 817 530 C842 514 877 521 890 554 C925 541 961 574 943 608 Q931 637 839 677Z'],
 ['Giallo',2,'M558 694 C520 653 466 603 491 562 C506 537 538 538 557 565 C582 528 621 538 627 573 C633 610 593 654 558 694Z'],
 ['Carmesí',2,'M216 523 C172 502 112 469 131 426 C140 404 165 393 190 408 C200 370 240 374 252 403 Q267 438 216 523Z'],
 ['Carmesí',3,'M902 525 C882 480 844 425 873 391 C892 370 922 380 932 407 C956 392 986 408 992 435 Q1000 475 902 525Z'],
 ['Alba',1,'M401 603 C353 570 282 522 296 461 C303 426 344 405 377 433 C402 390 463 400 476 446 C491 496 436 557 401 603Z'],
 ['Querido',1,'M705 607 C665 551 613 476 647 430 C670 399 703 405 726 433 C761 405 809 428 819 465 C834 518 763 566 705 607Z'],
 ['Carmesí',1,'M554 524 C502 467 429 380 473 312 C495 276 539 266 563 307 C599 257 657 284 663 340 C667 400 600 472 554 524Z'],
 ['Giallo',0,'M301 413 C246 382 206 345 232 309 C246 289 270 291 284 306 C305 268 344 281 345 314 Q345 348 301 413Z'],
 ['Giallo',1,'M815 422 C785 377 745 324 773 296 C791 279 816 285 829 307 C853 287 889 303 890 332 Q890 372 815 422Z'],
 ['Querido',0,'M431 360 C372 314 311 271 338 224 C352 198 385 192 407 213 C429 175 470 182 483 214 C498 252 455 320 431 360Z'],
 ['Alba',0,'M680 338 C655 290 615 227 648 202 C670 185 694 201 701 223 C729 202 765 221 775 245 Q785 282 680 338Z'],
 ['Carmesí',0,'M561 277 C540 255 505 224 521 200 C530 186 549 188 562 203 C577 180 603 190 607 209 Q609 232 561 277Z']
];
function trazo(d, color, inicio, tiempo=1.1) {
  return `<path d="${d}" fill="${color}" pathLength="1" class="trazo" style="--inicio:${inicio}s;--tiempo:${tiempo}s"/>`;
}
function detalle(contenido, inicio) {
  return `<g class="detalle" style="--espera:${inicio}s">${contenido}</g>`;
}
function control(etiqueta,indice,contenido) {
  return `<g class="punto" tabindex="0" role="button" aria-label="${etiqueta}" data-id="${indice}">${contenido}</g>`;
}
function caja(x,y,escala,color,cinta,i,t){
  const caja = trazo('M-87 -110 H87 V0 H-87Z',color,t,.75)
    +trazo('M-96 -145 H96 V-108 H-96Z',color,t+.13,.8)
    +trazo('M-15 0 V-145 H15 V0Z',cinta,t+.28,.75)
    +trazo('M0 -145 C-160 -150 -66 -267 0 -154 C64 -268 158 -146 0 -145Z M-15 -153 Q-99 -164 -60 -183 Q-42 -190 -15 -153Z M15 -153 Q101 -165 60 -183 Q43 -190 15 -153Z',cinta,t+.38,.9)
    +detalle('<path d="M-87 -106H87V-95L-87 -102Z" fill="#260c0a" opacity=".26"/><rect x="-19" y="-163" width="38" height="24" rx="10" fill="'+cinta+'"/>',t+1.1);
  return `<g transform="translate(${x} ${y}) scale(${escala})" fill-rule="evenodd">${control(regalos[i][0],17+i,caja)}</g>`;
}
// Cambia solo los primeros cuatro números para ajustar cada corazón.
// [posición X, posición Y, tamaño, giro en grados, centro original X, centro original Y]
const copa = [
 [319,584,1.55,12,278,754], // Alba
 [793,686,1.59,-13,832,759],
 [405,791,.76,2,428,670], // Carmesí
 [722,801,.83,-9,686,670],
 [294,792,1.02,-34,233,596], // Giallo
 [945,543,1.04,-55,872,597],
 [557,265,1.01,17,557,611],
 [160,447,.61,-13,191,450], // Carmesí
 [999,417,.64,12,929,450],
 [759,349,1.33,-32,383,495], // Alba
 [723,532,.89,-16,727,500], // Querido
 [510,465,1.14,1,562,394], // Carmesí central
 [256,545,1.13,0,284,346], // Giallo
 [465,646,1.10,11,826,352],
 [295,357,1.09,0,410,271], // Querido
 [757,158,.68,16,700,264], // Alba
 [394,240,.94,-3,562,231] // Carmesí
];
function ilustracion(){
  const tonos = {Querido:'#086338',Alba:'#fff8ee',Giallo:'#f9af13','Carmesí':'#c61724'};
  const gradientes = {madera:['#f49943','#b64e15','#67260d'],oro:['#fff3ba','#ffbf22','#cc6704'],rojo:['#fb3737','#cf0913','#820715'],verde:['#429848','#09682a','#00361b'],nieve:['#ffffff','#fff2da','#cfb99f']};
  let resultado = '<defs>';
  for(const [id,c] of Object.entries(gradientes)){
    resultado+=`<linearGradient id="${id}" x2="1" y2="0.3"><stop stop-color="${c[0]}"/><stop offset=".48" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`;
  }
  piezas.forEach(([, ,d],i)=> resultado+=`<clipPath id="c${i}"><path d="${d}"/></clipPath>`);
  resultado+='</defs>';
  resultado+=trazo('M160 1275 C165 1213 425 1190 562 1206 C746 1184 963 1231 966 1272 Q603 1364 160 1275Z','url(#nieve)',0,1);
// CONFIGURACIÓN DEL TRONCO
const grosorTronco = 0.75;

// Colores originales del árbol amarillo
resultado += `
<defs>
    <linearGradient id="colorTronco"
        x1="0%" y1="0%"
        x2="100%" y2="0%">

        <stop offset="0%" stop-color="#734B46"/>
        <stop offset="50%" stop-color="#734B46"/>
        <stop offset="50%" stop-color="#5B3836"/>
        <stop offset="100%" stop-color="#5B3836"/>

    </linearGradient>
</defs>`;

// Ajustar el grosor del tronco
resultado += `<g transform="translate(561 0)
    scale(${grosorTronco} 1)
    translate(-561 0)">`;

// Tronco con tres ramas
resultado += trazo(
    'M360 1240 C506 942 409 733 361 632 L438 619 L497 779 L519 480 L579 480 L612 703 L752 559 L760 632 C713 733 616 942 762 1240Z',
    'url(#colorTronco)',
    0.25,
    2.25
);

resultado += '</g>';



  piezas.forEach(([album,n,d],i)=>{
    const t=1.45+i*.235;
    const arte=`<image href="Img/arbol.png" width="1122" height="1402" clip-path="url(#c${i})" pointer-events="none"/>`;
    const [x,y,tamano,giro,cx,cy]=copa[i];
    const situar = `translate(${x} ${y}) rotate(${giro}) scale(${tamano}) translate(${-cx} ${-cy})`;
    resultado+=`<g transform="${situar}">`+control(album+' '+(n+1),i,trazo(d,tonos[album],t)+detalle(arte,t+1.06))+'</g>';
  });
  resultado+=caja(351,1252,1.05,'url(#verde)','url(#oro)',0,4.6)
    +caja(771,1252,1.05,'url(#rojo)','url(#oro)',2,4.95)
    +caja(561,1245,1.20,'url(#nieve)','url(#rojo)',1,5.3);
  resultado+=control('Feliz Navidad',20,'<g class="estrella">'+trazo('M560 33 L584 84 643 91 598 131 610 186 560 158 509 186 521 131 477 91 536 84Z','url(#oro)',6,1.25)
    +detalle('<path fill="#fff3a6" d="M560 115L560 33 584 84Z M560 115L643 91 598 131Z M560 115L610 186 560 158Z M560 115L509 186 521 131Z M560 115L477 91 536 84Z"/>',7.1)+'</g>');
  for(const [x,y] of [[184,155],[920,181],[110,585],[988,727],[240,913],[896,861],[408,946],[725,910],[105,340],[985,299],[456,145]]){
    resultado+=`<g transform="translate(${x} ${y})"><path class="brillo" style="animation-delay:${x%5+.2}s" fill="#ffe697" d="M0 -19 Q1 -1 14 0 Q1 1 0 19 Q-1 1 -14 0 Q-1 -1 0 -19"/></g>`;
  }
  return resultado;
}
