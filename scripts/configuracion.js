const formulario =
document.getElementById(
"formConfiguracion"
);



const nombre =
document.getElementById(
"nombre"
);



const correo =
document.getElementById(
"correo"
);



const password =
document.getElementById(
"password"
);



const notificaciones =
document.getElementById(
"notificaciones"
);






// Cargar datos guardados


let configuracion =
JSON.parse(
localStorage.getItem("configuracion")
) || {};





nombre.value =
configuracion.nombre || "";



correo.value =
configuracion.correo || "";



notificaciones.checked =
configuracion.notificaciones || false;







// Guardar cambios


formulario.addEventListener(
"submit",
(e)=>{


e.preventDefault();




let datos = {


nombre:nombre.value,


correo:correo.value,


password:password.value,


notificaciones:notificaciones.checked


};





localStorage.setItem(
"configuracion",
JSON.stringify(datos)
);




alert(
"Configuración guardada correctamente 💜"
);



password.value="";



});