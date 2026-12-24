export function installFormFeedback(form, schedule = setTimeout) {
  const status = form.querySelector('[data-submit-status]');
  const button = form.querySelector('button[type="submit"]');
  if (!status || !button) return () => {};
  const originalLabel = button.textContent;
  let pending = false;
  const reset = () => {
    pending = false;
    button.disabled = false;
    button.textContent = originalLabel;
    form.setAttribute('aria-busy', 'false');
    status.textContent = '';
  };
  form.addEventListener('submit', event => {
    if (pending) { event?.preventDefault(); return; }
    pending = true;
    button.disabled = true;
    button.textContent = 'Sending your request…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Opening secure submission. Please complete verification if prompted, then wait for the confirmation page. Keep this tab open.';
    schedule(() => {
      if (pending) status.textContent = 'This is taking longer than usual. Your request is not yet confirmed. Please wait; if the page does not continue, contact us by email or WhatsApp below. Avoid submitting the same request again.';
    }, 15000);
  });
  return reset;
}
if (typeof document !== 'undefined') {
  const resets = Array.from(document.querySelectorAll('form[data-quote-form]'), form => installFormFeedback(form));
  window.addEventListener('pageshow', event => { if (event.persisted) resets.forEach(reset => reset()); });
}
