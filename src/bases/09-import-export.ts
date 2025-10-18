import { heroes, type Hero, Owner } from "../data/heros.data";


// 🔹 Función que recibe un id y devuelve un héroe o undefined
const getHeroById = (id: number): Hero | undefined => {
    // 🔹 id: number → el parámetro que recibe la función
    // 🔹 : Hero | undefined → indica el tipo de dato que devuelve la función
    //    - Hero → devuelve un objeto que sigue la interfaz Hero
    //    - undefined → devuelve nada si no encuentra el héroe

    // 🔹 const hero → declaramos una variable local que guardará el resultado de la búsqueda
    const heroeEncontrado = heroes.find((buscandoElHeroe) => {
        // 🔹 heroes.find → método de array que busca el primer elemento que cumpla la condición
        // 🔹 (buscandoElHeroe) => {} → es una variable temporal que solo vive dentro del .find(). Representa el héroe actual que estamos mirando.
  
        return buscandoElHeroe.id === id;
        // 🔹 buscandoElHeroe → el héroe actual que se está revisando dentro del .find()
        // 🔹 Compara el id del héroe actual con el id buscado del console.log
        // 🔹 true → este es el héroe que queremos, false → seguimos buscando
    });

    return heroeEncontrado;
    // 🔹 Devuelve el héroe encontrado por .find
    // 🔹 Si no encontró ninguno, devuelve undefined
};

// 🔹 aqui el 1 es el parametro de la funcion.
console.log(getHeroById(1));
// ➡ Devuelve: { id: 1, name: "Batman", owner: "DC" }





                                                    //     =======================
                                                    //     =======================
                                                    //             TAREA
                                                    //     =======================
                                                    //     =======================
/*
🔹 🔹 crear funcion arrow con nombre getHeroesByOwner => Hero[]
🔹 🔹 filtrar herores por su propietario
🔹 🔹 parametro que recibira Owner - El propietario por el cual filtrar (DC o MARVEL) usar la enumeracion Owner
🔹 🔹 returns Array de heroes pertenecientes al propietario

🔹 🔹 el console.log (getHereoesByOwner('Marvel')) la funcin hay q usarla en el main.ts
*/


export const getHeroesByOwner = ( owner: Owner ):Hero[] => {
    const ownerEncontrado = heroes.filter((buscandoElOwner) => {
        return buscandoElOwner.owner === owner;
    })
    return ownerEncontrado;
}; 

//  he tingut el fallo del filter q no sabia/enrecordaba q per recorre un ARRAY es filter i no find, tambe havia posat Owner.find en comptes de heroes tot lo demes ho he fet sol

