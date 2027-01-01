(() => {
  const garden = document.querySelector('.flowers');
  const choices = document.getElementById('letterChoice');
  const dialog = document.getElementById('letterDialog');
  const heading = document.getElementById('dialogTitle');
  const message = document.getElementById('letterMessage');
  const close = dialog.querySelector('.letter-dialog__close');

  // Agrega aquí el contenido cuando quieras personalizar tus cartas.
  const letters = {
    newYear: {
      title: 'Algo adicional de mí',
      paragraphs: [],
      secret: [
        'Recuerdas que te dije que estaba ocupado con trámites de la EPS y me preguntaste si estaba bien? La Chocozuela y el hombro siguen ahi y estoy tratando de volver a jugar voleibol, lo dental eran las cordales y otra cirugía compleja y costosa que descarté porque el riesgo no valia la pena. Lo más "grave" es que me dijeron que necesito tratamiento para la ansiedad y depresión. Mi cuerpo vive en alerta, siempre siento tensión en los músculos y a veces me genera dolor, si llegaste a notar que me sobresalto con roces o que me "distraigo" facilmente, no es rechazo ni falta de atención, sino hipervigilancia. Has de cuenta que mi mente es una sala de juicio donde el acusado, demandante, testigos y abogados solo gritan, y el juez simplemente se cansó y solo observa, a veces es tan abrumador que mi mente se desconecta de todo y mi cuerpo cambia a modo automático, el mayor conflicto es cuando' +
        ' las mismas razones que me hacen ser la persona que conoces, tambien causan el miedo al abandono y la desconfianza. Hay momentos en lo que sin razón me siento horrible y quisiera que todo se acabara. Aprendí a manejarlo para que no me afecte tanto, estuve tomando antidepresivos y se supone que deberia seguir tomandolos, pero la EPS dificulta el proceso, así que tengo que controlarlo a punta de voluntad, es bastante difícil y hay ocasiones en las que no me da para más. Al decirte esto no busco que sientas lástima ni justificar nada, solo quería compartirte algo de mí, así como me has contado cosas importantes de ti.'  
      ]
    },
    birthday: {
      title: 'Feliz cumpleaños',
      paragraphs: [
        'Te deseo un muy feliz cumpleaños 🎊, espero que la pases muy bien y puedas disfrutar de este día.',
        'De lo que he podido ver, creo que eres una persona que se preocupa mucho por las cosas que le importan, que siempre intentas hacer todo lo mejor posible.',
        'Eres una mujer fuerte y muy capaz que aunque la situación sea compleja siempre te esfuerzas para dar lo mejor de ti y espero que puedas lograr todo lo que quieras.',
        'Para cuando podamos vernos, tengo un regalo para ti, no es la gran cosa pero espero que te guste.',
        'Te mando un abrazo 🫂 y te quiero mucho.'
      ]
    }
  };

  window.setTimeout(() => {
    garden.classList.add('flowers--finished');
    choices.hidden = false;
    choices.classList.add('letter-choice--visible');
  }, 9000);

  document.querySelectorAll('[data-letter]').forEach((button) => {
    button.addEventListener('click', () => {
      const letter = letters[button.dataset.letter];
      heading.textContent = letter.title;
      message.replaceChildren(...letter.paragraphs.map((text) => {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        return paragraph;
      }));
      message.querySelector('.secret-note')?.remove();
      if (button.dataset.letter === 'newYear') {
        const secret = document.createElement('section');
        secret.className = 'secret-note';
        const notice = document.createElement('p');
        notice.className = 'secret-note__notice';
        notice.textContent = 'Esto es algo que no suelo decirle a nadie, no se que tan "impactante" pueda ser para ti. No es necesario que lo leas en este momento si no quieres, pero si decides leerlo tómalo como algo con lo que podrias entender un poco más de mi, no como algo que deba cambiar tu opinión sobre mi y tampoco la forma en la que nos llevamos.';
        const reveal = document.createElement('button');
        reveal.className = 'secret-note__button';
        reveal.type = 'button';
        reveal.textContent = 'Mostrar';
        const secretText = document.createElement('div');
        secretText.className = 'secret-note__text';
        secretText.hidden = true;
        // Agrega aquí el texto secreto cuando quieras.
        secretText.textContent = Array.isArray(letter.secret) ? letter.secret.join('\n\n') : letter.secret;
        reveal.setAttribute('aria-expanded', 'false');
        reveal.addEventListener('click', () => {
          secretText.hidden = !secretText.hidden;
          reveal.setAttribute('aria-expanded', String(!secretText.hidden));
          reveal.textContent = secretText.hidden ? 'Mostrar' : 'Ocultar';
        });
        secret.append(notice, reveal, secretText);
        message.append(secret);
      }
      dialog.dataset.theme = button.dataset.letter;
      dialog.showModal();
    });
  });

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
