document.addEventListener('DOMContentLoaded', () => {
  const personagens = document.querySelectorAll('.personagem');

  personagens.forEach(personagem => {
    const personagens = personagem.querySelector('.personagem');

    personagem.addEventListener('click', (e) => {
      e.stopPropagation();

      document.querySelectorAll('.personagem').forEach(outro => {
        outro.classList.remove('centro', 'desfocado');
      });


      personagem.classList.add('centro');

      document.querySelectorAll('.personagem').forEach(outro => {
        if (outro !== personagem) {
          outro.classList.add('desfocado');
        }
      });

      document.addEventListener('click', () => {
        personagem.classList.remove('centro');
        document.querySelectorAll('.personagem').forEach(outro => {
          outro.classList.remove('desfocado');
        });
      }, { once: true });
    });
  });
});


