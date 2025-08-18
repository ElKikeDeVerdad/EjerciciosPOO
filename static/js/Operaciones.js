export class Calculadora{

    sumaDosNumeros(a,b){
        return a+b;
    }



    restaDosNumeros(a,b){
        return a-b;
    }

    multiplicaDosNumeros(a,b){
        return a*b
    }

    dividirDosNumeros(a,b){
        return a/b
    }



  operar(operacion, a, b) {
    let resultado;

    // switch para seleccionar la operación
    switch (operacion) {
      case 'suma':
        resultado = this.sumaDosNumeros(a, b);
        break;
      case 'resta':
        resultado = this.restaDosNumeros(a, b);
        break;
      case 'multiplicacion':
        resultado = this.multiplicaDosNumeros(a, b);
        break;
      case 'division':
        if (b === 0) {
          return "Error: División por cero no permitida.";
        }
        resultado = this.dividirDosNumeros(a, b);
        break;
        
      default:
        return "Operación no válida o no seleccionada.";
    }

    return resultado;
  }
}
