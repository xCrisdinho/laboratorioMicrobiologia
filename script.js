// Referencias al DOM
const capaSiembra = document.getElementById('capa-siembra');
const capaAntibioticos = document.getElementById('capa-antibioticos');
const btnPreparar = document.getElementById('btn-preparar');
const btnSembrar = document.getElementById('btn-sembrar');
const btnIncubar1 = document.getElementById('btn-incubar1');
const btnAntibioticos = document.getElementById('btn-antibioticos');
const btnIncubar2 = document.getElementById('btn-incubar2');
const bocadillo = document.getElementById('bocadillo-tooltip');
const zonaResultados = document.getElementById('zona-resultados');
const textoExplicacion = document.getElementById('texto-explicacion');
const tarjetaCuriosidad = document.getElementById('tarjeta-curiosidad'); 

// Nuevas referencias Fase 2 y UI
const btnLag = document.getElementById('btn-lag');
const btnLog = document.getElementById('btn-log');
const btnEst = document.getElementById('btn-est');
const btnMuerte = document.getElementById('btn-muerte');
const contenedorPlaca = document.getElementById('contenedor-placa');
const zonaGrafica = document.getElementById('zona-grafica');
const curvaCrecimiento = document.getElementById('curva-crecimiento');
const textosCrecimiento = document.getElementById('textos-crecimiento');
const zonaInferior = document.getElementById('zona-inferior'); 

let coloniasBacterianas = [];

function explicar(fase) {
    const textos = {
        preparar: "<strong>1. Preparación del Medio:</strong><br><br>Vertemos un medio de cultivo (como el Agar Mueller-Hinton) en la placa de Petri. Este gel contiene los nutrientes esenciales (carbono, nitrógeno, vitaminas) para que las bacterias patógenas puedan desarrollarse. Todo debe hacerse en condiciones de esterilidad.",
        sembrar: "<strong>2. Inoculación / Siembra:</strong><br><br>Usando un hisopo estéril impregnado con nuestra muestra, realizamos una <em>siembra en césped</em> (zig-zag en múltiples direcciones). No buscamos aislar colonias, sino lograr un <strong>crecimiento confluente</strong>: una capa uniforme de bacterias cubriendo toda la placa.",
        incubar1: "<strong>3. Incubación:</strong><br><br>Introducimos la placa en la estufa a <strong>37ºC</strong> (temperatura óptima para bacterias que infectan humanos) durante <strong>18 a 24 horas</strong>. Observa el análisis del ciclo biológico en la Fase 2.",
        antibioticos: "<strong>4. Técnica de Kirby-Bauer:</strong><br><br>Colocamos discos de celulosa impregnados con concentraciones estandarizadas de distintos antibióticos. Al entrar en contacto con el agar húmedo, el antibiótico comienza a difundir radialmente, creando un gradiente de concentración (más fuerte cerca del disco).",
        leer: "<strong>5. Lectura y Resultados:</strong><br><br>Tras una segunda incubación, observamos los <strong>halos de inhibición</strong>. Si la bacteria es sensible, el antibiótico impedirá su crecimiento formando un círculo transparente. Midiendo el diámetro, determinamos la eficacia del tratamiento según los estándares internacionales."
    };
    textoExplicacion.innerHTML = textos[fase];
}

function prepararMedio() {
    capaSiembra.innerHTML = '';
    capaAntibioticos.innerHTML = '';
    coloniasBacterianas = [];
    
    zonaResultados.innerHTML = ''; 
    zonaResultados.style.display = 'none';
    tarjetaCuriosidad.style.display = 'none'; 
    
    // Resetear Gráfica y UI
    curvaCrecimiento.setAttribute('d', '');
    textosCrecimiento.innerHTML = '';
    zonaGrafica.style.display = 'none';
    contenedorPlaca.style.display = 'flex';
    zonaInferior.style.display = 'flex'; 
    
    // Ocultar etiquetas de fase internas
    document.querySelectorAll('.label-fase-interna').forEach(label => label.style.display = 'none');
    
    explicar('preparar');
    
    btnSembrar.disabled = false;
    btnPreparar.disabled = true;
    
    btnIncubar1.disabled = true;
    btnLag.disabled = true; btnLog.disabled = true; btnEst.disabled = true; btnMuerte.disabled = true;
    btnAntibioticos.disabled = true; btnIncubar2.disabled = true;
}

