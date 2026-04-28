const root = document.documentElement;
const themeKey = 'nhamey-theme';
const menuButton = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const themeButton = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const logoImages = document.querySelectorAll('[data-logo]');

const getPreferredTheme = () => {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const updateThemeUI = (theme) => {
  const isDark = theme === 'dark';
  root.classList.toggle('dark', isDark);
  logoImages.forEach((logo) => {
    logo.src = isDark ? logo.dataset.logoDark : logo.dataset.logoLight;
  });
  if (themeIcon) {
    themeIcon.innerHTML = isDark
      ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m8-9h1M3 12H2m15.364 5.364l.707.707M5.929 5.929l-.707-.707m12.728 0l-.707.707M5.929 18.071l-.707.707"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/>'
      : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>';
  }
  if (themeLabel) {
    themeLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
  }
};

updateThemeUI(getPreferredTheme());

menuButton?.addEventListener('click', () => {
  mobileMenu?.classList.toggle('hidden');
  menuButton.setAttribute('aria-expanded', String(!mobileMenu?.classList.contains('hidden')));
});

themeButton?.addEventListener('click', () => {
  const nextTheme = root.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem(themeKey, nextTheme);
  updateThemeUI(nextTheme);
});
