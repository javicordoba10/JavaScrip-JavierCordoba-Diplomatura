// =============================================================================
// PREENTREGA 2 - CALCULADOR DE PROMEDIO Y ESTADO ACADÉMICO
// =============================================================================

alert("¡Bienvenido al Calculador de Promedios!");

// 1. SWITCH: Elegir la materia
const opcionMateria = prompt(
    "Seleccioná la materia a evaluar:\n" +
    "1 - JavaScript\n" +
    "2 - HTML y CSS\n" +
    "3 - Base de Datos"
);

let nombreMateria = "";

switch (opcionMateria) {
    case "1":
        nombreMateria = "JavaScript";
        break;
    case "2":
        nombreMateria = "HTML y CSS";
        break;
    case "3":
        nombreMateria = "Base de Datos";
        break;
    default:
        nombreMateria = "Materia General";
        break;
}

// Variables para el bucle (let porque van cambiando)
let sumaNotas = 0;
let cantidadNotas = 0;
let continuar = true;

// 2. BUCLE WHILE: Cargar notas hasta que el usuario decida frenar
while (continuar) {
    const entrada = prompt(
        "Materia: " + nombreMateria + "\n" +
        "Ingresá una nota del 1 al 10 (o escribí 'FIN' para terminar):"
    );

    // Si escribe FIN o presiona Cancelar, corta el bucle
    if (entrada === null || entrada.toUpperCase() === "FIN") {
        continuar = false;
    } else {
        const nota = parseFloat(entrada);

        // Validamos que sea una nota real entre 1 y 10
        if (nota >= 1 && nota <= 10) {
            sumaNotas += nota; 
            cantidadNotas++; 
            console.log("Nota " + cantidadNotas + " ingresada: " + nota);
        } else {
            alert("Por favor, ingresá una nota válida entre 1 y 10.");
        }
    }
}

// 3. Calcular promedio y evaluar estado
if (cantidadNotas === 0) {
    alert("No ingresaste ninguna nota.");
    console.log("No se cargaron datos.");
} else {
    const promedio = sumaNotas / cantidadNotas;
    let estadoAlumno = "";

    // Condicional para decidir el estado final
    if (promedio >= 7) {
        estadoAlumno = "¡PROMOCIONADO!";
    } else if (promedio >= 4) {
        estadoAlumno = "REGULAR";
    } else {
        estadoAlumno = "DESAPROBADO";
    }

    // 4. SALIDA DE DATOS
    const mensajeFinal = 
        "=== RESULTADO FINAL: " + nombreMateria + " ===\n\n" +
        "Notas cargadas: " + cantidadNotas + "\n" +
        "Promedio obtenido: " + promedio.toFixed(2) + "\n" +
        "Condición final: " + estadoAlumno;

    alert(mensajeFinal);

    // Registros en consola
    console.log("=== REPORTE FINAL ===");
    console.log("Materia:", nombreMateria);
    console.log("Total de notas:", cantidadNotas);
    console.log("Promedio final:", promedio.toFixed(2));
    console.log("Estado académico:", estadoAlumno);
}