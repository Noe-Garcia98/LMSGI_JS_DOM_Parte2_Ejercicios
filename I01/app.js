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
}
seleccionar.addEventListener("click", alternarSeleccion);