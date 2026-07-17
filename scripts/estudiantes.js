// ===========================
// ELEMENTOS DEL DOM
// ===========================

const modal = document.getElementById("modal");

const btnNuevo = document.getElementById("btnNuevo");

const btnCancelar = document.querySelector(".btn-cancelar");

const formulario = document.getElementById("formEstudiante");

const tabla = document.getElementById("tablaEstudiantes");

const buscar = document.getElementById("buscar");


// Inputs

const nombre = document.getElementById("nombre");
const documento = document.getElementById("documento");
const correo = document.getElementById("correo");
const curso = document.getElementById("curso");
const estado = document.getElementById("estado");



// ===========================
// DATOS
// ===========================


let estudiantes = JSON.parse(
    localStorage.getItem("estudiantes")
) || [

    {
        nombre:"Juan Pérez",
        documento:"1001234567",
        correo:"juan@gmail.com",
        curso:"ADSO",
        estado:"Activo"
    },

    {
        nombre:"María Gómez",
        documento:"1009876543",
        correo:"maria@gmail.com",
        curso:"ADSO",
        estado:"Activo"
    }

];



// Variable para editar

let editando = false;

let indiceEditar = null;




// ===========================
// GUARDAR DATOS
// ===========================


function guardarDatos(){

    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );

}




// ===========================
// MOSTRAR ESTUDIANTES
// ===========================


function mostrarEstudiantes(lista = estudiantes){


    tabla.innerHTML="";



    lista.forEach((estudiante,index)=>{


        tabla.innerHTML += `

        <tr>


            <td>

                <div class="student-info">

                    <div class="avatar">

                        ${estudiante.nombre.charAt(0)}

                    </div>


                    <span>
                        ${estudiante.nombre}
                    </span>

                </div>


            </td>



            <td>
                ${estudiante.documento}
            </td>



            <td>
                ${estudiante.correo}
            </td>



            <td>

                <span class="course">

                    ${estudiante.curso}

                </span>

            </td>



            <td>

                <span class="status ${estudiante.estado.toLowerCase()}">

                    ${estudiante.estado}

                </span>

            </td>



            <td>


                <div class="actions">


                    <button 
                    class="btn-view">

                        <i class="fa-solid fa-eye"></i>

                    </button>



                    <button 
                    class="btn-edit"
                    onclick="editarEstudiante(${index})">

                        <i class="fa-solid fa-pen"></i>

                    </button>




                    <button 
                    class="btn-delete"
                    onclick="eliminarEstudiante(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>


                </div>


            </td>



        </tr>

        `;


    });


}




mostrarEstudiantes();





// ===========================
// ABRIR MODAL
// ===========================


btnNuevo.addEventListener("click",()=>{


    editando=false;

    formulario.reset();


    modal.style.display="flex";


});






// ===========================
// CERRAR MODAL
// ===========================


btnCancelar.addEventListener("click",()=>{


    modal.style.display="none";

    formulario.reset();


});







// ===========================
// GUARDAR ESTUDIANTE
// ===========================


formulario.addEventListener(
"submit",
(e)=>{


e.preventDefault();



let estudiante = {


    nombre:nombre.value,

    documento:documento.value,

    correo:correo.value,

    curso:curso.value,

    estado:estado.value


};





if(editando){


    estudiantes[indiceEditar]=estudiante;


}
else{


    estudiantes.push(estudiante);


}




guardarDatos();


mostrarEstudiantes();



modal.style.display="none";


formulario.reset();


});









// ===========================
// ELIMINAR
// ===========================


function eliminarEstudiante(index){


    let confirmar = confirm(
        "¿Deseas eliminar este estudiante?"
    );



    if(confirmar){


        estudiantes.splice(index,1);


        guardarDatos();


        mostrarEstudiantes();


    }


}







// ===========================
// EDITAR
// ===========================


function editarEstudiante(index){


    let estudiante = estudiantes[index];


    nombre.value = estudiante.nombre;

    documento.value = estudiante.documento;

    correo.value = estudiante.correo;

    curso.value = estudiante.curso;

    estado.value = estudiante.estado;



    editando=true;


    indiceEditar=index;


    modal.style.display="flex";


}







// ===========================
// BUSCADOR
// ===========================


buscar.addEventListener(
"keyup",
()=>{


    let texto = buscar.value.toLowerCase();



    let resultado = estudiantes.filter(
    estudiante=>{


        return(

            estudiante.nombre
            .toLowerCase()
            .includes(texto)


            ||

            estudiante.documento
            .includes(texto)


            ||

            estudiante.curso
            .toLowerCase()
            .includes(texto)


        );


    });



    mostrarEstudiantes(resultado);


});