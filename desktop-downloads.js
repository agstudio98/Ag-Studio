(() => {
  const buttons = [...document.querySelectorAll('.desktop-platform')];
  const links = [...document.querySelectorAll('.desktop-version')];
  const detected = /Windows/i.test(navigator.userAgent) ? 'windows' : 'linux';
  let active = detected;
  const select = (platform) => {
    active = platform;
    buttons.forEach((button) => {
      const selected = button.dataset.platform === platform;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    links.forEach((link) => { link.hidden = link.dataset.os !== platform; });
  };
  buttons.forEach((button) => button.addEventListener('click', () => select(button.dataset.platform)));
  select(active);
})();
