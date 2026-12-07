// Свой курсор: точка и кольцо вокруг неё, оба движутся синхронно с мышью.
// На сенсорных экранах курсора нет — вместо него кольцо-пульс в точке тапа.
// При reduced motion ничего не включается.
(() => {
  if (App.still) return;
  const { pointer } = App;

  // Цвет под тему секции: на красном и чёрном — жёлтый, на светлом — красный.
  // Пишем прямо в элементы курсора: переменная на <html> пересчитывала бы стили всей страницы
  const colors = { rosso: 'var(--giallo)', ink: 'var(--giallo)', paper: 'var(--rosso)' };
  const colorAt = (target) => {
    const t = target instanceof Element ? target.closest('[data-theme]') : null;
    return colors[t?.dataset.theme] || colors.ink;
  };

  if (!App.fine) {
    addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      const el = document.createElement('div');
      el.className = 'cursor-tap';
      el.setAttribute('aria-hidden', 'true');
      el.style.setProperty('--cursor', colorAt(e.target));
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      document.body.append(el);
      el.addEventListener('animationend', () => el.remove());
    });
    return;
  }

  // Два отдельных fixed-элемента: так каждый движется со своей скоростью
  const make = (cls) => { const el = document.createElement('div'); el.className = cls; el.setAttribute('aria-hidden', 'true'); document.body.append(el); return el; };
  const dot = make('cursor-dot');
  const ring = make('cursor-ring');
  // Пока мышь не двигалась, курсора не видно — иначе он висел бы в углу экрана
  App.root.classList.add('has-cursor', 'is-cursor-away');
  const wake = () => App.root.classList.remove('is-cursor-away');
  addEventListener('pointermove', wake, { once: true });
  addEventListener('pointerdown', wake, { once: true });
  document.documentElement.addEventListener('pointerleave', () => App.root.classList.add('is-cursor-away'));
  document.documentElement.addEventListener('pointerenter', () => pointer.active && wake());

  // Цвет под тему секции и под клетки таблицы стека
  let color = '';
  document.addEventListener('pointerover', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    // На красных и чёрных клетках таблицы стека — жёлтый, на жёлтых и белых — красный
    const g = t.closest('.el, .el-card')?.dataset.group;
    const c = g ? (g === 'lang' || g === 'data' ? colors.ink : colors.paper) : colors[t.closest('[data-theme]')?.dataset.theme] || colors.ink;
    if (c === color) return;
    color = c;
    dot.style.setProperty('--cursor', c);
    ring.style.setProperty('--cursor', c);
  });
  document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
  document.addEventListener('pointerup', () => ring.classList.remove('is-down'));

  let lx = -1, ly = -1;
  App.loop(() => {
    if (!pointer.active) return;
    // Мышь стоит — кадр ничего не пишет
    if (lx === pointer.x && ly === pointer.y) return;
    lx = pointer.x; ly = pointer.y;
    dot.style.transform = `translate3d(${lx}px, ${ly}px, 0)`;
    ring.style.transform = `translate3d(${lx}px, ${ly}px, 0)`;
  });
})();
