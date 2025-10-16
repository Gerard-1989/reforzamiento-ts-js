const saludo = (name: string): string => { 
              // ↑ 'name: string' → parámetro que recibirá un texto (string)
                          // ↑ ': string' → indica que esta función devolverá un texto (string)
    
    return `Hola ${name}`; 
    // 'return' devuelve un string con el nombre incluido
};

// Llamamos a la función pasando "Gerard" como argumento
console.log(saludo("Gerard")); 

// (name: string) es el primer control 👉 “solo acepto textos como entrada”.
// : string es el segundo control 👉 “voy a devolver un texto como salida”.
// return \Hola ${name}` es **lo que realmente devuelve la función**, y debe coincidir con ese tipo prometido (string`).







interface User {
    id: string;
    username: string;
}

const Usuario = (): User => ({
    // El : User es como un “contrato” que dice:
    // “Esta función garantiza que siempre devolverá un objeto que cumple con User”.
    id: 'ABC-123',
    username: 'Ramon',
});

// TypeScript (y JavaScript) entiende que lo que está dentro de los paréntesis se devuelve automáticamente.
// 🔸 En resumen:
//      Si usas { ... } → necesitas return.
//      Si usas ({ ... }) → no hace falta return, porque se devuelve automáticamente lo que hay dentro.

console.log(Usuario());




const myNumbers: number[] = [1, 2, 3, 4, 5];

// 1️⃣ Usando una función normal como callback
myNumbers.forEach(function(value) {
    // 'value' representa cada elemento del array mientras se recorre
    console.log({ value }); 
    // Imprime un objeto con la propiedad 'value' 
    // Ej: { value: 1 }, { value: 2 }, ...
});


// Usamos forEach con arrow function recibiendo solo el valor actual
myNumbers.forEach((value) => {
    // 'value' es cada elemento del array mientras se recorre
    // TypeScript sabe que 'value' es number porque myNumbers es number[]
    console.log(value); 
    // Imprime cada número por separado:
    // 1
    // 2
    // 3
    // 4
    // 5
});


// 2️⃣ Usando arrow function con los tres parámetros de forEach
myNumbers.forEach((value, index, arr) => {
    // value  -> el elemento actual del array
    // index  -> la posición del elemento dentro del array
    // arr    -> el array completo sobre el que se está iterando
    console.log(value, index, arr);
    // Ejemplo de salida:
    // 1 0 [1,2,3,4,5]
    // 2 1 [1,2,3,4,5]
    // ...
});


// 3️⃣ Pasando console.log directamente como callback
myNumbers.forEach(console.log);
// Esto también funciona porque console.log puede recibir varios parámetros.
// Nota: aquí cada iteración pasa automáticamente:
// value, index y el array como argumentos a console.log
// Por eso imprime algo como:
// 1 0 [1,2,3,4,5]
// 2 1 [1,2,3,4,5]
// ...
// ⚠️ Pero no es muy común hacerlo así en producción, 
// porque no siempre queremos que se impriman los tres parámetros.
