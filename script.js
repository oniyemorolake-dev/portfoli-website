const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navAnchors = document.querySelectorAll('.nav-links a');
const revealItems = document.querySelectorAll('.reveal');
const bookingForms = document.querySelectorAll('.booking-form');
const dateInputs = document.querySelectorAll('input[type="date"]');

const today = new Date();
const minDate = today.toISOString().split('T')[0];

dateInputs.forEach((dateInput) => {
  dateInput.min = minDate;
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navAnchors.forEach((anchor) => {
    anchor.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
    rootMargin: '0px 0px -40px 0px'
  }
);

revealItems.forEach((item) => observer.observe(item));

bookingForms.forEach((bookingForm) => {
  const status = bookingForm.querySelector('.form-status');

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    bookingForm.reset();

    if (status) {
      status.textContent = 'Thanks! Your booking request has been received. We will follow up within one business day.';
      status.classList.add('is-success');
    }

    window.setTimeout(() => {
      if (status) {
        status.textContent = '';
        status.classList.remove('is-success');
      }
    }, 5000);
  });
});
