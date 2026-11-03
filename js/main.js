
const CONSUMO_CADA_100_KM = 8;
const COSTO_PEAJES = 4500;

alert("¡Bienvenido a la Calculadora de Gastos de Viaje!");

const destino = prompt("¿Cual es tu destino?:");
const distancia = prompt("¿Cuántos kilómetros (km) hay hasta " + destino + "?:");
const distanciaKm = Number(distancia);
const precioLitroTexto = prompt("¿Cuanto cuesta el litro de nafta? (Ej: 1150):");
const precioLitro = Number(precioLitroTexto);
const pasajeros = prompt("¿Cuántas personas viajan?:");
const cantidadPasajeros = Number(pasajeros);

// OPERACIONES

const litrosNecesarios = (distanciaKm / 100) * CONSUMO_CADA_100_KM;
const gastoCombustible = litrosNecesarios * precioLitro;
const gastoTotalViaje = gastoCombustible + COSTO_PEAJES;
const costoPorPersona = gastoTotalViaje / cantidadPasajeros;

const mensajeFinal = 
    "=== RESUMEN DEL VIAJE A " + destino + " ===\n\n" +
    "📍 Distancia a recorrer: " + distanciaKm + " km\n" +
    "⛽ Nafta estimada: " + litrosNecesarios.toFixed(1) + " litros\n" +
    "💵 Costo de combustible: $" + gastoCombustible.toFixed(2) + "\n" +
    "🛣️ Peajes estimados: $" + COSTO_PEAJES + "\n" +
    "--------------------------------------------------\n" +
    "💰 GASTO TOTAL DEL VIAJE: $" + gastoTotalViaje.toFixed(2) + "\n" +
    "👥 Pasajeros: " + cantidadPasajeros + " personas\n" +
    "👉 CADA UNO DEBE TRANSFERIR: $" + costoPorPersona.toFixed(2);

alert(mensajeFinal);

console.log("=== REPORTE TÉCNICO DE VIAJE ===");
console.log("Destino cargado:", destino);
console.log("Distancia en kilómetros:", distanciaKm, "km");
console.log("Precio del litro ingresado: $", precioLitro);
console.log("Consumo vehicular base:", CONSUMO_CADA_100_KM, "L / 100km");
console.log("Litros totales calculados:", litrosNecesarios.toFixed(2), "L");
console.log("Subtotal combustible: $", gastoCombustible.toFixed(2));
console.log("Peajes fijos sumados: $", COSTO_PEAJES);
console.log("Gasto total acumulado: $", gastoTotalViaje.toFixed(2));
console.log("Cantidad de integrantes:", cantidadPasajeros);
console.log("Monto a pagar por pasajero: $", costoPorPersona.toFixed(2));