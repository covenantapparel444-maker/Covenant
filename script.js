// Animación al hacer clic en los links
document.querySelectorAll('.link').forEach(link => {
  link.addEventListener('click', () => {
    link.classList.add('clicked');
    setTimeout(() => link.classList.remove('clicked'), 300);
  });
});

// Quitar la intro cuando termina, para que no tape los clics
const intro = document.getElementById('intro');
if (intro) {
  intro.addEventListener('animationend', e => {
    if (e.animationName === 'fadeOut') intro.remove();
  });
}
