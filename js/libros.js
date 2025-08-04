function calcularPorcentajePuntuacion(id) {
  let valoraciones = JSON.parse(localStorage.getItem(`valoraciones-libro-${id}`) || '[]');
  if (!valoraciones.length) return 0;
  let suma = valoraciones.reduce((acc, v) => acc + (parseInt(v)||0), 0);
  return Math.round((suma / (valoraciones.length * 5)) * 100);
}

document.querySelectorAll('.porcentaje-puntuacion').forEach(span => {
  const id = span.dataset.id;
  const porcentaje = calcularPorcentajePuntuacion(id);
  span.textContent = porcentaje + '%';
});

document.querySelectorAll('.libro').forEach(libro => {
  const id = libro.dataset.id;
  const valoracionDiv = libro.querySelector('.libro-valoraciones');
  let valoraciones = JSON.parse(localStorage.getItem(`valoraciones-libro-${id}`) || '[]');
  let promedio = valoraciones.length ? (valoraciones.reduce((a,b)=>a+Number(b),0)/valoraciones.length) : 0;
  mostrarValoracion(valoracionDiv, promedio);

  libro.style.cursor = 'default';
  libro.onclick = null;


  const btnVerMas = libro.querySelector('.libro-archivo a');
  if(btnVerMas) {
    btnVerMas.addEventListener('click', function(e) {
      e.preventDefault();
      const id = libro.dataset.id;
      window.open(`libro.html?id=${id}`, '_blank');
    });
  }
});

function mostrarValoracion(div, valor) {
  if(!valor || valor === 0) {
    div.textContent = '';
  } else {
    let estrellas = '';
    for(let i=1;i<=5;i++) estrellas += i<=Math.round(valor)?'⭐️':'☆';
    div.textContent = `${estrellas} (${valor.toFixed(2)}/5)`;
  }
}