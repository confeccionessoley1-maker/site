
document.addEventListener("DOMContentLoaded", function() {
    const formWhatsApp = document.getElementById('form-whatsapp');

    if(formWhatsApp) {
        formWhatsApp.addEventListener('submit', function(event) {
            event.preventDefault(); 

           
            const nombre = document.getElementById('nombre').value;
            const asunto = document.getElementById('asunto').value;
            const mensaje = document.getElementById('mensaje').value;

            
            const telefono = "573143103466"; 

           
            const textoMensaje = `¡Hola Confecciones Soley! 🪡✨%0A%0ASoy *${nombre}*.%0A%0A*Me interesa:* ${asunto}%0A*Mensaje:* ${mensaje}%0A%0A¡Quedo atent@ a su respuesta!`;

         
            const urlWhatsApp = `https://wa.me/${telefono}?text=${textoMensaje}`;
            window.open(urlWhatsApp, '_blank');
        });
    }
});