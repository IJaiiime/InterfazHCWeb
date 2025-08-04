
const modalSolicitud = document.getElementById('modal-solicitud');
const solicitarLibroLink = document.getElementById('solicitar-libro-link');
const cerrarModalSolicitudBtn = document.getElementById('cerrar-modal-solicitud');
const btnEnviarSolicitud = document.getElementById('btn-enviar-solicitud');
const mensajeSolicitud = document.getElementById('mensaje-solicitud');
const btnVerSolicitudes = document.getElementById('btn-ver-solicitudes');
const listaSolicitudes = document.getElementById('lista-solicitudes');

function mostrarFormularioSolicitud() {
  modalSolicitud.classList.add('mostrar');
  mensajeSolicitud.textContent = '';
  document.getElementById('titulo-solicitud').value = '';
  document.getElementById('detalles-solicitud').value = '';
}

function cerrarFormularioSolicitud() {
  modalSolicitud.classList.remove('mostrar');
}

function enviarSolicitud() {
  const titulo = document.getElementById('titulo-solicitud').value.trim();
  const detalles = document.getElementById('detalles-solicitud').value.trim();
  const usuario = localStorage.getItem('usuarioActivo') || 'Desconocido';

  if (!titulo) {
    mensajeSolicitud.textContent = 'Debes indicar el título del libro.';
    return;
  }

  let solicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
  solicitudes.push({ titulo, detalles, usuario, fecha: new Date().toISOString() });
  localStorage.setItem('solicitudes', JSON.stringify(solicitudes));

  mensajeSolicitud.style.color = 'green';
  mensajeSolicitud.textContent = 'Solicitud enviada, gracias.';
  setTimeout(() => {
    cerrarFormularioSolicitud();
  }, 1500);
}

function mostrarSolicitudes() {
  let solicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
  const usuarioActivo = localStorage.getItem('usuarioActivo');
  if (!solicitudes.length) {
    listaSolicitudes.innerHTML = '<em>No hay solicitudes registradas.</em>';
  } else {
    listaSolicitudes.innerHTML = solicitudes.map((s, i) =>
      `<div style="border-bottom:1px solid #334466;padding:0.3em 0;display:flex;justify-content:space-between;align-items:center;gap:0.5em;">
        <div>
          <b>${s.titulo}</b> <span style=\"color:#ffd700;\">por</span> <span style=\"color:#4e8cff;\">${s.usuario}</span><br>
          <span style=\"font-size:0.93em;color:#b0b8c1;\">${s.detalles ? s.detalles + '<br>' : ''}${new Date(s.fecha).toLocaleString()}</span>
        </div>
        ${usuarioActivo === 'admin' ? `<button onclick=\"eliminarSolicitud(${i})\" style=\"background:#ff4d4d;color:#fff;border:none;border-radius:6px;padding:0.3em 0.7em;cursor:pointer;font-size:0.95em;\">Eliminar</button>` : ''}
      </div>`
    ).join('');
  }
  listaSolicitudes.style.display = 'block';
}

window.eliminarSolicitud = function(idx) {
  let solicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
  solicitudes.splice(idx, 1);
  localStorage.setItem('solicitudes', JSON.stringify(solicitudes));
  mostrarSolicitudes();
}

solicitarLibroLink.addEventListener('click', e => {
  e.preventDefault();
  const usuarioActivo = localStorage.getItem('usuarioActivo');
  if (!usuarioActivo) {

    mensajeSolicitud.style.color = '#ff4d4d';
    mensajeSolicitud.textContent = 'Debes iniciar sesión para solicitar un libro.';
    modalSolicitud.classList.add('mostrar');
    setTimeout(() => {
      modalSolicitud.classList.remove('mostrar');
      mensajeSolicitud.textContent = '';
    }, 1800);
    return;
  }
  mostrarFormularioSolicitud();
});

cerrarModalSolicitudBtn.addEventListener('click', cerrarFormularioSolicitud);

window.addEventListener('click', e => {
  if (e.target === modalSolicitud) cerrarFormularioSolicitud();
});


btnEnviarSolicitud.addEventListener('click', enviarSolicitud);
btnVerSolicitudes.addEventListener('click', () => {
  if (listaSolicitudes.style.display === 'block') {
    listaSolicitudes.style.display = 'none';
  } else {
    mostrarSolicitudes();
  }
});
