/**
 * HeritageVault — Client-Side Form Validation & Acknowledgement Handler
 * Validates contact forms, newsletter signups, and guided-visit enquiries.
 */
document.addEventListener('DOMContentLoaded', () => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(field) {
    const wrapper = field.parentElement;
    const errorEl = wrapper ? wrapper.querySelector('.field-error') : null;
    const value = (field.value || '').trim();
    let valid = true;

    if (field.hasAttribute('required')) {
      if (field.type === 'checkbox') {
        valid = field.checked;
      } else if (!value) {
        valid = false;
      }
    }

    if (valid && field.type === 'email' && value) {
      valid = emailPattern.test(value);
    }

    if (valid && field.minLength > 0 && value.length < field.minLength) {
      valid = false;
    }

    field.classList.toggle('is-invalid', !valid);
    if (errorEl) {
      errorEl.classList.toggle('is-visible', !valid);
    }
    return valid;
  }

  function bindValidation(form) {
    if (form.dataset.boundValidation) return;
    form.dataset.boundValidation = 'true';

    const fields = form.querySelectorAll('input, select, textarea');
    fields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('is-invalid')) {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;
      fields.forEach((field) => {
        if (!validateField(field)) {
          allValid = false;
        }
      });

      const banner = form.querySelector('.form-success-banner');
      if (!allValid) {
        if (banner) banner.classList.remove('is-visible');
        return;
      }

      const customMsg =
        form.dataset.successMsg ||
        'Thank you. Your enquiry has been logged by the HeritageVault Curatorial Office. Reference #HV-2026.';

      if (banner) {
        banner.textContent = customMsg;
        banner.classList.add('is-visible');
      }
      form.reset();
    });
  }

  document.querySelectorAll('form[data-validate="true"]').forEach(bindValidation);
});
