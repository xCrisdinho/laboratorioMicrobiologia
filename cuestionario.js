// Función auxiliar para crear el fondo de una placa sembrada (césped)
const cespedBacteriano = `<circle cx="100" cy="100" r="95" fill="#d4a000" opacity="0.85" />`;
const agarLimpio = `<circle cx="100" cy="100" r="95" fill="#f5f5dc" stroke="#dcdcdc" stroke-width="4" />`;

// Base de datos de preguntas (8 preguntas en total)
const preguntas = [
    // --- PREGUNTAS TEÓRICAS ---
    {
        id: 1,
        tipo: "teoria",
        texto: "1. ¿Cuál es el propósito principal de realizar una siembra en césped (confluente) para un antibiograma?",
        opciones: [
            "Aislar colonias individuales para estudiar su morfología.",
            "Lograr un crecimiento uniforme en toda la placa para poder ver claramente los halos de inhibición.",
            "Evitar que las bacterias consuman todo el agar Mueller-Hinton.",
            "Esterilizar el hisopo durante la fricción con el medio de cultivo."
        ],
        correcta: 1
    },
    {
        id: 2,
        tipo: "teoria",
        texto: "2. Los medios de cultivo (como el Agar Mueller-Hinton) son sustratos ricos en agua y nutrientes, lo que los hace altamente susceptibles a la colonización involuntaria. Si fallamos en los protocolos de esterilización, ¿de qué manera pueden contaminarse estos medios?",
        opciones: [
            "Por vía aérea: Debido a corrientes de aire, polvo o el propio movimiento en el laboratorio que transporta bacterias flotantes y esporas de hongos hacia la placa abierta.",
            "Por el operador: A través de microgotas de saliva al hablar, tos, estornudos, cabello suelto o por tocar el material estéril con las manos desprotegidas.",
            "Por fallos en el instrumental: Al utilizar material que no ha sido correctamente autoclavado, o por olvidar flamear las herramientas (como el asa de siembra) antes de tocar el medio.",
            "Todas las anteriores son correctas."
        ],
        correcta: 3
    },
    {
        id: 3,
        tipo: "teoria",
        texto: "3. ¿Por qué es necesario el proceso de autoclavado en determinados medios de cultivo antes de proceder a la siembra y qué diferencia técnica existe con la esterilización aplicada a las herramientas de trabajo?",
        opciones: [
            "El autoclave se usa para calentar el agar y que se mantenga líquido permanentemente; las herramientas no pasan por el autoclave porque se derretirían con el calor.",
            "Los medios de cultivo se esterilizan en masa en el autoclave porque vienen contaminados de fábrica y contienen líquidos que no se pueden pasar por la llama; las herramientas, en cambio, se esterilizan en el momento usando calor directo o vienen ya estériles de un solo uso.",
            "El autoclave solo elimina los virus del medio de cultivo, mientras que el flameado de las herramientas elimina exclusivamente las esporas de los hongos.",
            "Las herramientas de metal se flamean para activar los iones de plata que actúan como bactericidas naturales; mientras que el medio de cultivo se autoclava para que la alta temperatura disuelva y mezcle los antibióticos."
        ],
        correcta: 1
    },
    {
        id: 4,
        tipo: "teoria",
        texto: "4. ¿Qué significa clínicamente que una bacteria sea clasificada como 'Sensible' a la Amoxicilina?",
        opciones: [
            "Que la bacteria se reproduce más rápido en presencia de Amoxicilina.",
            "Que el paciente sufrirá una reacción alérgica si toma el medicamento.",
            "Que la infección muy probablemente responderá al tratamiento con dosis estándar de este antibiótico.",
            "Que la bacteria es inmune y requiere un antibiótico de amplio espectro."
        ],
        correcta: 2
    },
    // --- PREGUNTAS PRÁCTICAS (CON GRÁFICOS SVG INYECTADOS) ---
    {
        id: 5,
        tipo: "practica",
        texto: "5. Observa la siguiente placa. La penicilina no presenta ningún halo, mientras que el ciprofloxacino presenta un halo enorme. ¿Cuál es el tratamiento indicado?",
        // Dibujamos una placa con PEN resistente (r=8) y CIP sensible (r=35)
        svgGrafico: `
            <svg viewBox="0 0 200 200" style="max-width: 250px; margin: 15px 0; filter: drop-shadow(0 5px 5px rgba(0,0,0,0.2));">
                ${agarLimpio}
                ${cespedBacteriano}
                <circle cx="60" cy="100" r="8" fill="#d6d6b8" />
                <circle cx="60" cy="100" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="60" y="102" font-size="6" text-anchor="middle" font-family="monospace">PEN</text>
                <circle cx="140" cy="100" r="35" fill="#d6d6b8" />
                <circle cx="140" cy="100" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="140" y="102" font-size="6" text-anchor="middle" font-family="monospace">CIP</text>
            </svg>`,
        opciones: [
            "Ciprofloxacino, porque el tamaño del halo indica que la bacteria es sensible y muere.",
            "Penicilina, porque al no haber halo significa que ha matado a todas las bacterias cercanas rápidamente.",
            "Una mezcla de ambos al 50%.",
            "Ninguno, la placa está contaminada."
        ],
        correcta: 0
    },
    {
        id: 6,
        tipo: "practica",
        texto: "6. Estás midiendo el halo de este disco de Eritromicina, ¿cómo lo catalogas?",
        // Dibujamos un disco con una "regla" visual midiéndolo
        svgGrafico: `
            <svg viewBox="0 0 200 200" style="max-width: 250px; margin: 15px 0; filter: drop-shadow(0 5px 5px rgba(0,0,0,0.2));">
                ${agarLimpio}
                ${cespedBacteriano}
                <circle cx="100" cy="100" r="25" fill="#d6d6b8" />
                <circle cx="100" cy="100" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="100" y="102" font-size="6" text-anchor="middle" font-family="monospace">ERY</text>
                <line x1="75" y1="100" x2="125" y2="100" stroke="black" stroke-width="1.5" stroke-dasharray="2,2" />
                <rect x="85" y="110" width="30" height="12" fill="black" rx="3" />
                <text x="100" y="119" font-size="8" fill="white" text-anchor="middle">17 mm</text>
            </svg>`,
        opciones: [
            "Sensible",
            "Resistente",
            "Intermedio",
            "Inválido"
        ],
        correcta: 2
    },
    {
        id: 7,
        tipo: "practica",
        texto: "7. Un alumno ha realizado esta placa, pero el profesor le dice que la técnica es INVÁLIDA y debe repetirla. ¿Por qué?",
        // Dibujamos un agar LIMPIO con solo unos pocos puntitos sueltos (mala siembra)
        svgGrafico: `
            <svg viewBox="0 0 200 200" style="max-width: 250px; margin: 15px 0; filter: drop-shadow(0 5px 5px rgba(0,0,0,0.2));">
                ${agarLimpio}
                <circle cx="50" cy="60" r="3" fill="#d4a000" />
                <circle cx="55" cy="58" r="2" fill="#d4a000" />
                <circle cx="120" cy="150" r="4" fill="#d4a000" />
                <circle cx="160" cy="80" r="2.5" fill="#d4a000" />
                <circle cx="90" cy="40" r="3" fill="#d4a000" />
                <circle cx="110" cy="110" r="3" fill="#d4a000" />
                <circle cx="60" cy="100" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="60" y="102" font-size="6" text-anchor="middle" font-family="monospace">AMX</text>
                <circle cx="140" cy="100" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="140" y="102" font-size="6" text-anchor="middle" font-family="monospace">CIP</text>
            </svg>`,
        opciones: [
            "Puso demasiados discos de antibiótico.",
            "No hizo una siembra en césped, solo hay colonias aisladas por lo que no se forman halos medibles.",
            "El agar es del color equivocado.",
            "Incubó la placa a temperatura demasiado alta y se quemaron."
        ],
        correcta: 1
    },
    {
        id: 8,
        tipo: "practica",
        texto: "8. Analizando el antibiograma de este paciente de la UCI, observamos que TODOS los antibióticos tienen un halo nulo o mínimo. ¿Ante qué tipo de microorganismo nos encontramos?",
        // Dibujamos una placa multirresistente con letras en cada disco
        svgGrafico: `
            <svg viewBox="0 0 200 200" style="max-width: 250px; margin: 15px 0; filter: drop-shadow(0 5px 5px rgba(0,0,0,0.2));">
                ${agarLimpio}
                ${cespedBacteriano}
                <circle cx="100" cy="40" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="100" y="42" font-size="6" text-anchor="middle" font-family="monospace">PEN</text>

                <circle cx="150" cy="65" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="150" y="67" font-size="6" text-anchor="middle" font-family="monospace">AMX</text>

                <circle cx="150" cy="135" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="150" y="137" font-size="6" text-anchor="middle" font-family="monospace">CIP</text>

                <circle cx="100" cy="160" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="100" y="162" font-size="6" text-anchor="middle" font-family="monospace">TET</text>

                <circle cx="50" cy="135" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="50" y="137" font-size="6" text-anchor="middle" font-family="monospace">GEN</text>

                <circle cx="50" cy="65" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="50" y="67" font-size="6" text-anchor="middle" font-family="monospace">ERY</text>

                <circle cx="100" cy="100" r="8" fill="white" stroke="#aaa" stroke-width="1" />
                <text x="100" y="102" font-size="6" text-anchor="middle" font-family="monospace">VAN</text>
            </svg>`,
        opciones: [
            "Un microorganismo extremadamente sensible que ha muerto.",
            "Un microorganismo fastidioso que no crece bien en agar.",
            "Una superbacteria multirresistente (ej. MRSA o productora de carbapenemasas).",
            "Un hongo en lugar de una bacteria."
        ],
        correcta: 2
    }
];

