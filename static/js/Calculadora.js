import { Calculadora } from "./Operaciones";

let instanciaCalculadora = new Calculadora();


let suma = instanciaCalculadora.operar('suma', 10, 4);
let resta = instanciaCalculadora.operar('resta', 30, 10);
let division = instanciaCalculadora.operar('division', 20, 5);
let multiplicacion = instanciaCalculadora.operar('multiplicacion', 3, 9);

console.log("Suma: ", suma);
console.log("Resta: ", resta);
console.log("División: ", division);
console.log("Multiplicación: ", multiplicacion);