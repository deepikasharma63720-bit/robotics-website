const popup = document.querySelector('.popup-success');
const popupClose = document.querySelector('.popup-close');
const inquiryForm = document.querySelector('.inquiry-form');

function showPopup() {
  popup?.classList.add('visible');
}

function hidePopup() {
  popup?.classList.remove('visible');
}

popupClose?.addEventListener('click', hidePopup);
popup?.addEventListener('click', (event) => {
  if (event.target === popup) hidePopup();
});

inquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const nameInput = inquiryForm.querySelector('input[name="name"]');
  const emailInput = inquiryForm.querySelector('input[name="email"]');
  const phoneInput = inquiryForm.querySelector('input[name="phone"]');
  const serviceInput = inquiryForm.querySelector('select[name="service"]');
  const messageInput = inquiryForm.querySelector('textarea[name="message"]');

  if (!nameInput || !emailInput || !phoneInput || !serviceInput || !messageInput) {
    return;
  }

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const service = serviceInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !email || !phone || !service || !message) {
    return;
  }

  const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nMessage: ${message}`);
  const mailtoUrl = `mailto:aerixai003@gmail.com?subject=${encodeURIComponent('Aerix AI Inquiry from ' + name)}&body=${mailtoBody}`;
  window.location.href = mailtoUrl;
  inquiryForm.reset();
  showPopup();
});

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2,
});

revealItems.forEach((item) => observer.observe(item));
