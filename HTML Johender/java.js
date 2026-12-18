const formulario = document.querySelector('form'); 

if (formulario) {
  formulario.addEventListener('submit', function(evento) { 
    evento.preventDefault(); 
    
    if (document.getElementById('mensaje-dinamico')) { 
      return; 
    } 
    
    const mensaje = document.createElement('div'); 
    mensaje.id = 'mensaje-dinamico'; 
    mensaje.textContent = 'Tus respuestas se han guardado correctamente'; 
    
    Object.assign(mensaje.style, { 
      position: 'fixed', 
      bottom: '20px', 
      right: '20px', 
      backgroundColor: '#28a745', 
      color: 'white', 
      padding: '15px 20px', 
      borderRadius: '8px', 
      boxShadow: '0 4px 10px rgba(0,0,0,0.2)', 
      fontFamily: 'sans-serif', 
      zIndex: '9999' 
    }); 
    
    document.body.appendChild(mensaje); 
    formulario.reset(); 
    
    setTimeout(() => { 
      mensaje.remove(); 
    }, 3000); 
  });
}

