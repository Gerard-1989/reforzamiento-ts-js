// Destructuración de objetos:
// Permite sacar propiedades de un objeto y asignarlas a variables de forma rápida


                                                                // =======================
                                                                // DESCTRUCTURACIÓN PASO A PASO
                                                                // =======================

                                                                // Paso 1: Identificar el objeto → person
                                                                // Paso 2: Elegir propiedades que queramos desestructurar → name, age, key
                                                                // Paso 3: Crear variables con mismo nombre → age, key
                                                                // Paso 4 (opcional): Renombrar variables → name: ironmanName


                                             //  📌 Nota resumida: “Saco propiedades de un objeto y las guardo en variables directamente.”



const person = {
    name: "Tony",
    age: 45,
    key: "Ironman",
};

// 🔹 Desestructuración:
// sacamos las propiedades del objeto y las guardamos en variables nuevas
// - age → crea una variable "age" con el valor 45
// - key → crea una variable "key" con el valor "Ironman"
// - name: ironmanName → saca "name", pero la guarda en una variable con otro nombre (ironmanName)
//   esto se hace para que no haya dos variables llamadas "name"
const { age, key, name: ironmanName } = person;

console.log({ ironmanName, age, key });
// 👉 muestra: { ironmanName: "Tony", age: 45, key: "Ironman" }

// 🔹 Definimos una interfaz (solo sirve para comprobar tipos en TypeScript)
// nos dice cómo debe ser el objeto que usemos (qué propiedades tiene y de qué tipo)
interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string; // el ? significa que "rank" es opcional
}

// 🔹 Creamos una función llamada "useContext"
// recibe un objeto del tipo Hero, y usamos desestructuración en los parámetros
// es decir, al entrar ya saca name, age, key y rank directamente del objeto
const useContext = ({ name, age, key, rank }: Hero) => {
    return {
        keyName: key, // renombramos "key" a "keyName"
        user: {
            name, // igual que name: name → crea user.name = "Tony"
            age, // igual que age: age → crea user.age = 45
        },
        rank: rank, // devuelve también el rank (si lo hubiera)
    };
};

// 🔹 Llamamos a la función pasándole el objeto "person"
const { rank, keyName, user } = useContext(person);

// 💡 Esto se usa cuando una propiedad que queremos está "dentro de otro objeto",
// es decir, una segunda capa. No es tan común como la desestructuración simple,
// pero sigue la misma lógica: abrir un objeto y sacar lo que hay dentro.
const { name } = user;

console.log({ rank, keyName, name });
// 👉 muestra: { rank: undefined, keyName: "Ironman", name: "Tony" }
// rank es undefined porque "person" no tenía rank