function sembrar() {
    explicar('sembrar');
    tarjetaCuriosidad.style.display = 'flex';
    
    let d = "";
    let deIzquierdaADerecha = true;
    for(let y = 30; y <= 370; y += 18) {
        let distanciaY = y - 200;
        let distanciaX = Math.sqrt(180*180 - distanciaY*distanciaY);
        let xInicio = 200 - distanciaX;
        let xFin = 200 + distanciaX;
        if (deIzquierdaADerecha) { d += (d === "" ? "M" : " L") + ` ${xInicio} ${y} L ${xFin} ${y}`; } 
        else { d += ` L ${xFin} ${y} L ${xInicio} ${y}`; }
        deIzquierdaADerecha = !deIzquierdaADerecha;
    }

    let pathSiembra = document.createElementNS("http://www.w3.org/2000/svg", "path");
    pathSiembra.setAttribute("d", d);
    pathSiembra.setAttribute("class", "estria-siembra");
    capaSiembra.appendChild(pathSiembra);

    let longitudTotal = pathSiembra.getTotalLength();
    pathSiembra.style.strokeDasharray = longitudTotal;
    pathSiembra.style.strokeDashoffset = longitudTotal;
    pathSiembra.getBoundingClientRect(); 
    pathSiembra.style.transition = "stroke-dashoffset 2s linear";
    pathSiembra.style.strokeDashoffset = "0";

    coloniasBacterianas = []; 
    setTimeout(() => {
        for (let i = 0; i < 1200; i++) {
            let punto = pathSiembra.getPointAtLength((longitudTotal / 1200) * i);
            let varX = (Math.random() - 0.5) * 12; 
            let varY = (Math.random() - 0.5) * 12;
            let colonia = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            colonia.setAttribute("cx", punto.x + varX);
            colonia.setAttribute("cy", punto.y + varY);
            colonia.setAttribute("r", (1.5 + Math.random() * 2.5).toString()); 
            colonia.setAttribute("class", "bacteria-colonia");
            coloniasBacterianas.push(colonia);
            capaSiembra.appendChild(colonia);
        }
    }, 50);

    btnIncubar1.disabled = false;
    btnSembrar.disabled = true;
}

function incubarCultivo() {
    explicar('incubar1');
    tarjetaCuriosidad.style.display = 'none';
    
    let pathSiembra = capaSiembra.querySelector(".estria-siembra");
    pathSiembra.style.transition = "opacity 2s";
    pathSiembra.style.opacity = "0.35"; 
    coloniasBacterianas.forEach(colonia => { colonia.classList.add("incubado"); });

    btnLag.disabled = false;
    btnIncubar1.disabled = true;
}

// --- LÓGICA FASE 2: GRÁFICA CON CURVAS BIOLÓGICAS ---

function faseLag() {
    contenedorPlaca.style.display = 'none';
    zonaGrafica.style.display = 'flex';
    zonaInferior.style.display = 'none'; 
    
    curvaCrecimiento.setAttribute('d', 'M 40 230 L 90 235');
    document.getElementById('label-fase-lag').style.display = 'block';
    
    textosCrecimiento.innerHTML += `<p><strong style="color: #d9534f;">1. Fase de adaptación o rezago:</strong> Es el periodo en el que las bacterias individuales están madurando y no tienen aún la posibilidad de dividirse.</p>`;
    
    btnLag.disabled = true;
    btnLog.disabled = false;
}