// Función para pintar el cuestionario en la pantalla
function cargarCuestionario() {
    const contenedor = document.getElementById('contenedor-preguntas');
    let html = '';

    preguntas.forEach((p, index) => {
        html += `<div class="pregunta-bloque" id="bloque-${index}">
                    <h3 class="pregunta-texto">${p.texto}</h3>`;
        
        // Si es práctica, inyectamos el SVG directamente en vez de una etiqueta <img>
        if (p.tipo === "practica" && p.svgGrafico) {
            html += `<div style="text-align: center;">${p.svgGrafico}</div>`;
        }

        html += `<ul class="opciones-lista">`;
        
        p.opciones.forEach((opcion, i) => {
            html += `<li class="opcion-item">
                        <label class="opcion-label" id="label-p${index}-o${i}">
                            <input type="radio" name="pregunta${index}" value="${i}">
                            ${opcion}
                        </label>
                     </li>`;
        });

        html += `</ul></div>`;
    });

    contenedor.innerHTML = html;
}

// Función para evaluar las respuestas
function corregirCuestionario() {
    let puntuacion = 0;
    let respondidas = 0;

    preguntas.forEach((p, index) => {
        const seleccionada = document.querySelector(`input[name="pregunta${index}"]:checked`);
        
        if (seleccionada) {
            respondidas++;
            const valorSeleccionado = parseInt(seleccionada.value);
            const labelSeleccionado = document.getElementById(`label-p${index}-o${valorSeleccionado}`);
            const labelCorrecto = document.getElementById(`label-p${index}-o${p.correcta}`);

            // Pintamos la correcta de verde
            labelCorrecto.classList.add("correcta");

            if (valorSeleccionado === p.correcta) {
                puntuacion++;
            } else {
                // Si ha fallado, la suya se pone roja
                labelSeleccionado.classList.add("incorrecta");
            }
        }
    });

    // Validación de que todas están contestadas
    if (respondidas < preguntas.length) {
        alert("⚠️ Por favor, responde a todas las preguntas antes de entregar.");
        return;
    }

    // Mostrar el cuadro de resultados
    const divResultado = document.getElementById('resultado-examen');
    divResultado.classList.remove('resultado-oculto');
    divResultado.classList.remove('aprobado', 'suspenso');
    divResultado.classList.add('resultado-visible');

    // Cálculo matemático: puntuación sobre 10
    const notaSobre10 = (puntuacion / preguntas.length) * 10;

    // Si tiene 4 bien (4/8 = 0.5 -> nota = 5), aprueba
    if (notaSobre10 >= 5) {
        divResultado.classList.add('aprobado');
        divResultado.innerHTML = `🎉 ¡Enhorabuena! Has aprobado.<br>Aciertos: ${puntuacion} de ${preguntas.length}<br>Tu nota es: ${notaSobre10.toFixed(1)} / 10`;
    } else {
        divResultado.classList.add('suspenso');
        divResultado.innerHTML = `📚 Necesitas repasar la teoría de la práctica.<br>Aciertos: ${puntuacion} de ${preguntas.length}<br>Tu nota es: ${notaSobre10.toFixed(1)} / 10`;
    }

    // Desactivar el botón tras corregir
    document.getElementById('btn-corregir').disabled = true;
    document.getElementById('btn-corregir').textContent = "Cuestionario Corregido";
    
    // Desplazar la pantalla automáticamente al resultado
    divResultado.scrollIntoView({ behavior: 'smooth' });
}

// Inicializar el cuestionario al cargar
window.onload = cargarCuestionario;