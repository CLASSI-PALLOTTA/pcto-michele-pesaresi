// Carosello della Home: nessuna libreria e link HTML normali per i progetti.
const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = [...track.children];
  const controls = carousel.querySelector('.carousel-controls');
  const previous = carousel.querySelector('[data-carousel-prev]');
  const next = carousel.querySelector('[data-carousel-next]');
  const pause = carousel.querySelector('[data-carousel-pause]');
  const counter = carousel.querySelector('.carousel-count');
  const announcement = carousel.querySelector('[data-carousel-announcement]');
  // Il movimento ridotto elimina la transizione via CSS, non il cambio scheda.
  let index = 0,
    timer = null,
    focused = false;
  let paused = false;
  const stop = () => {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
  };
  const show = (target, manual = false) => {
    index = (target + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((slide, position) => {
      slide.inert = position !== index;
      slide.setAttribute('aria-hidden', String(position !== index));
    });
    counter.textContent = `${index + 1} / ${slides.length}`;
    if (manual) announcement.textContent = `Progetto ${index + 1} di ${slides.length}`;
  };
  const schedule = () => {
    stop();
    pause.textContent = paused ? 'Riprendi' : 'Pausa';
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute(
      'aria-label',
      paused ? 'Riprendi lo scorrimento automatico' : 'Metti in pausa lo scorrimento automatico',
    );
    if (slides.length > 1 && !paused && !focused && !document.hidden) {
      timer = window.setInterval(() => show(index + 1), 5000);
    }
  };
  if (slides.length) {
    carousel.classList.add('is-ready');
    controls.hidden = slides.length < 2;
    // Le frecce riavviano il conteggio dei 5 secondi, senza attivare Pausa.
    const manual = (direction) => {
      show(index + direction, true);
      schedule();
    };
    previous.addEventListener('click', () => manual(-1));
    next.addEventListener('click', () => manual(1));
    pause.addEventListener('click', () => {
      paused = !paused;
      focused = false;
      schedule();
    });
    carousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        manual(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    // La lettura di un link da tastiera sospende il cambio; i controlli no.
    carousel.addEventListener('focusin', (event) => {
      focused = slides.includes(event.target);
      schedule();
    });
    carousel.addEventListener('focusout', (event) => {
      focused = slides.includes(event.relatedTarget);
      schedule();
    });
    document.addEventListener('visibilitychange', schedule);
    show(0);
    schedule();
  }
}