function faseLog() {
    // Curva Bézier hacia arriba (S-curve de crecimiento)
    curvaCrecimiento.setAttribute('d', 'M 40 230 L 90 235 C 130 235, 140 80, 180 80');
    document.getElementById('label-fase-log').style.display = 'block';
    
    textosCrecimiento.innerHTML += `<p><strong style="color: #d9534f;">2. Fase de liberación logarítmica o exponencial:</strong> Es un periodo caracterizado por la duplicación celular (incrementan su número exponencialmente).</p>`;
    
    btnLog.disabled = true;
    btnEst.disabled = false;
}

function faseEstacionaria() {
    curvaCrecimiento.setAttribute('d', 'M 40 230 L 90 235 C 130 235, 140 80, 180 80 L 280 80');
    document.getElementById('label-fase-est').style.display = 'block';
    
    textosCrecimiento.innerHTML += `<p><strong style="color: #d9534f;">3. Fase estacionaria:</strong> Representa el periodo de crecimiento nulo. Se define operacionalmente como el momento en el que el número de células en el cultivo no varía.</p>`;
    
    btnEst.disabled = true;
    btnMuerte.disabled = false;
}

function faseMuerte() {
    // Curva Bézier hacia abajo (tobogán de muerte)
    curvaCrecimiento.setAttribute('d', 'M 40 230 L 90 235 C 130 235, 140 80, 180 80 L 280 80 C 320 80, 340 160, 360 250');
    document.getElementById('label-fase-muerte').style.display = 'block';
    
    textosCrecimiento.innerHTML += `<p><strong style="color: #d9534f;">4. Fase de declinación o muerte:</strong> Las bacterias se quedan sin nutrientes y mueren.</p>`;
    
    btnMuerte.disabled = true;
    btnAntibioticos.disabled = false; 
}

// --- FASE 3: VOLVER A LA PLACA ---

function ponerAntibioticos() {
    explicar('antibioticos');
    
    zonaGrafica.style.display = 'none';
    contenedorPlaca.style.display = 'flex';
    zonaInferior.style.display = 'flex'; 
    
    const antibioticos = [
        { x: 200, y: 200, id: 'LEV', nombre: 'Levofloxacino' }, 
        { x: 0, y: 0, id: 'PEN', nombre: 'Penicilina' },
        { x: 0, y: 0, id: 'TET', nombre: 'Tetraciclina' },
        { x: 0, y: 0, id: 'AMX', nombre: 'Amoxicilina' },
        { x: 0, y: 0, id: 'CIP', nombre: 'Ciprofloxacino' },
        { x: 0, y: 0, id: 'GEN', nombre: 'Gentamicina' },
        { x: 0, y: 0, id: 'ERY', nombre: 'Eritromicina' },
        { x: 0, y: 0, id: 'VAN', nombre: 'Vancomicina' }
    ];

    const radioBorde = 130; 
    const anguloIncremento = (2 * Math.PI) / 7;

    for (let i = 1; i < antibioticos.length; i++) {
        let angulo = (i - 1) * anguloIncremento;
        antibioticos[i].x = 200 + radioBorde * Math.cos(angulo);
        antibioticos[i].y = 200 + radioBorde * Math.sin(angulo);
    }

    antibioticos.forEach(ab => {
        let grupo = document.createElementNS("http://www.w3.org/2000/svg", "g");
        grupo.setAttribute("class", "grupo-antibiotico");
        
        grupo.addEventListener('mouseenter', () => {
            bocadillo.style.opacity = "1";
            bocadillo.textContent = ab.nombre;
        });
        grupo.addEventListener('mousemove', (evento) => {
            bocadillo.style.left = (evento.pageX + 15) + "px";
            bocadillo.style.top = (evento.pageY + 15) + "px";
        });
        grupo.addEventListener('mouseleave', () => {
            bocadillo.style.opacity = "0";
        });

        let halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        halo.setAttribute("cx", ab.x);
        halo.setAttribute("cy", ab.y);
        halo.setAttribute("r", "12"); 
        halo.setAttribute("class", "halo-inhibicion");
        halo.setAttribute("id", "halo-" + ab.id);
        grupo.appendChild(halo);

        let disco = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        disco.setAttribute("cx", ab.x);
        disco.setAttribute("cy", ab.y);
        disco.setAttribute("r", "12");
        disco.setAttribute("class", "disco-ab");
        grupo.appendChild(disco);
        
        let texto = document.createElementNS("http://www.w3.org/2000/svg", "text");
        texto.setAttribute("x", ab.x);
        texto.setAttribute("y", ab.y + 4); 
        texto.setAttribute("text-anchor", "middle"); 
        texto.setAttribute("class", "texto-disco");
        texto.textContent = ab.id;
        grupo.appendChild(texto);
        
        capaAntibioticos.appendChild(grupo);
    });

    btnIncubar2.disabled = false;
    btnAntibioticos.disabled = true;
}

