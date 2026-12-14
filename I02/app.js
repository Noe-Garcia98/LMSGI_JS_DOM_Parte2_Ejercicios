const boton = document.querySelector("#ver");
const condiciones = document.querySelector("#condiciones");

function alternarCondiciones(){
   condiciones.hidden = !condiciones.hidden;
   const abierta = !condiciones.hidden;
   if (abierta) {
        boton.textContent = "Ocultar condiciones";
       boton.setAttribute("aria-expanded", "true");
   } else {
       boton.textContent = "Ver condiciones";
       boton.setAttribute("aria-expanded", "false");
   }
   console.log(abierta);
}
boton.addEventListener("click", alternarCondiciones);

/* La diferencia entre hidden=true y aria-expanded=false es que hidden=true oculta el contenido visualmente 
y aria-expanded=false indica que el contenido está oculto, pero no lo oculta visualmente. Son opuestos porque se ven desde 
distintas perspectivas, hidden dice si esta oculto y aria-expanded dice si esta expandido. */