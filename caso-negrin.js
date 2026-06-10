const svgPlaca = document.getElementById('placa-negrin');
const capaCultivo = document.getElementById('capa-cultivo');
const capaDiscos = document.getElementById('capa-discos');
const capaRegla = document.getElementById('capa-regla');

// Constantes de evaluación verdadera (Ground Truth clínico)
const RESPUESTAS = {
    'amx': { cat: 'S' }, // Diámetro generado: 40mm
    'pen': { cat: 'R' }, // Diámetro generado: 12mm
    'lev': { cat: 'I' }, // Diámetro generado: 16mm
    'cip': { cat: 'S' }  // Diámetro generado: 26mm
};

// 1. GENERAR LA PLACA CON LOS 4 ANTIBIÓTICOS SOLICITADOS
function inicializarPlaca() {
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
    pathSiembra.setAttribute("fill", "none");
    pathSiembra.setAttribute("stroke", "#e0e0d0");
    pathSiembra.setAttribute("stroke-width", "4");
    pathSiembra.setAttribute("opacity", "0.25");
    capaCultivo.appendChild(pathSiembra);

    let longitudTotal = pathSiembra.getTotalLength();
    for (let i = 0; i < 1200; i++) {
        let punto = pathSiembra.getPointAtLength((longitudTotal / 1200) * i);
        let varX = (Math.random() - 0.5) * 12; 
        let varY = (Math.random() - 0.5) * 12;
        let colonia = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        colonia.setAttribute("cx", punto.x + varX);
        colonia.setAttribute("cy", punto.y + varY);
        colonia.setAttribute("r", (1.5 + Math.random() * 2.5).toString()); 
        colonia.setAttribute("fill", "#d4a000");
        colonia.setAttribute("opacity", "0.85");
        capaCultivo.appendChild(colonia);
    }

    const discos = [
        { id: 'AMX', x: 200, y: 100, r: 40 }, 
        { id: 'PEN', x: 200, y: 300, r: 12 }, 
        { id: 'LEV', x: 100, y: 200, r: 16 }, 
        { id: 'CIP', x: 300, y: 200, r: 26 }  
    ];

    discos.forEach(d => {
        let halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        halo.setAttribute("cx", d.x);
        halo.setAttribute("cy", d.y);
        halo.setAttribute("r", d.r);
        halo.setAttribute("fill", "#d6d6b8");
        halo.setAttribute("opacity", "0.95");
        capaDiscos.appendChild(halo);

        let disco = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        disco.setAttribute("cx", d.x);
        disco.setAttribute("cy", d.y);
        disco.setAttribute("r", "12"); 
        disco.setAttribute("fill", "white");
        disco.setAttribute("stroke", "#aaa");
        capaDiscos.appendChild(disco);

        let texto = document.createElementNS("http://www.w3.org/2000/svg", "text");
        texto.setAttribute("x", d.x);
        texto.setAttribute("y", d.y + 4);
        texto.setAttribute("font-family", "monospace");
        texto.setAttribute("font-size", "12");
        texto.setAttribute("font-weight", "bold");
        texto.setAttribute("text-anchor", "middle");
        texto.textContent = d.id;
        capaDiscos.appendChild(texto);
    });
}

// 2. REGLA VIRTUAL DINÁMICA (Mantiene la experiencia interactiva de medir)
let midiendo = false;
let reglaActiva = null; 
let lineaSVG = null;
let textoSVG = null;
let rectSVG = null;
let inicioX = 0, inicioY = 0;

function obtenerCoordenadasSVG(evt) {
    let pt = svgPlaca.createSVGPoint();
    pt.x = evt.clientX;
    pt.y = evt.clientY;
    let matriz = svgPlaca.getScreenCTM().inverse();
    return pt.matrixTransform(matriz);
}

