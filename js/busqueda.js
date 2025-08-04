
const inputBusqueda = document.getElementById('busqueda');
const selectCategoria = document.getElementById('filtro-categoria');
const selectLenguaje = document.getElementById('filtro-lenguaje');
const inputEtiquetas = document.getElementById('filtro-etiquetas');
const btnBuscar = document.getElementById('btn-buscar');
const seccionLibros = document.getElementById('libros');

function filtrarLibros() {
  const texto = inputBusqueda.value.toLowerCase();
  const categoria = selectCategoria.value.toLowerCase();
  const lenguaje = selectLenguaje.value.toLowerCase();
  const etiquetasTexto = inputEtiquetas.value.toLowerCase().split(',').map(t => t.trim()).filter(t => t.length);

  const libros = document.querySelectorAll('.libro');
  libros.forEach(libro => {
    const titulo = libro.querySelector('.libro-titulo').textContent.toLowerCase();
    const detalles = libro.querySelector('.libro-detalles').textContent.toLowerCase();
    const etiquetas = [...libro.querySelectorAll('.libro-etiquetas span')].map(e => e.textContent.toLowerCase());


    const matchTexto = titulo.includes(texto) || detalles.includes(texto);
    const matchCategoria = categoria === '' || detalles.includes(categoria);
    const matchLenguaje = lenguaje === '' || detalles.includes(lenguaje);
    const matchEtiquetas = etiquetasTexto.length === 0 || etiquetasTexto.every(tag => etiquetas.includes(tag));

    if(matchTexto && matchCategoria && matchLenguaje && matchEtiquetas) {
      libro.style.display = '';
    } else {
      libro.style.display = 'none';
    }
  });
}

// Carga categorías y lenguajes desde los libros existentes para filtros
function cargarFiltros() {
  const categoriasSet = new Set();
  const lenguajesSet = new Set();

  document.querySelectorAll('.libro-detalles').forEach(detalle => {
    const partes = detalle.textContent.split('·').map(p => p.trim());
    if(partes.length >= 3) {
      categoriasSet.add(partes[1].toLowerCase());
      lenguajesSet.add(partes[2].toLowerCase());
    }
  });

  selectCategoria.innerHTML = `<option value="">Todas las categorías</option>`;
  categoriasSet.forEach(cat => {
    selectCategoria.innerHTML += `<option value="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</option>`;
  });

  selectLenguaje.innerHTML = `<option value="">Todos los lenguajes</option>`;
  lenguajesSet.forEach(len => {
    selectLenguaje.innerHTML += `<option value="${len}">${len.charAt(0).toUpperCase() + len.slice(1)}</option>`;
  });
}

btnBuscar.addEventListener('click', filtrarLibros);

window.addEventListener('load', () => {
  cargarFiltros();
  filtrarLibros();
});