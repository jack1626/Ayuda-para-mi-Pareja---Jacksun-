// ==========================================
// 1. LOGICA DEL CARRUSEL DE IMAGENES
// ==========================================

var diapositivas = [
    {
        imagen: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800",
        titulo: "1. HTML: La Estructura",
        descripcion: "Es el esqueleto de la pagina web. Define textos, imagenes y enlaces."
    },
    {
        imagen: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800",
        titulo: "2. CSS: El Diseño",
        descripcion: "Se encarga de los colores, tipografias, animaciones y diseño visual."
    },
    {
        imagen: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800",
        titulo: "3. JavaScript: La Interactividad",
        descripcion: "Le da vida a la web permitiendo responder a clics y acciones del usuario."
    }
];

var indiceActual = 0;

var imgCarrusel = document.getElementById("imagenCarrusel");
var tituloCarrusel = document.getElementById("tituloCarrusel");
var descCarrusel = document.getElementById("descCarrusel");
var btnAnterior = document.getElementById("btnAnterior");
var btnSiguiente = document.getElementById("btnSiguiente");

function mostrarDiapositiva() {
    imgCarrusel.src = diapositivas[indiceActual].imagen;
    tituloCarrusel.textContent = diapositivas[indiceActual].titulo;
    descCarrusel.textContent = diapositivas[indiceActual].descripcion;
}

btnSiguiente.addEventListener("click", function() {
    indiceActual = indiceActual + 1;
    if (indiceActual >= diapositivas.length) {
        indiceActual = 0;
    }
    mostrarDiapositiva();
});

btnAnterior.addEventListener("click", function() {
    indiceActual = indiceActual - 1;
    if (indiceActual < 0) {
        indiceActual = diapositivas.length - 1;
    }
    mostrarDiapositiva();
});


// ==========================================
// 2. EXPERIMENTO 1: CAMBIAR ESTILOS CON JS
// ==========================================

var cajaMuestra = document.getElementById("cajaMuestra");
var btnAzul = document.getElementById("btnAzul");
var btnVerde = document.getElementById("btnVerde");
var btnOcultar = document.getElementById("btnOcultar");

btnAzul.addEventListener("click", function() {
    cajaMuestra.style.backgroundColor = "#2980b9";
    cajaMuestra.textContent = "¡Ahora soy azul gracias a JavaScript!";
});

btnVerde.addEventListener("click", function() {
    cajaMuestra.style.backgroundColor = "#27ae60";
    cajaMuestra.textContent = "¡Ahora soy verde gracias a JavaScript!";
});

btnOcultar.addEventListener("click", function() {
    if (cajaMuestra.style.display === "none") {
        cajaMuestra.style.display = "block";
    } else {
        cajaMuestra.style.display = "none";
    }
});


// ==========================================
// 3. EXPERIMENTO 2: CONTADOR DE CLICS
// ==========================================

var contador = 0;
var textoContador = document.getElementById("textoContador");
var btnSumar = document.getElementById("btnSumar");
var btnReiniciar = document.getElementById("btnReiniciar");

btnSumar.addEventListener("click", function() {
    contador = contador + 1;
    textoContador.textContent = contador;
});

btnReiniciar.addEventListener("click", function() {
    contador = 0;
    textoContador.textContent = contador;
});


// ==========================================
// 4. EXPERIMENTO 3: EVENTO DE TECLADO (KEYUP)
// ==========================================

var inputEspejo = document.getElementById("inputEspejo");
var textoEspejo = document.getElementById("textoEspejo");
var cantidadLetras = document.getElementById("cantidadLetras");

inputEspejo.addEventListener("keyup", function() {
    var escrito = inputEspejo.value;
    
    if (escrito === "") {
        textoEspejo.textContent = "...";
    } else {
        textoEspejo.textContent = escrito;
    }

    cantidadLetras.textContent = escrito.length;
});


// ==========================================
// 5. EXPERIMENTO 4: CREAR TARJETAS NUEVAS
// ==========================================

