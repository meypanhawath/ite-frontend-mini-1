// Mobile menu toggle
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');
btn?.addEventListener('click', () => menu.classList.toggle('hidden'));

// Dark mode toggle (optional - adds .dark to <html>)
const darkBtn = document.getElementById('dark-toggle');
darkBtn?.addEventListener('click', () => document.documentElement.classList.toggle('dark'));