(() => {
  let startX = 0;
  let startY = 0;
  let tracking = false;

  document.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1 || window.scrollY > 0) {
      tracking = false;
      return;
    }
    const touch = event.touches[0];
    // Solo inicia desde el borde superior, para no interferir con gestos normales.
    tracking = touch.clientY <= 48;
    startX = touch.clientX;
    startY = touch.clientY;
  }, { passive: true });

  document.addEventListener('touchend', (event) => {
    if (!tracking || !event.changedTouches.length || document.querySelector('dialog[open]')) return;
    tracking = false;
    const touch = event.changedTouches[0];
    const down = touch.clientY - startY;
    const horizontal = Math.abs(touch.clientX - startX);
    if (down < 115 || horizontal > down * 0.7) return;

    if (location.pathname.endsWith('/flower.html')) {
      location.replace(new URL('index.html', location.href));
    } else {
      location.reload();
    }
  }, { passive: true });
})();
