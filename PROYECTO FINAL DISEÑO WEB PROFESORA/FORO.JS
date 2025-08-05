document.addEventListener('DOMContentLoaded', () => {
  const comentarioForm = document.getElementById('comentarioForm');
  const comentarioInput = document.getElementById('comentario');
  const comentariosContainer = document.getElementById('comentariosContainer');

  // Cargar comentarios guardados en localStorage
  const comentariosGuardados = JSON.parse(localStorage.getItem('comentarios')) || [];
  comentariosGuardados.forEach(texto => agregarComentario(texto));

  // Evento al enviar el formulario
  comentarioForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = comentarioInput.value.trim();

    if (texto !== '') {
      agregarComentario(texto);

      // Guardar en localStorage
      comentariosGuardados.push(texto);
      localStorage.setItem('comentarios', JSON.stringify(comentariosGuardados));

      comentarioInput.value = '';
    }
  });

  // Función para agregar comentario al DOM
  function agregarComentario(texto) {
    const div = document.createElement('div');
    div.classList.add('comentario');
    div.textContent = texto;
    comentariosContainer.prepend(div);
  }
});
