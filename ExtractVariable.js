//Antes de factorizar

function renderBanner() {
  if ((platform.toUpperCase().indexOf("MAC") > -1) &&
       (browser.toUpperCase().indexOf("IE") > -1) &&
        wasInitialized() && resize > 0 )
  {
    // do something
  }
}




//Después de factorizar:

void renderBanner() {
  final boolean isMacOs = platform.toUpperCase().indexOf("MAC") > -1;
  final boolean isIE = browser.toUpperCase().indexOf("IE") > -1;
  final boolean wasResized = resize > 0;

  if (isMacOs && isIE && wasInitialized() && wasResized) {
    // do something
  }
}





//Ejemplo refactorizado:

function renderBanner() {
  const isMacOs = platform.toUpperCase().indexOf("MAC") > -1;
  const isIE = browser.toUpperCase().indexOf("IE") > -1;
  const wasResized = resize > 0;

  if (isMacOs && isIE && wasInitialized() && wasResized) {
    // do something
  }
}

const platform = "MacOS";
const browser = "IE 11";
const resize = 1;
function wasInitialized() { return true; }

renderBanner();

/* EXPLICACIÓN: Se aplicó "Extract Variable". Al mover partes de una expresión 
   compleja a variables con nombres claros (como 'isMacOs'), el código se vuelve 
   autodocumentado y esto facilita la depuración ya que es más fácil 
   poner un punto de interrupción y ver exactamente qué parte de la condición 
   está fallando. */