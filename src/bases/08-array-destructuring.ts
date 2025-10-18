const characterName = ["Goku", "Vegeta", "Trunks"];

                                                // =======================
                                                // DESCTRUCTURACIÓN DE ARRAYS
                                                // =======================

                                                // Paso 1: Identificar el array → characterName
                                                // Paso 2: Elegir las posiciones que queremos sacar
                                                // Paso 3: Crear variables → usamos comas para saltarnos elementos

const [, , p1] = characterName;
// 👉 Aquí estamos sacando el tercer elemento (índice 2) y guardándolo en "p1"
// Los dos primeros elementos los ignoramos con las comas

console.log({ p1 });
// 👉 muestra: { p1: "Trunks" }

// 🔹 Función que devuelve un array (tipo tuple)
const returnsArrayFn = () => {
    return ["ABC", 123] as const;
    // "as const" convierte el array en un tuple de longitud fija, y asegura que el primer elemento SIEMPRE es un STRING literal y el segundo SIEMPRE es un NUMBER literal
};

// Paso 1: llamar a la función que devuelve un array
// Paso 2: desestructurar el array en variables (las variables son letras y numero que contienen "ABC" y 123)
const [letras, numeros] = returnsArrayFn();

console.log(letras, numeros);
// 👉 muestra: "ABC", 123











/* 
                                                        =======================
                                                        =======================
                                                        TAREA: IMPLEMENTAR useState
                                                        =======================
                                                        =======================

 Crea una función llamada useState. Debe cumplir con los siguientes requisitos:

 Requisitos
 La función debe llamarse useState.

 Debe retornar un arreglo con dos elementos:

 #1 - Un string (el valor inicial).

 #2 - Una función anónima de flecha que:

 Recibe un string.
 Imprime ese string en consola. */


 
// Esta función useState recibe un valor inicial (un string) 
const useState = (valorInicial: string) => {
    return [
        valorInicial, // → este es el valor "estado" inicial
        (nuevoValor: string) => { // ← esta función es lo que llamamos `actualizarEstado`
            // 🔹 "nuevoValor" es el argumento que le pasamos cuando queremos actualizar
            // 🔹 En React real, aquí se cambiaría el estado y se haría un re-render
            // 🔹 En nuestra versión solo imprime el valor recibido
            console.log(nuevoValor);
        },
    ] as const; // 'as const' asegura que TypeScript mantenga la tupla como [string, función]
};

// Desestructuramos el array que devuelve useState
const [estado, actualizarEstado] = useState('Goku');

console.log(estado);        // Imprime: Goku
actualizarEstado('Vegeta'); // no estás viendo “Vegeta” porque estado cambió, sino porque la función actualizarEsado hace un console.log internamente.


// 🔑 NOTA IMPORTANTE:
// 'estado' **no cambia** después de llamar a actualizarEstado
// porque la función que devolvimos NO modifica el valor, solo lo imprime