function incubarAntibiograma() {
    explicar('leer');
    
    const resultados = [
        { id: 'LEV', nombre: 'Levofloxacino', r: 50 },  
        { id: 'PEN', nombre: 'Penicilina', r: 12 },     
        { id: 'TET', nombre: 'Tetraciclina', r: 34 },   
        { id: 'AMX', nombre: 'Amoxicilina', r: 44 },    
        { id: 'CIP', nombre: 'Ciprofloxacino', r: 55 }, 
        { id: 'GEN', nombre: 'Gentamicina', r: 36 },    
        { id: 'ERY', nombre: 'Eritromicina', r: 24 },   
        { id: 'VAN', nombre: 'Vancomicina', r: 30 }     
    ];

    resultados.forEach(ab => {
        document.getElementById('halo-' + ab.id).setAttribute("r", ab.r);
    });

    let panelResultados = document.createElement('div');
    panelResultados.style.background = 'white';
    panelResultados.style.padding = '20px';
    panelResultados.style.borderRadius = '10px';
    panelResultados.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    panelResultados.style.animation = 'fadeInRight 1s ease-out'; 

    let htmlTabla = `
        <h3 style="margin-top:0; border-bottom: 2px solid #0078D7; padding-bottom: 10px;">Interpretación Clínica de Resultados</h3>
        <p style="font-size: 15px; color: #555; margin-bottom: 15px;">
            <strong>Conclusión del ensayo:</strong> La cepa bacteriana analizada presenta una fuerte resistencia a los macrólidos (Eritromicina) y betalactámicos simples (Penicilina). El tratamiento médico efectivo requeriría el uso de fluorquinolonas (como Ciprofloxacino o Levofloxacino) o Amoxicilina, donde se observa mayor sensibilidad.
        </p>
        <ul style="list-style: none; padding: 0;">
    `;

    resultados.forEach(ab => {
        let categoria = "";
        let color = "";
        let diametroMM = ab.r / 2;

        if (diametroMM <= 14) {
            categoria = "🔴 Resistente";
            color = "#d9534f";
        } else if (diametroMM >= 15 && diametroMM <= 19) {
            categoria = "🟡 Intermedio";
            color = "#f0ad4e"; 
        } else if (diametroMM >= 20) {
            categoria = "🟢 Sensible";
            color = "#5cb85c"; 
        }

        htmlTabla += `
            <li style="margin-bottom: 10px; font-size: 15px; display: flex; justify-content: space-between; border-bottom: 1px dashed #eee; padding-bottom: 5px;">
                <span><strong>${ab.id}:</strong> (${diametroMM} mm)</span>
                <span style="color: ${color}; font-weight: bold; margin-left: 10px;">${categoria}</span>
            </li>
        `;
    });

    htmlTabla += `</ul>`;
    panelResultados.innerHTML = htmlTabla;

    zonaResultados.style.display = 'block';
    zonaResultados.appendChild(panelResultados);

    btnIncubar2.disabled = true;
    btnPreparar.disabled = false;
    btnPreparar.textContent = "Reiniciar Práctica";
}

window.onload = inicializarPlaca;