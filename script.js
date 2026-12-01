// Mobile navigation toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('nav-toggle');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  })
);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Dark / light theme toggle (remembered in localStorage)
const root = document.documentElement;
const saved = localStorage.getItem('theme');
root.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// Keep a readable fallback when a photo cannot be loaded.
document.querySelectorAll('.photo-card').forEach(card => {
  const image = card.querySelector('.photo-image');
  const fallback = card.querySelector('.photo-fallback');

  image.addEventListener('load', () => {
    image.hidden = false;
    fallback.hidden = true;
  });
  image.addEventListener('error', () => {
    image.hidden = true;
    fallback.hidden = false;
  });
  if (image.complete && image.naturalWidth === 0) {
    image.hidden = true;
    fallback.hidden = false;
  }
});

const copyButton = document.getElementById('copy-email');
const contactEmail = document.getElementById('contact-email').textContent.trim();
const copyStatus = document.getElementById('copy-status');

const copyText = async text => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall back for browsers that restrict clipboard access.
    }
  }

  const temporaryField = document.createElement('textarea');
  temporaryField.value = text;
  temporaryField.setAttribute('readonly', '');
  temporaryField.style.position = 'fixed';
  temporaryField.style.opacity = '0';
  document.body.appendChild(temporaryField);
  let copied = false;
  try {
    temporaryField.select();
    copied = document.execCommand('copy');
  } finally {
    temporaryField.remove();
  }
  if (!copied) throw new Error('Clipboard access is unavailable.');
};

copyButton.addEventListener('click', async () => {
  try {
    await copyText(contactEmail);
    copyStatus.textContent = 'Email address copied to clipboard.';
  } catch (error) {
    copyStatus.textContent = 'Could not copy the email address. Please copy it manually.';
    console.error('Email copy failed:', error);
  }
});
