
document.addEventListener("DOMContentLoaded", () => {
  
    const botonMensaje = document.getElementById("btnMensaje");
    const contenedorTexto = document.getElementById("dynamicMessage");

    const nuevoMensaje = "«Cuidar el entorno de Arrazola es tarea de todos. ¡Gracias por sumarte a la cultura del reciclaje con nuestro equipo!»";

    
    if (botonMensaje && contenedorTexto) {
        
        botonMensaje.addEventListener("click", () => {
            

            alert(nuevoMensaje);
            
            contenedorTexto.textContent = nuevoMensaje;
            contenedorTexto.classList.add("show");
            
            botonMensaje.textContent = "¡Mensaje Enviado! 🌿";
            botonMensaje.style.background = "#1e4a2a"; 
            
         
            setTimeout(() => {
                botonMensaje.textContent = "Mostrar Lema";
                botonMensaje.style.background = "";
            }, 3000);
        });
    }
});