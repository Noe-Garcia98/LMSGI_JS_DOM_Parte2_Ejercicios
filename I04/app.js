const tareas = document.querySelectorAll(".tarea");
const marcar = document.querySelector("#marcar");
const quitar = document.querySelector("#quitar");
const resumen = document.querySelector("#resumen");

let cant = 0;

function destacarTodas() {
   
    for (let i = 0; tareas.length; i++){
        tareas[i].classList.add("destacada");
            if (cant < tareas.length){
                cant++;
            }
        resumen.textContent = cant + " tareas destacadas";
    }
}

function quitarDestacados() {
   
    for (let i = 0; tareas.length; i++){
        tareas[i].classList.remove("destacada");
         if (cant > tareas.length){
            cant--;
         }
        
        resumen.textContent = "Sin tareas destacadas";
    }
}

marcar.addEventListener("click", destacarTodas);
quitar.addEventListener("click", quitarDestacados);

function contains(){
    if (tareas[0] === destacarTodas){
        console.log("Primera destacada = true");
    } else{
        console.log("Primera destacada = false");
    }

}