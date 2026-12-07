const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const bookingDialog = document.querySelector('#booking-dialog');
const enquiryDialog = document.querySelector('#enquiry-dialog');
const galleryDialog = document.querySelector('#gallery-dialog');
let lastTrigger;
let currentTreatment = 'hair';

const treatments = {
  hair: { label: 'Hair', routes: [{ name: 'Ana', detail: 'Hairdressing · Ask about your next look', action: 'WhatsApp Ana', url: 'https://wa.me/447586695498' }, { name: 'Online appointments', detail: 'Browse the studio’s online booking options', action: 'Book online', url: 'https://elitebeautystudio.bookinbeautiful.com/' }] },
  nails: { label: 'Nails & pedicures', routes: [{ name: 'Nail appointments', detail: 'Manicures, nail art & pedicures', action: 'WhatsApp nails', url: 'https://wa.me/447396999733' }] },
  lashes: { label: 'Lashes & brows', routes: [{ name: 'Julie', detail: 'Lash & brow appointments', action: 'WhatsApp Julie', url: 'https://wa.me/447307655101' }] },
  pmu: { label: 'Permanent make-up', routes: [{ name: 'Anisa', detail: 'Brows & lips · Discuss your treatment', action: 'WhatsApp Anisa', url: 'https://wa.me/447832432330' }] },
  beauty: { label: 'Waxing & beauty', routes: [{ name: 'Online appointments', detail: 'Check the studio’s current treatment menu', action: 'Book online', url: 'https://elitebeautystudio.bookinbeautiful.com/' }] }
};

function closeMenu(returnFocus = false) {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  navigation.classList.toggle('is-open', !isOpen);
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('is-open')) closeMenu(true); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
window.matchMedia('(min-width: 651px)').addEventListener('change', () => closeMenu());

function openDialog(dialog, trigger) {
  const alreadyOpen = document.querySelector('dialog[open]');
  if (!alreadyOpen) lastTrigger = trigger;
  if (alreadyOpen) alreadyOpen.close();
  closeMenu();
  dialog.showModal();
  document.body.classList.add('modal-open');
  dialog.scrollTop = 0;
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('a[href], button, input, select, textarea, [tabindex="0"]')].filter(el => !el.disabled && el.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) {
      document.body.classList.remove('modal-open');
      if (lastTrigger && lastTrigger.getClientRects().length) lastTrigger.focus({ preventScroll: true });
      else menuButton.focus({ preventScroll: true });
    }
  });
});

function chooseTreatment(key) {
  currentTreatment = treatments[key] ? key : 'hair';
  document.querySelectorAll('[data-treatment]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.treatment === currentTreatment)));
  const results = document.querySelector('#specialist-results');
  results.replaceChildren();
  treatments[currentTreatment].routes.forEach(route => {
    const card = document.createElement('div');
    card.className = 'specialist-card';
    const info = document.createElement('div');
    const name = document.createElement('h3');
    name.textContent = route.name;
    const detail = document.createElement('p');
    detail.textContent = route.detail;
    const link = document.createElement('a');
    link.className = 'button';
    link.href = route.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = route.action;
    link.setAttribute('aria-label', `${route.action} (opens in a new tab)`);
    info.append(name, detail);
    card.append(info, link);
    results.append(card);
  });
}
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  chooseTreatment(button.dataset.book || 'hair');
  openDialog(bookingDialog, button);
}));
document.querySelectorAll('[data-treatment]').forEach(button => button.addEventListener('click', () => chooseTreatment(button.dataset.treatment)));

const form = document.querySelector('#enquiry-form');
const serviceSelect = document.querySelector('#enquiry-service');
const specialistSelect = document.querySelector('#enquiry-specialist');
const preview = document.querySelector('#enquiry-preview');
function updateSpecialists() {
  specialistSelect.replaceChildren(new Option('No preference', 'No preference'));
  const named = { hair: 'Ana', lashes: 'Julie', pmu: 'Anisa' }[serviceSelect.value];
  if (named) specialistSelect.add(new Option(named, named));
}
serviceSelect.addEventListener('change', updateSpecialists);
const date = new Date();
form.elements.day.min = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
document.querySelectorAll('[data-enquiry]').forEach(button => button.addEventListener('click', () => {
  serviceSelect.value = bookingDialog.open ? currentTreatment : '';
  updateSpecialists();
  form.hidden = false;
  preview.hidden = true;
  openDialog(enquiryDialog, button);
}));
form.elements.look.addEventListener('input', () => form.elements.look.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.elements.look.value.trim()) {
    form.elements.look.setCustomValidity('Please describe the look you have in mind.');
    form.elements.look.reportValidity();
    return;
  }
  const data = new FormData(form);
  const day = data.get('day');
  const formattedDay = day ? new Date(`${day}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Flexible';
  document.querySelector('#message-preview').value = `Hi Elite Beauty Studio!\n\nI’d like to ask about ${treatments[data.get('service')].label.toLowerCase()}.\nDesired look: ${data.get('look').trim()}\nPreferred specialist: ${data.get('specialist')}\nPreferred day: ${formattedDay}${data.get('questions').trim() ? `\nQuestions: ${data.get('questions').trim()}` : ''}\n\nCould you let me know about availability and pricing? Thank you!`;
  document.querySelector('#copy-status').textContent = '';
  form.hidden = true;
  preview.hidden = false;
  document.querySelector('#message-preview').focus();
  document.querySelector('#message-preview').setSelectionRange(0, 0);
  document.querySelector('#message-preview').scrollTop = 0;
});
document.querySelector('#edit-enquiry').addEventListener('click', () => {
  preview.hidden = true;
  form.hidden = false;
  serviceSelect.focus();
});
document.querySelector('#copy-enquiry').addEventListener('click', async () => {
  const message = document.querySelector('#message-preview');
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Copied. You can paste it into your own message. Nothing has been sent.';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'Select and copy the message above using your device’s copy command. Nothing has been sent.';
  }
});

const gallery = { green: ['A little colour', 'Green manicure with a gold glitter accent'], brows: ['Beautifully defined', 'Brow and lash result from the studio’s Instagram'], pearl: ['A touch of shimmer', 'Pearlescent white manicure with silver shimmer'] };
document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.gallery;
  const image = document.querySelector('#gallery-image .photo');
  image.className = `photo photo-${key}`;
  image.replaceChildren(document.querySelector(`.work-grid .photo-${key} img`).cloneNode(true));
  image.setAttribute('role', 'img');
  image.setAttribute('aria-label', gallery[key][1]);
  document.querySelector('#gallery-title').textContent = gallery[key][0];
  openDialog(galleryDialog, button);
}));
