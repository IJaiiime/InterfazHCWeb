fetch('../data/libros.json')
  .then(res => res.json())
  .then(libros => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const libro = libros.find(l => l.id === id);
    if (!libro) {
      document.getElementById('detalle-libro').innerHTML = '<h2>Libro no encontrado</h2>';
      return;
    }
    document.getElementById('detalle-libro').innerHTML = `
      <div class="detalle-portada"><img src="${libro.portada}" alt="Portada del libro"></div>
      <div class="detalle-titulo">${libro.titulo}</div>
      <div class="detalle-autor">Autor: ${libro.autor}</div>
      <div class="detalle-descripcion">${libro.descripcion}</div>
      <div class="detalle-etiquetas">${libro.etiquetas.map(e => `<span>${e}</span>`).join('')}</div>
      <div class="detalle-valoraciones" id="detalle-valoraciones"></div>
      <div id="user-rating" style="display:flex;justify-content:center;gap:0.2em;margin:0.7em 0 0.2em 0;"></div>
      <div id="rating-msg" style="text-align:center;color:#ffd700;font-size:0.98em;margin-bottom:0.7em;"></div>
      <div class="detalle-archivo"><a href="${libro.archivo}" target="_blank">Ver PDF</a></div>
      <div class="detalle-comentarios" style="background:#23283a;border-radius:14px;padding:1.2em 1em 1em 1em;box-shadow:0 2px 12px #0003;margin-top:1.2em;">
        <h4 style="color:#ffd700;margin-bottom:0.7em;">Comentarios</h4>
        <div id="comentarios-lista"></div>
        <div style="display:flex;align-items:center;gap:0.7em;width:100%;margin-top:0.7em;">
          <textarea class="nuevo-comentario" id="nuevo-comentario" placeholder="Escribe un comentario..." style="flex:1;padding:0.7em 1em;border-radius:8px;border:1.5px solid #334466;background:#181c24;color:#e6e9ef;font-size:1em;resize:vertical;min-height:40px;transition:border 0.2s;"></textarea>
          <button class="btn-comentar" id="btn-comentar" style="background:#4e8cff;color:#181c24;border:none;padding:0.7em 1em;border-radius:8px;font-weight:700;font-size:1.05em;cursor:pointer;transition:background 0.2s, color 0.2s;">Enviar</button>
        </div>
      </div>
    `;
    cargarComentarios(id);
    document.getElementById('btn-comentar').onclick = function() {
      const usuario = localStorage.getItem('usuarioActivo');
      if (!usuario) return alert('Debes iniciar sesión para comentar.');
      const texto = document.getElementById('nuevo-comentario').value.trim();
      if (!texto) return alert('Escribe un comentario.');
      let comentarios = JSON.parse(localStorage.getItem(`comentarios-libro-${id}`) || '[]');
      comentarios.push({ usuario, texto, fecha: new Date().toISOString() });
      localStorage.setItem(`comentarios-libro-${id}`, JSON.stringify(comentarios));
      document.getElementById('nuevo-comentario').value = '';
      cargarComentarios(id);
    };
    renderUserRating(id);
    cargarValoraciones(id);
  });

