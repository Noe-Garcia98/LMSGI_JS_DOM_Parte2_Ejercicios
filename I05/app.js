
const desplegable = document.querySelector("#servicio");
const titulo = document.querySelector("#titulo");
const importe = document.querySelector("#importe");
const detalle = document.querySelector("#detalle");


const servicios = [
  { nombre: "Revisión básica", precio: 25,
    detalle: "Diagnóstico y limpieza externa." },
  { nombre: "Instalación SSD", precio: 65,
    detalle: "Instalación y comprobación del disco." },
  { nombre: "Puesta a punto", precio: 40,
    detalle: "Actualización y revisión del equipo." }
];


function mostrarServicio(){
    const indice = Number(desplegable.value);
    const servicio = servicios[indice];
    titulo.textContent = servicio.nombre;
    importe.textContent = "Precio: " + (servicio.precio).toFixed(2);
    detalle.textContent = servicio.detalle;

    if (servicio === servicios[1]){
        console.log("Servicio: " + (titulo.textContent = servicio.nombre));
    }
}
desplegable.addEventListener("change", mostrarServicio);
mostrarServicio();