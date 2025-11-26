async function obtenerUsuarios() {
try {
   const respuesta = await fetch ('https://demo9641150.mockable.io/carreras');
   const datos = await respuesta.json();
   cargacarreras(datos);
}catch (error) {
   console.error('Error: ',error);
}
}
obtenerUsuarios();

function cargacarreras(datos){
  let nuevoElemento ="";
  let career = document.getElementById('carreras');
 
  for (let i=0;i<datos.carreras.length;i++){
    nuevoElemento = document.createElement("option");
    nuevoElemento.setAttribute("value", datos.carreras[i].id);
    nuevoElemento.innerHTML = datos.carreras[i].nombre;
   
    career.appendChild(nuevoElemento);
  }
}

document.addEventListener('DOMContentLoaded', () => {
    obtenerUsuarios();
    listaEstudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

    const form = document.getElementById("formEstudiantes");
    if (form) {
        form.addEventListener("submit", function(e){
            e.preventDefault();

            let estudiante = {
                nombres: document.getElementById("nombres").value,
                apellidos: document.getElementById("apellidos").value,
                edad: document.getElementById("edad").value,
                carrera: document.getElementById("carreras").value,
                estrato: document.getElementById("estrato").value
            };

            listaEstudiantes.push(estudiante)
            localStorage.setItem("estudiantes", JSON.stringify(listaEstudiantes))

            form.reset();
            listarEstudiantes();
        });
    }
    listarEstudiantes();
});

function cargacarreras(datos){
    let career = document.getElementById('carreras');
    
    for (let i = 0; i < datos.carreras.length; i++){
        let nuevoElemento = document.createElement("option")
        nuevoElemento.setAttribute("value", datos.carreras[i].id)
        nuevoElemento.innerHTML = datos.carreras[i].nombre;
        career.appendChild(nuevoElemento);
    }
}

let listaEstudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

function listarEstudiantes() {
    let tabla = document.querySelector("#tablaEstudiantes tbody");
    if (!tabla) return;

    tabla.innerHTML = ""
    let listaEstudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

    listaEstudiantes.forEach((est, indice) => {
        let fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${indice}</td>
            <td>${est.nombres}</td>
            <td>${est.apellidos}</td>
            <td>${est.edad}</td>
            <td>${est.carrera}</td>
            <td>${est.estrato}</td>
        `;

        tabla.appendChild(fila);
    });
}

function eliminarEstudiante() {
    let id = parseInt(document.getElementById("idEliminar").value);

    listaEstudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
    
    if (id >= 0 && id < listaEstudiantes.length) {
        listaEstudiantes.splice(id, 1);
        localStorage.setItem("estudiantes", JSON.stringify(listaEstudiantes));
        document.getElementById("mensajeEliminar").innerText = "Estudiante eliminado correctamente";
    } else {
        document.getElementById("mensajeEliminar").innerText = "ID inválido";
    }
    
    document.getElementById("idEliminar").value = "";
    listarEstudiantes();
}