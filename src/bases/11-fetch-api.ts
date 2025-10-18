// 🔹 Guardamos nuestra clave personal para usar la API de Giphy
//    (sirve para identificarnos ante el servidor de Giphy)
const API_KEY = "OHIyuVIpkGsF3DWKHiug6c1Y7wg1qDEU";

// 🔹 Hacemos una petición HTTP usando 'fetch'
//    - 'fetch' es una función de JavaScript que pide datos a una URL (como una API).
//    - Devuelve una PROMESA que se cumplirá cuando el servidor responda.
const myRequest = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
    // 🔹 Plantilla con comillas invertidas (``) → nos permite insertar variables dentro del texto con ${...}
);

// 🔹 Encadenamos la promesa igual que con cualquier 'new Promise'
myRequest
    .then((response) => {
        // 🔹 Este primer '.then()' se ejecuta cuando la promesa del fetch se cumple,
        //    o sea, cuando el servidor respondió (aunque todavía no tenemos los datos legibles).
        // 🔹 'response' es un objeto que representa la respuesta HTTP del servidor.
        //    Incluye información como status (200, 404...), cabeceras, etc.

    })
    .then((data) => {
        // 🔹 Este segundo '.then()' se ejecuta cuando la promesa de response.json() se cumple.
        // 🔹 'data' → contiene el JSON completo con los datos que envió la API.

        // 🔹 Aquí accedemos al objeto concreto dentro del JSON:
        //    - data.data → primer 'data' es la respuesta principal
        //    - .images.original.url → dentro de esa respuesta está la imagen original
        const imageUrl = data.data.images.original.url;

        // 🔹 Mostramos la URL de la imagen en consola para comprobar que funciona
        console.log(imageUrl);

        // 🔹 Creamos una etiqueta <img> en el documento HTML
        const imgElement = document.createElement("img");

        // 🔹 Le decimos que su fuente (src) sea la URL del GIF que recibimos de la API
        imgElement.src = imageUrl;

        // 🔹 Finalmente, insertamos esa imagen en el <body> del documento
        document.body.append(imgElement);
    })
    .catch((error) => {
        // 🔹 .catch() se ejecuta si algo falla en cualquiera de los pasos anteriores:
        //    - si fetch no puede conectar con el servidor
        //    - si la API da un error
        //    - o si hubo un problema al convertir los datos a JSON
        // 🔹 'error' → contiene el motivo del fallo
        console.error(error);
        // 🔹 console.error() → muestra el error en rojo en la consola (más llamativo que console.warn)
    });