var btnAgregar = document.getElementById("btnAgregar");
var inputTema = document.getElementById("inputTema");
var inputDescripcion = document.getElementById("inputDescripcion");
var contenedorNotas = document.getElementById("contenedorNotas");

btnAgregar.addEventListener("click", function() {
    var titulo = inputTema.value;
    var texto = inputDescripcion.value;

    if (titulo === "" || texto === "") {
        alert("Escribe un tema y una descripcion primero.");
        return;
    }

    var nuevaNota = document.createElement("div");
    nuevaNota.className = "nota-item";

    var h4 = document.createElement("h4");
    h4.textContent = titulo;

    var p = document.createElement("p");
    p.textContent = texto;

    nuevaNota.appendChild(h4);
    nuevaNota.appendChild(p);
    contenedorNotas.appendChild(nuevaNota);

    inputTema.value = "";
    inputDescripcion.value = "";
});


// ==========================================
// 6. AUTOEVALUACION AMPLIADA (9 PREGUNTAS)
// ==========================================

var listaPreguntas = [
    // --- HTML ---
    {
        tema: "HTML",
        claseTema: "tema-html",
        pregunta: "1. ¿Qué etiqueta se utiliza para crear un enlace hacia otra página web?",
        opciones: ["<link>", "<a>", "<href>"],
        correcta: 1,
        explicacion: "La etiqueta <a> (anchor) junto con el atributo href crea enlaces."
    },
    {
        tema: "HTML",
        claseTema: "tema-html",
        pregunta: "2. ¿Cuál es la diferencia entre una lista <ul> y una lista <ol>?",
        opciones: [
            "<ul> usa viñetas (puntos) y <ol> usa números ordenados",
            "<ul> es para tablas y <ol> es para imágenes",
            "No hay ninguna diferencia entre ambas"
        ],
        correcta: 0,
        explicacion: "ul significa Unordered List (viñetas) y ol Ordered List (numerada)."
    },
    {
        tema: "HTML",
        claseTema: "tema-html",
        pregunta: "3. ¿En qué parte del documento HTML se recomienda colocar la etiqueta <script>?",
        opciones: [
            "Antes de <!DOCTYPE html>",
            "Dentro de <title>",
            "Justo antes de cerrar la etiqueta </body>"
        ],
        correcta: 2,
        explicacion: "Se pone al final del <body> para que primero cargue todo el HTML."
    },

    // --- CSS ---
    {
        tema: "CSS",
        claseTema: "tema-css",
        pregunta: "4. ¿Cuál de estos lenguajes se encarga de los colores, fuentes y diseño visual?",
        opciones: ["HTML", "CSS", "JavaScript"],
        correcta: 1,
        explicacion: "CSS (Cascading Style Sheets) controla toda la apariencia visual."
    },
    {
        tema: "CSS",
        claseTema: "tema-css",
        pregunta: "5. En el Modelo de Caja, ¿qué propiedad crea espacio interior entre el texto y el borde?",
        opciones: ["margin", "padding", "border-radius"],
        correcta: 1,
        explicacion: "El padding es el relleno interno; el margin es el espacio exterior."
    },
    {
        tema: "CSS",
        claseTema: "tema-css",
        pregunta: "6. ¿Cómo se escribe en CSS un selector para aplicar estilo a una clase llamada 'tarjeta'?",
        opciones: ["#tarjeta", "tarjeta", ".tarjeta"],
        correcta: 2,
        explicacion: "Las clases se llaman con un punto (.) y los ID con numeral (#)."
    },

    // --- JAVASCRIPT ---
    {
        tema: "JavaScript",
        claseTema: "tema-js",
        pregunta: "7. ¿Qué método de JavaScript usamos para buscar un elemento del HTML por su id?",
        opciones: ["document.getElementById()", "document.createElement()", "console.log()"],
        correcta: 0,
        explicacion: "getElementById() busca la etiqueta que tenga ese id único."
    },
    {
        tema: "JavaScript",
        claseTema: "tema-js",
        pregunta: "8. ¿Qué evento usamos en addEventListener para detectar cuando el usuario suelta una tecla?",
        opciones: ["click", "hover", "keyup"],
        correcta: 2,
        explicacion: "El evento keyup se dispara cada vez que presionas y sueltas una tecla."
    },
    {
        tema: "JavaScript",
        claseTema: "tema-js",
        pregunta: "9. Si queremos leer lo que un usuario escribió dentro de un <input>, ¿qué propiedad usamos?",
        opciones: ["input.textContent", "input.value", "input.style"],
        correcta: 1,
        explicacion: "Los campos de formulario (<input> y <textarea>) guardan su texto en .value."
    }
];

