//ANTES DE REFACTORIZAR

boolean hasDiscount(Order order) {
  double basePrice = order.basePrice();
  return basePrice > 1000;
}





//DESPUÉS DE REFACTORIZAR:

boolean hasDiscount(Order order) {
  return order.basePrice() > 1000;
}




//EJEMPLO REFACTORIZADO:

function tieneDescuento(orden) {
  return orden.precioBase() > 1000;
}

const miOrden = {
  precioBase: () => 1200
};

if (tieneDescuento(miOrden)) {
  console.log("¡Se aplicó el descuento del 10%!");
}

/* EXPLICACIÓN: Se aplicó "Replace Temp with Query". Al eliminar variables 
   temporales que solo se usan una vez reducimos el número de líneas y 
   evitamos que las funciones crezcan sin sentido.

*/