//Remove Assignments to Parameters

//ANTES DE REFACTORIZAR

int discount(int inputVal, int quantity) {
  if (quantity > 50) {
    inputVal -= 2;
  }
  // ...
}




// DESPUÉS DE REFACTORIZAR:

int discount(int inputVal, int quantity) {
  int result = inputVal;
  if (quantity > 50) {
    result -= 2;
  }
  // ...
}



//EJEMPLO REFACTORIZADO

const valorInicial = 100;
const cantidadComprada = 60;

const totalConDescuento = calcularDescuento(valorInicial, cantidadComprada);

console.log("Valor Original: " + valorInicial); // Sigue siendo 100
console.log("Total con Descuento: " + totalConDescuento); // Es 98

/* EXPLICACIÓN: Se aplicó "Split Temporary Variable". Nunca es recomendable 
   reutilizar una variable o un parámetro para dos cosas distintas, al usar 
   una variable dedicada ('resultado') el código es más seguro.
*/