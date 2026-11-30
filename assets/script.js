(() => {
  const header = document.querySelector('[data-header]');
  const menu = document.querySelector('[data-menu]');
  const navigation = document.querySelector('[data-navigation]');
  const canvas = document.querySelector('[data-nightscape]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const updateHeader = () => header.classList.toggle('scrolled', scrollY > 40);
  updateHeader();
  addEventListener('scroll', updateHeader, { passive: true });
  const setMenu = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelectorAll('[data-category]').forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
  }));
  const dialog = document.querySelector('[data-dialog]');
  document.querySelectorAll('[data-original-image]').forEach(img => {
    const missing = () => { img.parentElement.classList.add('missing'); img.parentElement.disabled = true; };
    const loaded = () => { img.parentElement.classList.remove('missing'); img.parentElement.disabled = false; };
    img.addEventListener('error', missing);
    img.addEventListener('load', loaded);
    if (img.complete) { if (img.naturalWidth) loaded(); else missing(); }
  });
  if (dialog) {
    document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
      const source = button.querySelector('img');
      if (!source.naturalWidth) return;
      const image = dialog.querySelector('[data-dialog-image]');
      image.src = source.currentSrc || source.src; image.alt = button.dataset.title;
      dialog.querySelector('[data-dialog-title]').textContent = button.dataset.title;
      dialog.showModal();
    }));
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try { await navigator.clipboard.writeText(button.dataset.copy); status.textContent = 'コピーしました。'; }
    catch { status.textContent = 'メールアドレスを選択してコピーしてください。'; }
  }));
  if (!canvas) return;
  const context = canvas.getContext('2d');
  const pixel = 5;
  let width = 0;
  let height = 0;
  let stars = [];
  const random = (seed) => {
    const value = Math.sin(seed * 781.37) * 43758.5453;
    return value - Math.floor(value);
  };
  const fill = (x, y, w, h, color) => {
    context.fillStyle = color;
    context.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
  };
  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(bounds.width / pixel));
    height = Math.max(1, Math.floor(bounds.height / pixel));
    canvas.width = width;
    canvas.height = height;
    stars = Array.from({ length: Math.floor(width * height / 950) }, (_, index) => ({
      x: Math.floor(random(index + 8) * width),
      y: Math.floor(random(index + 31) * height * .72),
      bright: random(index + 54) > .88,
      phase: random(index + 77) * Math.PI * 2
    }));
    if (reducedMotion) draw(0);
  };
  const draw = (time) => {
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#0b1020');
    sky.addColorStop(1, '#17233d');
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);
    stars.forEach((star) => {
      context.globalAlpha = reducedMotion ? .7 : .55 + Math.sin(time / 1200 + star.phase) * .18;
      fill(star.x, star.y, star.bright ? 2 : 1, star.bright ? 2 : 1, star.bright ? '#e6c57a' : '#d9e0ee');
    });
    context.globalAlpha = 1;
    const horizon = Math.floor(height * .73);
    context.fillStyle = '#111a2c';
    context.beginPath();
    context.moveTo(0, height);
    context.lineTo(0, horizon);
    for (let x = 0; x <= width; x += 14) context.lineTo(x, horizon - 4 - random(x + 12) * 10);
    context.lineTo(width, height);
    context.fill();
    let x = 0;
    let building = 0;
    while (x < width) {
      const buildingWidth = 8 + Math.floor(random(building + 100) * 15);
      const buildingHeight = 10 + Math.floor(random(building + 160) * 30);
      const top = height - buildingHeight;
      fill(x, top, buildingWidth, buildingHeight, building % 3 ? '#0a1020' : '#0c1426');
      for (let wy = top + 5; wy < height - 3; wy += 7) {
        for (let wx = x + 3; wx < x + buildingWidth - 2; wx += 6) {
          if (random(wx * 2 + wy * 5) > .68) fill(wx, wy, 1, 1, '#c49d58');
        }
      }
      x += buildingWidth + 1;
      building += 1;
    }
    if (!reducedMotion) requestAnimationFrame(draw);
  };
  new ResizeObserver(resize).observe(canvas);
  resize();
  if (!reducedMotion) requestAnimationFrame(draw);
})();
