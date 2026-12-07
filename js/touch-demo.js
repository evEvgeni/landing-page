// Сенсорный экран: hover-раскрытие карточек проектов заменено волной раскрытия при появлении.
// На мыши и при reduced motion ничего не делает — там работает обычное наведение.
(() => {
  if (App.fine || App.still) return;
  document.querySelectorAll('.project').forEach((card, i) => {
    const more = card.querySelector('.project__more');
    if (!more) return;
    card.addEventListener('reveal', () => {
      more.animate(
        [{ opacity: 0, transform: 'translateY(1.25rem)' }, { opacity: 1, transform: 'none' }],
        { duration: 600, delay: 150 + i * 120, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' }
      );
    }, { once: true });
  });
})();
