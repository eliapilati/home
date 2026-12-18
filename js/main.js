// Toggle del menu mobile
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.menu-toggle');
  var links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.textContent = isOpen ? 'Chiudi' : 'Menu';
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
});
