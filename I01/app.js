const ficha = document.querySelector("#ficha");
const seleccionar = document.querySelector("#seleccionar");

function alternarSeleccion(){
   const activa = ficha.classList.toggle("seleccionada");
   if (activa === true){
    seleccionar.textContent = "Quitar de mi selección";
   } else {
    seleccionar.textContent = "Añadir a mi seleccion";
   }
    seleccionar.setAttribute("aria-pressed", String(activa));
    console.log(activa);
}
seleccionar.addEventListener("click", alternarSeleccion);

/* toggle() devuelve true si la clase se ha añadido y false si se ha eliminado.
sirve para cambiar el area-pressed porque al cambiar el estado de la clase el area-pressed refleja ese cambio */