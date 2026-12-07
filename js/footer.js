// Футер: кнопка «скопировать почту».
(() => {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        App.toast('Почта скопирована');
      } catch {
        // Буфер обмена недоступен (например, страница открыта с file://) — открываем почтовый клиент
        location.href = `mailto:${text}`;
      }
    });
  });
})();
