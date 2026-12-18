// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Demo form: front-end only. Validates input and shows an honest note;
// it does not send data anywhere.
const form = document.getElementById('demo-form');
const note = document.getElementById('form-note');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.replace(/\D/g, '');
  const cls = form.class.value;
  if (!name || !cls) {
    note.textContent = 'Please fill your name and select a class.';
    return;
  }
  if (phone.length !== 10) {
    note.textContent = 'Please enter a valid 10-digit mobile number.';
    return;
  }
  note.textContent = `Thank you, ${name}. This is a demo form, so nothing was sent — please visit or call BrightPath Learning to book your ${cls} demo class.`;
  form.reset();
});
