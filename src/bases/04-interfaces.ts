interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: Address; // aquí decimos que "address" tiene que seguir el modelo de la interface Address
}

interface Address { // 🏠 Esta interface define cómo debe ser un objeto de tipo "Address"
     postalCode: string;
     city: string;
}

// 🕸️ Ejemplo de uso: creamos un objeto que siga el molde de Person
const spiderman: Person = {  // Crea una constante llamada spiderman, y asegúrate de que sea un objeto con la forma que marca la interface Person.
    firstName: "Peter",
    lastName: "Parker",
    age: 22,
    address: {     // cumple: es un objeto con postalCode y city
        postalCode: "ABC-1234",
        city: "New York",
    },
};

console.log(spiderman);


//                                         Qué es una interface
//              Una interface es como un molde o plantilla que define cómo debe ser un objeto.
//              Sirve para decirle a TypeScript: “este objeto debe tener estas propiedades y de estos tipos”.


//                                           Para qué sirve
//                              Te obliga a mantener una estructura clara.
//                 Evita errores si te olvidas una propiedad o escribes un tipo incorrecto.
//                              Hace tu código más fácil de leer y mantener.
