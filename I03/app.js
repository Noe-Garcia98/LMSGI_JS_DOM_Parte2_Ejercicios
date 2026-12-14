const botonRestar = document.querySelector("#restar");
const botonSumar = document.querySelector("#sumar");
const resumen = document.querySelector("#resumen");

let cantidad = 0;
const max = 6;
const precio = 18;

function pintarResumen() {
    resumen.textContent = "Cantidad lotes: " + cantidad + ", Total: " + (cantidad * precio).toFixed(2) + " €";
    botonSumar.disabled = cantidad === max;
    botonRestar.disabled = cantidad === 0;
    console.log("Lotes: " + cantidad);
}

function aumentar() {
    if (cantidad < max) {
        cantidad++;
        pintarResumen();
    }
}

function disminuir() {
    if (cantidad > 0) {
        cantidad--;
        pintarResumen();
    }
}
pintarResumen();
botonSumar.addEventListener("click", aumentar);
botonRestar.addEventListener("click", disminuir);

/* Cantidad guarda el numero de lotes que el usuario selecciona. 
La funcion pintarResumen() es la que refleja su valor.
Se llama al cargar para que muestre el resumen inicial. */