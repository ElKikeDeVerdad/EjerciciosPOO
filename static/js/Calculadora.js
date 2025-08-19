
//Ejercicio 1
class Calculadora {
  constructor(texto, numero) {
    this.texto = texto;
    this.numero = numero;
  }

  // Método para mostrar texto
  mostrarTextoPorConsola() {
    console.log("El texto es:", this.texto);
  }

  // Método para mostrar número
  mostrarNumeroPorConsola() {
    console.log("El número es:", this.numero);
  }

  // Método para sumar
  sumaONumero() {
    let resultado = this.numero + 5;
    console.log("Resultado de sumar 5:", resultado);
  }
}
//Instancia
const mensaje1 = new Calculadora("Texto Prueba", 3);


mensaje1.mostrarTextoPorConsola(); 

mensaje1.mostrarNumeroPorConsola(); 

/*En la imagen lo que ocurrirá es que se creará un objeto con los valores
establecidos, pero sólo si existe una clase llamada Exemplo_Clase_Operacions
que dictamine que es una suma o otra operación.*/

mensaje1.sumaONumero(); 

//Ejercicio 2

class Operaciones {
  constructor(valorInicial) {
    this.valorInicial = valorInicial;
  }

  sumarDosNumeros(a, b) {
    let resultado = a + b;
    console.log("La suma de", a, "y", b, "es:", resultado);
    return resultado; 
  }

  
  mostrarEntradaPorConsola(valor) {
    console.log("El valor:", valor);
  }

  
  mostrarValorInicial() {
    console.log("Valor inicial del constructor:", this.valorInicial);
    return this.valorInicial;
  }
}

const operacion1 = new Operaciones("Texto de prueba");
operacion1.sumarDosNumeros(10, 20); 

operacion1.mostrarEntradaPorConsola(301);

operacion1.mostrarValorInicial();

//Ejercicio 3

// El set y get se utilizan para obtener el valor de una propiedad para luego cambiar ese valor como querramos,
//el get obtiene el valor y el set lo cambia a cualquiera que queramos que sea
class Coche {
  constructor(marca, modelo, numPuertas) {
    this.marca = marca;
    this.modelo = modelo;
    this.numPuertas = numPuertas;
  }

  mostrarDatos() {
    console.log(
      "O coche é un modelo",
      this.modelo,
      "marca",
      this.marca,
      "e ten",
      this.numPuertas,
      "portas"
    );
  }

  set cambiarNumPuertas(nuevoNumero) {
    this.numPuertas = nuevoNumero;
  }

  get devolverNumPuertas() {
    return this.numPuertas;
  }
}

const coche1 = new Coche("Peugeot", "208", 4);

coche1.mostrarDatos();//aquí tiene 4 puertas


console.log("Puertas iniciales:", coche1.devolverNumPuertas);

coche1.cambiarNumPuertas = 3;

//Aquí muestra un número de puertas distintos gracias al set y get
console.log("Puertas cambiadas:", coche1.devolverNumPuertas);




