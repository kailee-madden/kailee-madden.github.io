// Apply a saved choice before the first paint. Otherwise CSS follows the system.
const root = document.documentElement;
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    root.dataset.theme = saved;
  }
} catch {
  // Storage can be blocked by browser privacy settings.
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme-toggle');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function updateToggle() {
    const theme = root.dataset.theme;
    const dark = theme ? theme === 'dark' : systemDark.matches;
    toggle.setAttribute('aria-pressed', String(dark));
  }

  updateToggle();
  toggle.hidden = false;
  systemDark.addEventListener('change', updateToggle);
  toggle.addEventListener('click', () => {
    const theme = toggle.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
    root.dataset.theme = theme;
    updateToggle();
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // The selection still applies for this page view.
    }
  });
});
