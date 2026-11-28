(() => {
  const config = window.QNEX_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Current year
  $('#year').textContent = new Date().getFullYear();

  // Mobile navigation
  const menuButton = $('.menu-toggle');
  const nav = $('#primary-nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  $$('#primary-nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));

  // Progressive reveal animation
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Portfolio category filters
  $$('.filter-btn').forEach(button => button.addEventListener('click', () => {
    $$('.filter-btn').forEach(item => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter;
    $$('.project').forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
    });
  }));

  // Contact details and social links from config.js
  const email = config.email || 'hello@example.com';
  $$('[data-config="email"]').forEach(el => { el.textContent = email; });
  $$('[data-config="location"]').forEach(el => { el.textContent = config.location || 'Nepal'; });
  const phoneText = config.phoneDisplay || 'Add your phone number';
  $$('[data-config="phone"]').forEach(el => { el.textContent = phoneText; });
  const phoneAnchor = $('#phone-contact');
  if (config.whatsappNumber && !config.whatsappNumber.includes('X')) {
    phoneAnchor.href = `https://wa.me/${config.whatsappNumber}`;
    phoneAnchor.target = '_blank';
    phoneAnchor.rel = 'noopener';
  } else {
    phoneAnchor.href = '#contact-form';
    phoneAnchor.addEventListener('click', () => $('#contact-form input[name="phone"]').focus());
  }
  const whatsapp = $('#whatsapp-float');
  if (config.whatsappNumber && !config.whatsappNumber.includes('X')) {
    whatsapp.href = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent('Hello QNEX Digital Solutions! I would like to know more about your services.')}`;
  } else {
    whatsapp.href = '#contact';
    whatsapp.addEventListener('click', event => {
      event.preventDefault();
      $('#contact').scrollIntoView({ behavior: 'smooth' });
      $('#form-status').textContent = 'Add your WhatsApp number in config.js to enable direct WhatsApp chat.';
    });
  }
  const socialConfig = [
    ['instagram', 'IG'], ['facebook', 'FB'], ['tiktok', 'TK'], ['linkedin', 'IN']
  ];
  const socialContainer = $('#social-links');
  socialContainer.innerHTML = '';
  socialConfig.forEach(([key, label]) => {
    const url = config.social && config.social[key];
    if (url) {
      const a = document.createElement('a');
      a.href = url; a.textContent = label; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', key);
      socialContainer.appendChild(a);
    }
  });
  if (!socialContainer.children.length) {
    const note = document.createElement('span');
    note.className = 'social-pending'; note.textContent = 'Social profiles will be added soon.';
    note.style.cssText = 'font-size:11px;color:#8a95a8';
    socialContainer.appendChild(note);
  }

  // Service inquiry links preselect the requested service
  $$('[data-service]').forEach(link => link.addEventListener('click', () => {
    const select = $('#contact-form select[name="service"]');
    select.value = link.dataset.service;
  }));

  // Functional contact handoff: opens a prefilled email draft (no backend/storage).
  const form = $('#contact-form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = $('#form-status');
    if (!form.reportValidity()) {
      status.textContent = 'Please complete the required fields so we can prepare your inquiry.';
      return;
    }
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const senderEmail = String(data.get('email')).trim();
    const phone = String(data.get('phone') || '').trim();
    const service = String(data.get('service'));
    const message = String(data.get('message')).trim();
    const subject = `QNEX Website Inquiry — ${service}`;
    const body = [
      'Hello QNEX Digital Solutions,', '',
      'I would like to discuss a project.', '',
      `Name: ${name}`, `Email: ${senderEmail}`, `Phone: ${phone || 'Not provided'}`,
      `Service: ${service}`, '', 'Project details:', message, '', 'Sent from the QNEX website.'
    ].join('\n');
    status.textContent = 'Opening your email app with the inquiry details. Please press Send in your email app.';
    window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
