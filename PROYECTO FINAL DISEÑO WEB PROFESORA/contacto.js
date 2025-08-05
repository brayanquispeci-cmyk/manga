document.getElementById('formContacto').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Simula envío (aquí podrías integrar una API más adelante)
  const mensajeExito = document.querySelector('.mensaje-exito');
  mensajeExito.style.display = 'block';

  // Limpia el formulario
  this.reset();

  // Oculta el mensaje luego de 5 segundos
  setTimeout(() => {
    mensajeExito.style.display = 'none';
  }, 5000);
});
