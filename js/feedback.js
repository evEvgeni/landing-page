// Форма обратной связи на главной. Сайт статический, без сервера:
// канал определяется по контакту — почта открывает почтовый клиент,
// Telegram открывает чат с владельцем, и там и там сообщение уже подставлено.
(() => {
  const form = document.querySelector('[data-feedback]');
  if (!form) return;
  const done = document.querySelector('[data-feedback-done]');
  const again = document.querySelector('[data-feedback-again]');
  const contactInput = form.querySelector('[name="contact"]');

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const TG_RE = /^(?:@[A-Za-z0-9_]{4,32}|https?:\/\/t\.me\/[A-Za-z0-9_]{4,32}\/?)$/i;
  const OWNER_MAIL = 'zhenyadashkevichh@gmail.com';
  const OWNER_TG = 'eshwartz';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelectorAll('input, textarea').forEach((el) => (el.value = el.value.trim()));
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = new FormData(form);
    const name = data.get('name');
    const contact = data.get('contact');
    const byMail = EMAIL_RE.test(contact);
    if (!byMail && !TG_RE.test(contact)) {
      App.toast('Укажите почту или Telegram-ник через @');
      contactInput.focus();
      return;
    }
    const text = `${data.get('message')}\n\nОт: ${name} (${contact})`;
    if (byMail) {
      const subject = `Обратная связь с сайта: ${name}`;
      location.href = `mailto:${OWNER_MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    } else {
      location.href = `https://t.me/${OWNER_TG}?text=${encodeURIComponent(text)}`;
    }
    done.querySelector('b').textContent = byMail ? 'Письмо готово к отправке' : 'Сообщение готово к отправке';
    done.querySelector('p').innerHTML = byMail
      ? `Осталось нажать «Отправить» в почтовой программе. Если она не открылась, напишите напрямую на <a href="mailto:${OWNER_MAIL}">${OWNER_MAIL}</a> или в <a href="https://t.me/${OWNER_TG}">Telegram</a>.`
      : `Осталось нажать «Отправить» в Telegram. Если он не открылся, напишите напрямую на <a href="mailto:${OWNER_MAIL}">${OWNER_MAIL}</a> или в <a href="https://t.me/${OWNER_TG}">Telegram</a>.`;
    form.hidden = true;
    done.hidden = false;
    App.toast(byMail ? 'Письмо открыто в почтовой программе' : 'Telegram открыт с вашим сообщением');
  });

  again.addEventListener('click', () => {
    form.reset();
    done.hidden = true;
    form.hidden = false;
    form.querySelector('input').focus();
  });
})();
