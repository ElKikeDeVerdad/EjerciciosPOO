class Facturas {
  constructor() {
    this.factura1 = {
      producto: {
        numDias: 5,
        tipoClase: "presencial",
        asignatura: "programacion"
      }
    };

    this.arrayFacturas = [];
  }

  // Método que muestra los valores de factura1 con for...in
  mostrarFactura1() {
    console.log("Valores de factura1:");
    for (let key in this.factura1.producto) {
      console.log(key, ":", this.factura1.producto[key]);
    }
  }

  // Método que recibe un array desde fuera y lo guarda
  guardarArrayFacturas(array) {
    this.arrayFacturas = array;
  }

  // Método que lee la variable interna (arrayFacturas) y la muestra
  mostrarArrayFacturas() {
    console.log("Array de facturas:");
    for (let i = 0; i < this.arrayFacturas.length; i++) {
      console.log("Factura", i + 1, ":", this.arrayFacturas[i]);
    }
  }
}

const gestor = new Facturas();

// 1) Mostrar factura1 for...in
gestor.mostrarFactura1();


// 2) Creacion de array
const facturasExternas = [
  { id: 1, cliente: "Ana", importe: 200 },
  { id: 2, cliente: "Luis", importe: 350 },
  { id: 3, cliente: "María", importe: 150 }
];

// 3) Guardar array en la clase
gestor.guardarArrayFacturas(facturasExternas);

// 4) Se muestra desde otro método
gestor.mostrarArrayFacturas();
