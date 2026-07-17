// ===========================
// DATOS DESDE LOCALSTORAGE
// ===========================


let estudiantes =
JSON.parse(localStorage.getItem("estudiantes")) || [];



let cursos =
JSON.parse(localStorage.getItem("cursos")) || [];



let tareas =
JSON.parse(localStorage.getItem("tareas")) || [];





// ===========================
// MOSTRAR ESTADISTICAS
// ===========================


document.getElementById(
"totalEstudiantes"
).innerHTML = estudiantes.length;



document.getElementById(
"totalCursos"
).innerHTML = cursos.length;





let pendientes = tareas.filter(
t=>t.estado==="Pendiente"
).length;



let finalizadas = tareas.filter(
t=>t.estado==="Finalizada"
).length;



document.getElementById(
"tareasPendientes"
).innerHTML = pendientes;



document.getElementById(
"tareasFinalizadas"
).innerHTML = finalizadas;








// ===========================
// TABLA CURSOS
// ===========================


const tabla =
document.getElementById(
"tablaReportes"
);



cursos.forEach(curso=>{


tabla.innerHTML += `

<tr>

<td>
${curso.nombre}
</td>


<td>
${curso.cantidad}
</td>


<td>
${tareas.length}
</td>


<td>

<span class="status">

${curso.estado}

</span>

</td>


</tr>

`;

});