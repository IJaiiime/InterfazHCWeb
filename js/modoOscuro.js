
const btnModoOscuro = document.getElementById('modo-oscuro-toggle');

function aplicarModoOscuro() {
  if(localStorage.getItem('modoOscuro') === 'true') {
    document.body.classList.add('modo-oscuro');
    btnModoOscuro.textContent = '☀️';
  } else {
    document.body.classList.remove('modo-oscuro');
    btnModoOscuro.textContent = '🌙';
  }
}

btnModoOscuro.addEventListener('click', () => {
  if(document.body.classList.contains('modo-oscuro')) {
    localStorage.setItem('modoOscuro', 'false');
  } else {
    localStorage.setItem('modoOscuro', 'true');
  }
  aplicarModoOscuro();
});

aplicarModoOscuro();