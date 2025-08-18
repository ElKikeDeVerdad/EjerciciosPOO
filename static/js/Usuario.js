
//Ejercicio 1
class Usuario {
  nombre;
  apellido1;
  apellido2;
  email;
  fecha_de_nacimiento;

  constructor({ nombre, apellido1, apellido2, email, fecha_de_nacimiento }) {
    this.nombre = nombre;
    this.apellido1 = apellido1;
    this.apellido2 = apellido2;
    this.email = email;
    this.fecha_de_nacimiento = fecha_de_nacimiento;
  }

  creacionUsuario() {
    console.log(`Hola, su nombre es ${this.nombre} ${this.apellido1} ${this.apellido2}, su correo es ${this.email}, y su fecha de nacimiento es ${this.fecha_de_nacimiento}`);
  }
}

const datosUsuario = {
  nombre: "Jose",
  apellido1: "Saavedra",
  apellido2: "Hernandez",
  email: "correoejemplo@gmail.com",
  fecha_de_nacimiento: "01/08/96"
};

//Instancia
const usuario1 = new Usuario(datosUsuario);

//Método
usuario1.creacionUsuario();

//Ejercicio 2
class Concatear_Texto {
Texto_1;
Texto_2;

constructor({Texto_1,Texto_2}){
    this.Texto_1 = Texto_1;
    this.Texto_2 = Texto_2;
}

concatenar(){
const textoConcatenado = this.Texto_1 + " " + this.Texto_2;
console.log("El texto concatenado es: ", textoConcatenado)
}
}
//Instancia
const frase = new Concatear_Texto("Este es el primer texto","Este es el segundo texto")
//Método
 frase.concatenar();

 
//Ejercicio 3








/* class Usuario { 
    #email;
    static nome;
    static idade;
    constructor(nome,email,idade){
        this.nome = nome;
        this.#email= email;
        this.idade = idade;
    }


datosUsuario(){
    return{
        nome: this.nome,
        email: this.email,
        idade: this.idade,
    }
}
static infoUsuario(){
    return `${this.nome} esta com ${this.idade} anos e seu email e ${this.#email}`

}

}
module.exports = Usuario */