function cargarComentarios(id) {
  const cont = document.getElementById('comentarios-lista');
  let comentarios = JSON.parse(localStorage.getItem(`comentarios-libro-${id}`) || '[]');
  const usuarioActivo = localStorage.getItem('usuarioActivo');
  cont.innerHTML = '';
  if (comentarios.length === 0) {
    cont.innerHTML = '<p style="color:#b0b8c1;text-align:center;">Sin comentarios aún.</p>';
    return;
  }
  comentarios.forEach((c, idx) => {
    const div = document.createElement('div');
    div.classList.add('comentario');
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'space-between';
    div.style.background = '#23283a';
    div.style.borderRadius = '10px';
    div.style.marginBottom = '0.5em';
    div.style.padding = '0.5em 1em';
    div.style.boxShadow = '0 1px 4px #0002';
    div.innerHTML = `<div style='display:flex;align-items:center;gap:0.5em;'><span class="comentario-autor" style="color:#4e8cff;font-weight:700;">${c.usuario}</span><span style='color:#ffd700;font-size:0.9em;'>•</span><span class="comentario-texto" style="color:#e6e9ef;">${c.texto}</span></div>`;
    if (usuarioActivo === 'admin') {
      const btnEliminar = document.createElement('button');
      btnEliminar.textContent = 'Eliminar';
      btnEliminar.className = 'btn-eliminar-comentario-individual';
      btnEliminar.style.marginLeft = '1em';
      btnEliminar.style.background = '#ff4d4d';
      btnEliminar.style.color = '#fff';
      btnEliminar.style.border = 'none';
      btnEliminar.style.borderRadius = '6px';
      btnEliminar.style.padding = '0.2em 0.9em';
      btnEliminar.style.cursor = 'pointer';
      btnEliminar.style.fontWeight = '600';
      btnEliminar.style.fontSize = '0.97em';
      btnEliminar.style.transition = 'background 0.2s';
      btnEliminar.onmouseover = function() { btnEliminar.style.background = '#b30000'; };
      btnEliminar.onmouseout = function() { btnEliminar.style.background = '#ff4d4d'; };
      btnEliminar.onclick = function() {
        if(confirm('¿Seguro que quieres eliminar este comentario?')) {
          comentarios.splice(idx, 1);
          localStorage.setItem(`comentarios-libro-${id}`, JSON.stringify(comentarios));
          cargarComentarios(id);
        }
      };
      div.appendChild(btnEliminar);
    }
    cont.appendChild(div);
  });
}

function cargarValoraciones(id) {
  let valoraciones = JSON.parse(localStorage.getItem(`valoraciones-libro-${id}`) || '[]');
  let promedio = valoraciones.length ? (valoraciones.reduce((a,b)=>a+b,0)/valoraciones.length) : 0;
  let estrellas = '';
  if(promedio > 0) {
    for(let i=1;i<=5;i++) estrellas += i<=Math.round(promedio)?'⭐️':'☆';
    document.getElementById('detalle-valoraciones').innerHTML = `Valoración general: <b>${promedio.toFixed(2)}</b> ${estrellas} (${valoraciones.length} valoraciones)`;
  } else {
    document.getElementById('detalle-valoraciones').innerHTML = 'Sin valoraciones';
  }
  let span = document.querySelector(`.porcentaje-puntuacion[data-id="${id}"]`);
  if(span) {
    span.textContent = Math.round((promedio/5)*100) + '%';
  }
}

function renderUserRating(id) {
  const usuario = localStorage.getItem('usuarioActivo');
  const cont = document.getElementById('user-rating');
  let valoraciones = JSON.parse(localStorage.getItem(`valoraciones-libro-${id}`) || '[]');
  let userRatings = JSON.parse(localStorage.getItem(`user-ratings-libro-${id}`) || '{}');
  let userVal = usuario && typeof userRatings[usuario] !== 'undefined' ? userRatings[usuario] : 0;
  let html = '';
  for(let i=1;i<=5;i++) {
    html += `<span data-star="${i}" style="font-size:1.5em;cursor:pointer;${i<=userVal?'color:#ffb400;':'color:#bbb;'}">★</span>`;
  }
  if(userVal > 0) {
    html += `<span id="clear-rating" title="Quitar valoración" style="font-size:1.2em;cursor:pointer;color:#e74c3c;margin-left:0.5em;vertical-align:middle;">✖</span>`;
  }
  cont.innerHTML = html;
  cont.querySelectorAll('span').forEach(star => {
    star.onclick = function() {
      if(!usuario) {
        document.getElementById('rating-msg').textContent = ' (Inicia sesión para valorar)';
        return;
      }
      if(this.id === 'clear-rating') {
        delete userRatings[usuario];
      } else {
        let val = parseInt(this.getAttribute('data-star'));
        userRatings[usuario] = val;
      }
      localStorage.setItem(`user-ratings-libro-${id}`, JSON.stringify(userRatings));
      let allRatings = Object.values(userRatings).map(Number);
      localStorage.setItem(`valoraciones-libro-${id}`, JSON.stringify(allRatings));
      renderUserRating(id);
      cargarValoraciones(id);
      document.getElementById('rating-msg').textContent = ' ¡Gracias por valorar!';
    };
  });

  if(userVal === 0) {
    document.getElementById('rating-msg').textContent = 'Haz clic en las estrellas para valorar';
  } else {
    document.getElementById('rating-msg').textContent = `Tu valoración: ${userVal} estrella${userVal > 1 ? 's' : ''}`;
  }
}