svgPlaca.addEventListener('click', function(evt) {
    let coords = obtenerCoordenadasSVG(evt);
    if (!midiendo) {
        capaRegla.innerHTML = ''; 
        midiendo = true;
        inicioX = coords.x;
        inicioY = coords.y;

        reglaActiva = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        lineaSVG = document.createElementNS("http://www.w3.org/2000/svg", "line");
        lineaSVG.setAttribute("x1", inicioX);
        lineaSVG.setAttribute("y1", inicioY);
        lineaSVG.setAttribute("x2", inicioX);
        lineaSVG.setAttribute("y2", inicioY);
        lineaSVG.setAttribute("stroke", "black");
        lineaSVG.setAttribute("stroke-width", "3");
        lineaSVG.setAttribute("stroke-dasharray", "4,4");

        rectSVG = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rectSVG.setAttribute("fill", "black");
        rectSVG.setAttribute("rx", "4");

        textoSVG = document.createElementNS("http://www.w3.org/2000/svg", "text");
        textoSVG.setAttribute("fill", "white");
        textoSVG.setAttribute("font-size", "14");
        textoSVG.setAttribute("font-weight", "bold");
        textoSVG.setAttribute("text-anchor", "middle");
        textoSVG.textContent = "0 mm";

        reglaActiva.appendChild(lineaSVG);
        reglaActiva.appendChild(rectSVG);
        reglaActiva.appendChild(textoSVG);
        capaRegla.appendChild(reglaActiva);
    } else {
        midiendo = false;
    }
});

svgPlaca.addEventListener('mousemove', function(evt) {
    if (midiendo && reglaActiva) {
        let coords = obtenerCoordenadasSVG(evt);
        let actualX = coords.x;
        let actualY = coords.y;

        lineaSVG.setAttribute("x2", actualX);
        lineaSVG.setAttribute("y2", actualY);

        let distanciaPx = Math.sqrt(Math.pow(actualX - inicioX, 2) + Math.pow(actualY - inicioY, 2));
        let milimetros = Math.round(distanciaPx / 2);

        let medioX = (inicioX + actualX) / 2;
        let medioY = (inicioY + actualY) / 2;

        textoSVG.setAttribute("x", medioX);
        textoSVG.setAttribute("y", medioY + 5); 
        textoSVG.textContent = milimetros + " mm";

        let anchoTexto = textoSVG.getBBox().width || 45; 
        rectSVG.setAttribute("x", medioX - (anchoTexto / 2) - 5);
        rectSVG.setAttribute("y", medioY - 10);
        rectSVG.setAttribute("width", anchoTexto + 10);
        rectSVG.setAttribute("height", "20");
    }
});

// 3. VALIDACIÓN DEL INFORME (¡CORREGIDO! Solo evalúa la catalogación clínica)
function validarInforme() {
    let correctas = 0;
    let todasRespondidas = true;
    const ids = ['amx', 'pen', 'lev', 'cip'];

    ids.forEach(id => {
        let selectCat = document.getElementById(id + '-cat');
        let catUsuario = selectCat.value;

        if (catUsuario === "") {
            todasRespondidas = false;
        }

        // Se evalúa exclusivamente si el criterio clínico seleccionado es el verdadero
        if (catUsuario === RESPUESTAS[id].cat) {
            selectCat.classList.remove('input-incorrecto');
            selectCat.classList.add('input-correcto');
            correctas++;
        } else {
            selectCat.classList.remove('input-correcto');
            selectCat.classList.add('input-incorrecto');
        }
        
        // El campo numérico se limpia de estilos de error/acierto para no frustrar al alumno
        let inputMm = document.getElementById(id + '-mm');
        inputMm.classList.remove('input-correcto', 'input-incorrecto');
    });

    if (!todasRespondidas) {
        alert("⚠️ Por favor, selecciona la interpretación clínica (S, I, R) para todos los antibióticos.");
        return;
    }

    const divResultado = document.getElementById('resultado-negrin');
    divResultado.classList.remove('resultado-oculto');
    divResultado.classList.remove('aprobado', 'suspenso');
    divResultado.classList.add('resultado-visible');

    // Máximo 4 aciertos posibles
    if (correctas === 4) {
        divResultado.classList.add('aprobado');
        divResultado.innerHTML = `🎉 ¡Informe Clínico Aprobado!<br>Has interpretado correctamente el perfil de susceptibilidad terapéutica para los 4 antibióticos del paciente.`;
    } else {
        divResultado.classList.add('suspenso');
        divResultado.innerHTML = `📚 Errores en el diagnóstico de resistencia.<br>Has tenido ${4 - correctas} fallo(s) en la clasificación S, I, R. Utiliza la tabla de referencia del chivato y vuelve a comprobar.`;
    }
}

window.onload = inicializarPlaca;