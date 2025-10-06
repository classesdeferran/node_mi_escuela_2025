// Para una escuela de idiomas, hace falta saber:
// 1) que alumnos son menores de edad, ya que se pasa la información de su asistencia a los padres
// 2) que alumnos son mayores de 65, ya que disponen de un descuento en la matrícula, a razón de
// un 5% por cada año que pasen de 64.

// Función que indique para los alumnos menores de edad
// su nombre, cuantos años tienen y cuantos días les faltan para cumplir 18
// De este modo:
// Pepa Pi tienes 17 años y te faltan 32 días para cumplir 18 años.

// Función que indique que alumnos pasan de 65 años, a qué descuento tienen derecho y
// cuanto costaría su matrícula. Por ejemplo:
// Pau Guerra tienes 66 años, tu descuento es del 10% y el importe de tu matrícula es de 225 € 


// const fs = require('node:fs')

// const alumnoFS = fs.readFileSync('alumnos.js', "utf-8", (error) => {
//     if (error) {console.log(error);}
//     console.log("Lectura correcta");
// })
// console.log( alumnoFS);

// const {readFileSync} = require('node:fs')
// const alumnoFS2 = readFileSync('alumnos.js', "utf-8", (error) => {
//     if (error) {console.log(error);}
//     console.log("Lectura correcta");
// })
// console.log( alumnoFS);

const {alumnos , precioBaseMatricula} = require('./alumnos_commonjs.cjs');

console.log(alumnos);
console.log(precioBaseMatricula);
