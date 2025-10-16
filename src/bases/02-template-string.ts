const firstName = "Gerard";
const lastName = 'España';

const fullName = `${firstName} ${lastName}`; 
// 🧠 Template string (backticks) permite insertar variables directamente usando ${variable}
// 🔹 Aquí unimos firstName y lastName con un espacio entre ellos
// 🔹 El resultado es un string completo con el nombre completo, por ejemplo: "Gerard España"

console.log(fullName);




                                            // Incluir "" en un string y que se vean las ""


//                  const lastName = "O'Neal \"es el apellido de alguien\""; 

// 🧠 String con comillas dobles: para incluir comillas dobles dentro del texto hay que escapar con \"
// 🔹 Comillas simples ' dentro del string no necesitan escape




//                  const lastNameTemplate = `O'Neal "es el apellido de alguien"`; 

// 🧠 Template string (backticks) permite ' y " sin escape
// 🔹 También permite saltos de línea y expresiones ${variable} si quieres interpolar valores
