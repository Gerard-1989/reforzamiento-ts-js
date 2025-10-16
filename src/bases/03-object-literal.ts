// 🧱 Creamos un objeto con varios datos
const ironman = {
  firstName: "Tony",
  lastName: "Stark",
  age: 35,
  address: { // 📦 Esto es otro objeto dentro (una “subcarpeta”)
    postalCode: "08004",
    city: "Los Angeles",
  },
};

// 🧩 Hacemos una copia del objeto usando el operador spread (...)
const spiderman = { ...ironman };
// 🧠 Esto copia los datos principales (nombre, edad, etc.),
//    pero el objeto "address" sigue siendo el mismo (no se crea uno nuevo).
// ⚠️ El campo "address" se comparte entre los dos objetos (misma referencia).

spiderman.firstName = "Peter";
spiderman.lastName = "Parker";
spiderman.age = 25;
// ✅ Cambios seguros (no afectan a ironman)

spiderman.address.city = "New York";
// ⚠️ Aquí cambia el valor dentro del objeto "address".
//    Como ironman y spiderman comparten el mismo "address",
//    el cambio también afecta a ironman.

console.log(ironman, spiderman);
// 🧾 Resultado:
// ironman.address.city → "New York"
// spiderman.address.city → "New York"
// 💡 Aunque parezcan objetos distintos, *comparten la misma dirección interna*.
