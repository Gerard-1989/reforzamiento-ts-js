const myArray: number[] = [1, 2, 3, 4, 5, 6];

// Creamos una copia del array usando el operador spread (...)
const myArray2 = [...myArray]; 
// ... es el spread operator, copia los elementos del array
// Esto crea una copia superficial (shallow copy): myArray2 es un array nuevo independiente de myArray

myArray2.push(7); 
// push() agrega un elemento al final del array
// Solo afecta a myArray2, myArray original permanece igual

console.log({ myArray, myArray2 });
/* Resultado:
                 myArray: [1, 2, 3, 4, 5, 6],      // array original sin cambios
                 myArray2: [1, 2, 3, 4, 5, 6, 7]  // copia con el nuevo elemento
*/





                    //           Nota extra sobre objetos dentro de arrays:

// Si el array contiene objetos, la copia con ... solo copia las referencias a esos objetos.
// Esto significa que el array nuevo es independiente (puedes hacer push, pop, etc. sin afectar al original),
// pero **los objetos dentro siguen siendo los mismos, así que cambiar una propiedad de un objeto en la copia
// también cambiará esa propiedad en el array original.
