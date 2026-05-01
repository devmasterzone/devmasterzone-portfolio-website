/* ============================================================
   FORM.JS — Contact form validation & submission
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    fullName: { el: document.getElementById('fullName'), err: document.getElementById('nameError'), validate: v => v.trim().length >= 2 ? '' : 'Please enter your full name (min 2 characters).' },
    email:    { el: document.getElementById('email'),    err: document.getElementById('emailError'), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address.' },
    subject:  { el: document.getElementById('subject'),  err: document.getElementById('subjectError'), validate: v => v.trim().length >= 3 ? '' : 'Subject must be at least 3 characters.' },
    message:  { el: document.getElementById('message'),  err: document.getElementById('messageError'), validate: v => v.trim().length >= 20 ? '' : 'Message must be at least 20 characters.' },
  };

  // Live validation
  Object.values(fields).forEach(({ el, err, validate }) => {
    el.addEventListener('blur', () => {
      const msg = validate(el.value);
      err.textContent = msg;
      el.classList.toggle('error', !!msg);
    });
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) {
        const msg = validate(el.value);
        err.textContent = msg;
        el.classList.toggle('error', !!msg);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;

    Object.values(fields).forEach(({ el, err, validate }) => {
      const msg = validate(el.value);
      err.textContent = msg;
      el.classList.toggle('error', !!msg);
      if (msg) valid = false;
    });

    if (!valid) return;

    // Simulate submission
    const btnText = document.getElementById('btnText');
    const btnLoading = document.getElementById('btnLoading');
    const submitBtn = document.getElementById('submitBtn');

    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;

    await new Promise(resolve => setTimeout(resolve, 2000));

    btnText.style.display = 'inline-flex';
    btnLoading.style.display = 'none';
    submitBtn.disabled = false;

    form.reset();
    Object.values(fields).forEach(({ el }) => el.classList.remove('error'));

    if (typeof showToast === 'function') {
      showToast('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
    }
  });
});
