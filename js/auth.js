
const modalCuenta = document.getElementById('modal-cuenta');
const formLoginRegistro = document.getElementById('form-login-registro');
const cuentaLink = document.getElementById('cuenta-link');
const cerrarModalCuentaBtn = document.getElementById('cerrar-modal-cuenta');

function mostrarModalCuenta() {
  modalCuenta.classList.add('mostrar');
  cargarFormularioLogin();
}

function cerrarModalCuenta() {
  modalCuenta.classList.remove('mostrar');
}

function cargarFormularioLogin() {
  formLoginRegistro.innerHTML = `
    <div class="form-box">
      <h3>Iniciar Sesión</h3>
      <input type="text" id="usuario-login" placeholder="Usuario" autocomplete="off" class="input-box" />
      <input type="password" id="clave-login" placeholder="Contraseña" autocomplete="off" class="input-box" />
      <button id="btn-iniciar-sesion" class="btn-form">Iniciar Sesión</button>
      <p>¿No tienes cuenta? <a href="#" id="link-registro">Regístrate aquí</a></p>
      <p id="mensaje-login" class="mensaje-error"></p>
    </div>
  `;
  document.getElementById('btn-iniciar-sesion').addEventListener('click', iniciarSesion);
  document.getElementById('link-registro').addEventListener('click', e => {
    e.preventDefault();
    cargarFormularioRegistro();
  });
}

function cargarFormularioRegistro() {
  formLoginRegistro.innerHTML = `
    <div class="form-box">
      <h3>Registro</h3>
      <input type="text" id="usuario-registro" placeholder="Usuario" autocomplete="off" class="input-box" />
      <input type="password" id="clave-registro" placeholder="Contraseña" autocomplete="off" class="input-box" />
      <button id="btn-registrarse" class="btn-form">Registrarse</button>
      <p>¿Ya tienes cuenta? <a href="#" id="link-login">Inicia sesión aquí</a></p>
      <p id="mensaje-registro" class="mensaje-error"></p>
    </div>
  `;
  document.getElementById('btn-registrarse').addEventListener('click', registrarUsuario);
  document.getElementById('link-login').addEventListener('click', e => {
    e.preventDefault();
    cargarFormularioLogin();
  });
}

function registrarUsuario() {
  const usuario = document.getElementById('usuario-registro').value.trim().toLowerCase();
  const clave = document.getElementById('clave-registro').value;
  document.getElementById('usuario-registro').value = '';
  document.getElementById('clave-registro').value = '';
  const mensaje = document.getElementById('mensaje-registro');

  if (!usuario || !clave) {
    mensaje.textContent = 'Completa todos los campos.';
    return;
  }

  let usuarios = [];
  try {
    usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    if (!Array.isArray(usuarios)) usuarios = [];
  } catch (e) { usuarios = []; }
  if (usuarios.some(u => u.usuario === usuario)) {
    mensaje.textContent = 'El usuario ya existe.';
    return;
  }
  usuarios.push({ usuario, pass: clave });
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  
  mensaje.style.color = 'green';
  mensaje.textContent = 'Usuario registrado con éxito.';
  setTimeout(() => {
    cargarFormularioLogin();
  }, 1500);
}

function iniciarSesion() {
  const usuario = document.getElementById('usuario-login').value.trim().toLowerCase();
  const clave = document.getElementById('clave-login').value;
  document.getElementById('usuario-login').value = '';
  document.getElementById('clave-login').value = '';
  const mensaje = document.getElementById('mensaje-login');

  if (!usuario || !clave) {
    mensaje.textContent = 'Completa todos los campos.';
    return;
  }

  let usuarios = [];
  try {
    usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    if (!Array.isArray(usuarios)) usuarios = [];
  } catch (e) { usuarios = []; }
  
  const user = usuarios.find(u => u.usuario === usuario && u.pass === clave);
  if (!user) {
    mensaje.textContent = 'Usuario o contraseña incorrectos.';
    return;
  }
  localStorage.setItem('usuarioActivo', usuario);
  mensaje.style.color = 'green';
  mensaje.textContent = 'Inicio de sesión exitoso.';
  setTimeout(() => {
    cerrarModalCuenta();
    actualizarEstadoCuenta();
  }, 1000);
}

function cerrarSesion() {
  localStorage.removeItem('usuarioActivo');
  actualizarEstadoCuenta();
}

function actualizarEstadoCuenta() {
  const usuarioActivo = localStorage.getItem('usuarioActivo');
  if (usuarioActivo) {
    cuentaLink.textContent = `Hola, ${usuarioActivo} (Cerrar sesión)`;
    cuentaLink.onclick = e => {
      e.preventDefault();
      cerrarSesion();
    };
  } else {
    cuentaLink.textContent = 'Cuenta';
    cuentaLink.onclick = e => {
      e.preventDefault();
      mostrarModalCuenta();
    };
  }
}

cuentaLink.addEventListener('click', e => {
  e.preventDefault();
  if (!localStorage.getItem('usuarioActivo')) {
    mostrarModalCuenta();
  }
});

cerrarModalCuentaBtn.addEventListener('click', cerrarModalCuenta);
window.addEventListener('click', e => {
  if (e.target === modalCuenta) cerrarModalCuenta();
});


function crearAdminPorDefecto() {
  let usuarios = [];
  try {
    usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    if (!Array.isArray(usuarios)) usuarios = [];
  } catch (e) { usuarios = []; }
  if (!usuarios.some(u => u.usuario === 'admin')) {
    usuarios.push({ usuario: 'admin', pass: 'admin' });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
  }
}

crearAdminPorDefecto();
actualizarEstadoCuenta();