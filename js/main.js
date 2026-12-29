
// PREENTREGA 3 - FUNCIONES E INTEGRACIÓN DE LÓGICA

// 1. FUNCIONES


// Recibe un mensaje de bienvenida y devuelve la materia
function elegirMateria(mensajeBienvenida) {
    alert(mensajeBienvenida);

    const opcionMateria = prompt(
        "Seleccioná la materia a evaluar:\n" +
        "1 - JavaScript\n" +
        "2 - HTML y CSS\n" +
        "3 - Base de Datos"
    );

    let materiaSeleccionada = "";

    switch (opcionMateria) {
        case "1":
            materiaSeleccionada = "JavaScript";
            break;
        case "2":
            materiaSeleccionada = "HTML y CSS";
            break;
        case "3":
            materiaSeleccionada = "Base de Datos";
            break;
        default:
            materiaSeleccionada = "Materia General";
            break;
    }

    return materiaSeleccionada;
}

// Verifica que la nota esté entre 1 y 10
const validarNota = function(nota) {
    if (!isNaN(nota) && nota >= 1 && nota <= 10) {
        return true;
    } else {
        return false;
    }
};

// Calcula el promedio recibiendo suma y cantidad
const calcularPromedio = (sumaTotal, totalNotas) => sumaTotal / totalNotas;

// Evaluar según el promedio
function determinarPromedio(promedioFinal) {
    let estado = "";

    if (promedioFinal >= 7) {
        estado = "¡PROMOCIONADO!";
    } else if (promedioFinal >= 4) {
        estado = "REGULAR";
    } else {
        estado = "DESAPROBADO";
    }

    return estado;
}

// Mostrar el resumen por alert y console.log
function mostrarResultado(materia, cantidad, promedio, estado) {
    const mensajeFinal =
        "=== PROMEDIO FINAL: " + materia + " ===\n\n" +
        "Notas cargadas: " + cantidad + "\n" +
        "Promedio obtenido: " + promedio.toFixed(2) + "\n" +
        "Condición final: " + estado;

    alert(mensajeFinal);

    console.log("=== REPORTE FINAL ===");
    console.log("Materia:", materia);
    console.log("Total de notas:", cantidad);
    console.log("Promedio final:", promedio.toFixed(2));
    console.log("Estado académico:", estado);
}


// función de entrada 
const nombreMateria = elegirMateria("¡Bienvenido a la Calculadora de Promedios (Preentrega 3)!");

let sumaNotas = 0;
let cantidadNotas = 0;
let continuar = true;


while (continuar) {
    const entrada = prompt(
        "Materia: " + nombreMateria + "\n" +
        "Ingresá una nota del 1 al 10 (o escribí 'FIN' para terminar):"
    );

    if (entrada === null || entrada.toUpperCase() === "FIN") {
        continuar = false;
    } else {
        const notaIngresada = parseFloat(entrada);

        
        if (validarNota(notaIngresada)) {
            sumaNotas += notaIngresada;
            cantidadNotas++;
            console.log("Nota " + cantidadNotas + " ingresada: " + notaIngresada);
        } else {
            alert("Por favor, ingresá una nota válida entre 1 y 10.");
        }
    }
}


if (cantidadNotas === 0) {
    alert("No ingresaste ninguna nota para evaluar.");
    console.log("El usuario finalizó sin cargar notas.");
} else {
    const promedioObtenido = calcularPromedio(sumaNotas, cantidadNotas);
    const estadoAlumno = determinarPromedio(promedioObtenido);

    mostrarResultado(nombreMateria, cantidadNotas, promedioObtenido, estadoAlumno);
}