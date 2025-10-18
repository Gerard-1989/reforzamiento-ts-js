 
 
               // new Promise crea una tarea que va a tardar y te deja decidir cuándo termina bien (resolve) o cuándo falla (reject).
const myPromise = new Promise((resolve, reject) => {
    // 🔹 'resolve' y 'reject' son dos funciones que nos da automáticamente la promesa.
    //    - resolve(valor) → se llama cuando la operación terminó bien.
    //    - reject(error) → se llama cuando algo salió mal.
    // 🔹 Podemos usar cualquiera de las dos según lo que pase.
    setTimeout(() => {
        // 🔹 'setTimeout' simula una tarea que tarda 2 segundos (2000 ms)
        resolve(100);
        // 🔹 Aquí decidimos que todo fue bien, por eso llamamos a resolve(100)
        //    - '100' es el valor que "entrega" la promesa al cumplirse.
        //    - Ese valor lo recibiremos más adelante en el .then()

        // Ejemplo 2: si quisieras forzar un error, lo cambiarías así:
        // reject("Hubo un error");   ✅ <- así tal cual lo escribiste.
    }, 2000);
});


            // 🔹 Hasta aquí, 'myPromise' es una promesa que se cumplirá dentro de 2 segundos.
            // 🔹 'myPromise' → es una variable que guarda esa promesa.
            //    Podemos pensar que "promete" darnos un valor (100) dentro de un rato.



// 🔹 Encadenamos la promesa → significa que le decimos qué hacer cuando termine.
//    Usamos los métodos .then(), .catch() y .finally() para controlar los resultados.
myPromise
    .then((myMoney) => {
        // 🔹 .then() se ejecuta si la promesa se cumple (resolve).
        // 🔹 (myMoney) es un nombre de variable que tú eliges.
        //    Recibe el valor que pusimos en resolve(100).
        //    O sea: myMoney === 100
        console.log(`tengo mi dinero ${myMoney}`);
    })
    .catch((reason) => {
        // 🔹 .catch() se ejecuta si la promesa falla (reject).
        // 🔹 (reason) → recibe el valor que pasamos en reject("algo falló")
        // 🔹 console.warn → muestra un mensaje de advertencia en color amarillo/naranja en la consola.
        console.warn(reason);
    })
    .finally(() => {
        // 🔹 .finally() se ejecuta SIEMPRE, haya fallado o no la promesa.
        console.log("pues a seguir adelante");
    });
