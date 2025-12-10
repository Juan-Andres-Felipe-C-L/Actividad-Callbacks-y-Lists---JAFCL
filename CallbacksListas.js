//Realizado por: Juan Andrés Felipe Castro Londoño.
//EJERCICIOS DE CALLBACKS Y LISTAS:

//Ejercicio 1
function sumar(num1, num2){
    return num1 + num2;
}

function restar(num1, num2){
    return num1 - num2;
}

function multiplicar(num1, num2){
    return num1 * num2;
}

function operar(a, b, callback){
    return callback(a, b);
}

console.log(operar(5, 3, sumar));
console.log(operar(5, 3, restar));
console.log(operar(5, 3, multiplicar));

//Ejercicio 2
const nombres = ["Ana", "Luis", "Sofia", "Carlos"];
nombres.forEach((nombre, indice) => {
    console.log(`${indice+1}. ${nombre}`);
});

//Ejercicio 3
const precios = [100, 200, 300];
const preciosIva = precios.map(p => p + (p * 0.19));
console.log(preciosIva);

//Ejercicio 4
const edades = [12, 18, 20, 15, 30, 8];
const mayores18 = edades.filter(n => n >= 18);
console.log(mayores18);

//Ejercicio 5
const productos = [
{ id: 1, nombre: "mouse", precio: 50000 },
{ id: 2, nombre: "teclado", precio: 150000 },
{ id: 3, nombre: "monitor", precio: 900000 }
];

const productTeclado = productos.find(producto => producto.nombre === 'teclado');
console.log(productTeclado);

const  productMayor100 = productos.find(producto => producto.precio > 100000 && producto.precio < 200000);
console.log(productMayor100);

//RETO FINAL
const estudiantes = [
{nombre: "Ana", nota: 4.5},
{nombre: "Luis", nota: 3.2},
{nombre: "Carlos", nota: 2.8},
{nombre: "Sofía", nota: 4.8},
{nombre: "María", nota: 3.9}
];

const nombresEstudiantes = estudiantes.map(estudiante => estudiante.nombre);
console.log(nombresEstudiantes);

const aproboEstudientes = estudiantes.filter(estudiante => estudiante.nota > 3);
console.log(aproboEstudientes);

const estudianteNotaMayor = estudiantes.find(estudiante => estudiante.nota >= 4.5);
console.log(estudianteNotaMayor);


/*Hola instructor Alejandro, a través de este texto, le agradezco por darnos la guía para practicar acerca de JAVASCRIPT.
Doy gracias al Señor Jesucristo, quien es Dios, por ponerlo a usted en el camino de la vida de nosotros los aprendices de
la ficha número 3231651, para que pudieramos recibir de usted la impartición de su conocimiento. Gracias por enseñarnos
acerca de los fundamentos de diseño, para páginas web. 

No siendo más, me despido: Buen resto de noche.*/