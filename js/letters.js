(() => {
  const garden = document.querySelector('.flowers');
  const choices = document.getElementById('letterChoice');
  const dialog = document.getElementById('letterDialog');
  const heading = document.getElementById('dialogTitle');
  const message = document.getElementById('letterMessage');
  const close = dialog.querySelector('.letter-dialog__close');

  const birthday = {
    title: 'Feliz cumpleaños',
    paragraphs: [
      'Te deseo un muy feliz cumpleaños 🎊, espero que la pases muy bien y puedas disfrutar de este día.',
      'De lo que he podido ver, creo que eres una persona que se preocupa mucho por las cosas que le importan, que siempre intentas hacer todo lo mejor posible.',
      'Eres una mujer fuerte y muy capaz, que aunque la situación sea compleja siempre te esfuerzas para dar lo mejor de ti y espero que puedas lograr todo lo que quieras.',
      'Para cuando podamos vernos, tengo un regalo para ti, no es la gran cosa pero espero que te guste.',
      'Te mando un abrazo 🫂 y te quiero mucho.'
    ]
  };

  window.setTimeout(() => {
    garden.classList.add('flowers--finished');
    choices.hidden = false;
    choices.classList.add('letter-choice--visible');
  }, 9000);

  document.querySelector('[data-letter="birthday"]').addEventListener('click', () => {
    heading.textContent = birthday.title;
    message.replaceChildren(...birthday.paragraphs.map((text) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    }));
    dialog.dataset.theme = 'birthday';
    dialog.showModal();
  });

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
