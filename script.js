const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.getElementById('year');
const basketCount = document.getElementById('basketCount');
const form = document.getElementById('contactForm');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('show');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

let count = 0;

document.querySelectorAll('.add-to-basket').forEach((button) => {
  button.addEventListener('click', () => {
    count += 1;
    if (basketCount) {
      basketCount.textContent = count;
    }
    button.textContent = 'Added';
    button.disabled = true;
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.fade-in').forEach((item) => observer.observe(item));

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button');
    if (submitButton) {
      submitButton.textContent = 'Thanks!';
      submitButton.disabled = true;
    }
    form.reset();
  });
}
