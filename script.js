// Basic interactivity: nav toggle, contact form faux submit, and year update.
document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle && navToggle.addEventListener('click', () => {
    navList.classList.toggle('show');
  });

  // Close mobile nav when link clicked
  navList && navList.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') navList.classList.remove('show');
  });

  // Contact form — simulated submit (replace with real backend as needed)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Sending message…';
      // Fake delay to mimic network
      setTimeout(() => {
        status.textContent = 'Thanks — your message was sent (demo). I will contact you soon!';
        form.reset();
      }, 900);
    });
  }
});