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


 
const useState = (primerString: string) => {
    return [
        primerString,
        (recibirStringParaImprimirConsola: string) => {
            console.log(recibirStringParaImprimirConsola);
        },
    ] as const;
};

const [name, setName] = useState('Goku');
console.log(name);       // Goku
setName('Vegeta');       // Imprime "Vegeta"
