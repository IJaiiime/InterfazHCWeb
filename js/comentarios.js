document.querySelectorAll('.libro').forEach(libro => {
  const id = libro.dataset.id;
  const contenedorComentarios = libro.querySelector('.libro-comentarios');
  const textareaComentario = libro.querySelector('.nuevo-comentario');
  const btnComentar = libro.querySelector('.btn-comentar');

  cargarComentarios();
  agregarBotonEliminarComentarios(libro, id, contenedorComentarios, cargarComentarios);

  btnComentar.addEventListener('click', () => {
    if(!localStorage.getItem('usuarioActivo')) {
      alert('Debes iniciar sesión para comentar.');
      return;
    }
    const texto = textareaComentario.value.trim();
    if(!texto) return alert('Escribe un comentario.');

    let comentarios = JSON.parse(localStorage.getItem(`comentarios-libro-${id}`) || '[]');
    comentarios.push({
      usuario: localStorage.getItem('usuarioActivo'),
      texto,
      fecha: new Date().toISOString()
    });
    localStorage.setItem(`comentarios-libro-${id}`, JSON.stringify(comentarios));
    textareaComentario.value = '';
    cargarComentarios();
  });

  function cargarComentarios() {
    let comentarios = JSON.parse(localStorage.getItem(`comentarios-libro-${id}`) || '[]');
    contenedorComentarios.innerHTML = '';
    const usuarioActivo = localStorage.getItem('usuarioActivo');
    comentarios.forEach((c, idx) => {
      const div = document.createElement('div');
      div.classList.add('comentario');
      div.innerHTML = `<span class="comentario-autor">${c.usuario}</span>: <span class="comentario-texto">${c.texto}</span>`;
      if (usuarioActivo === 'admin') {
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'btn-eliminar-comentario-individual';
        btnEliminar.style.marginLeft = '0.7em';
        btnEliminar.style.background = '#ff4d4d';
        btnEliminar.style.color = '#fff';
        btnEliminar.style.border = 'none';
        btnEliminar.style.borderRadius = '6px';
        btnEliminar.style.padding = '0.1em 0.7em';
        btnEliminar.style.cursor = 'pointer';
        btnEliminar.onclick = function() {
          if(confirm('¿Seguro que quieres eliminar este comentario?')) {
            comentarios.splice(idx, 1);
            localStorage.setItem(`comentarios-libro-${id}`, JSON.stringify(comentarios));
            cargarComentarios();
          }
        };
        div.appendChild(btnEliminar);
      }
      contenedorComentarios.appendChild(div);
    });
  }
});

function agregarBotonEliminarComentarios(libro, id, contenedorComentarios, cargarComentarios) {

  if (localStorage.getItem('usuarioActivo') !== 'admin') return;
  const btnEliminar = document.createElement('button');
  btnEliminar.textContent = 'Eliminar todos los comentarios';
  btnEliminar.className = 'btn-eliminar-comentarios';
  btnEliminar.style.margin = '0.5rem 0 0.5rem 0';
  btnEliminar.onclick = function() {
    if(confirm('¿Seguro que quieres eliminar todos los comentarios de este libro?')) {
      localStorage.removeItem(`comentarios-libro-${id}`);
      cargarComentarios();
    }
  };
  contenedorComentarios.parentNode.insertBefore(btnEliminar, contenedorComentarios.nextSibling);
}