var contenedorPreguntas = document.getElementById("contenedorPreguntas");
var btnCalificar = document.getElementById("btnCalificar");
var btnLimpiarQuiz = document.getElementById("btnLimpiarQuiz");
var resultadoFinal = document.getElementById("resultadoFinal");

function cargarPreguntas() {
    contenedorPreguntas.innerHTML = "";

    for (var i = 0; i < listaPreguntas.length; i++) {
        var item = listaPreguntas[i];

        var bloque = document.createElement("div");
        bloque.className = "pregunta-bloque";

        var badge = document.createElement("span");
        badge.className = "etiqueta-tema " + item.claseTema;
        badge.textContent = item.tema;
        bloque.appendChild(badge);

        var titulo = document.createElement("h4");
        titulo.textContent = item.pregunta;
        bloque.appendChild(titulo);

        for (var j = 0; j < item.opciones.length; j++) {
            var label = document.createElement("label");
            var radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "pregunta_" + i;
            radio.value = j;

            label.appendChild(radio);
            label.appendChild(document.createTextNode(" " + item.opciones[j]));
            bloque.appendChild(label);
        }

        var feedback = document.createElement("p");
        feedback.id = "fb_" + i;
        feedback.className = "texto-feedback";
        bloque.appendChild(feedback);

        contenedorPreguntas.appendChild(bloque);
    }
}

cargarPreguntas();

btnCalificar.addEventListener("click", function() {
    var puntaje = 0;
    var total = listaPreguntas.length;

    for (var i = 0; i < total; i++) {
        var seleccionada = document.querySelector('input[name="pregunta_' + i + '"]:checked');
        if (!seleccionada) {
            alert("Te falta responder la pregunta " + (i + 1) + ". Completa todas antes de calificar.");
            return;
        }
    }

    for (var i = 0; i < total; i++) {
        var marcada = document.querySelector('input[name="pregunta_' + i + '"]:checked');
        var respuestaUsuario = parseInt(marcada.value);
        var parrafoFb = document.getElementById("fb_" + i);

        if (respuestaUsuario === listaPreguntas[i].correcta) {
            puntaje = puntaje + 1;
            parrafoFb.textContent = "✔ ¡Correcto! " + listaPreguntas[i].explicacion;
            parrafoFb.style.color = "green";
        } else {
            parrafoFb.textContent = "✘ Incorrecto. " + listaPreguntas[i].explicacion;
            parrafoFb.style.color = "#c0392b";
        }
    }

    resultadoFinal.style.display = "block";
    var mensaje = "";

    if (puntaje === total) {
        mensaje = "¡Excelente! Dominas todos los conceptos básicos.";
        resultadoFinal.style.backgroundColor = "#d4edda";
        resultadoFinal.style.color = "#155724";
    } else if (puntaje >= 6) {
        mensaje = "¡Muy bien! Vas por buen camino, repasa los fallos.";
        resultadoFinal.style.backgroundColor = "#d1ecf1";
        resultadoFinal.style.color = "#0c5460";
    } else {
        mensaje = "Sigue practicando con las tarjetas y el laboratorio de arriba.";
        resultadoFinal.style.backgroundColor = "#fff3cd";
        resultadoFinal.style.color = "#856404";
    }

    resultadoFinal.textContent = "Puntaje final: " + puntaje + " de " + total + " — " + mensaje;
});

btnLimpiarQuiz.addEventListener("click", function() {
    cargarPreguntas();
    resultadoFinal.style.display = "none";
});