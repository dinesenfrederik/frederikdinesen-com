// Contact form for the static homepages: sends to Web3Forms and fires the GA4 `generate_lead`
// conversion (plus a Vercel Analytics event) on success. Validation stays in the DOM.
const EN = () => document.documentElement.lang === 'en';


/** Web3Forms access key (public by design: it only allows sending to the configured inbox). */
export const WEB3FORMS_ACCESS_KEY = "a73841c5-00b2-4351-9783-404ac2866bbd";

export function initForm() {
  const form = document.getElementById('contact-form');
  if (!form || form.dataset.listenerAttached) return;
  form.dataset.listenerAttached = 'true';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const isEn = EN();

    const checked = form.querySelector('input[name="service"]:checked');
    const service = checked ? form.querySelector(`label[for="${checked.id}"]`).textContent.trim() : (isEn ? 'General inquiry' : 'Generel henvendelse');
    const val = (id) => document.getElementById(id)?.value.trim() || '';
    const name = val('cf-name'), band = val('cf-band'), email = val('cf-email');
    const musicReferenceLink = val('cf-music-ref'), message = val('cf-notes');

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Ny henvendelse fra FD Sound Labs: ${name}${band ? ' / ' + band : ''}`,
      from_name: 'FD Sound Labs Website',
      to_email: 'dinesenfrederik@gmail.com',
      name, band, email, service, musicReferenceLink, message,
    };

    document.getElementById('cf-error')?.remove();
    const btn = form.querySelector('button[type="submit"]');
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = isEn ? 'Sending…' : 'Sender…';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Submission failed');
      trackLead(checked ? checked.value : 'other');
      showSuccess(form, payload, isEn);
    } catch (err) {
      console.error('[Web3Forms]', err);
      btn.disabled = false;
      btn.textContent = label;
      const box = document.createElement('p');
      box.id = 'cf-error';
      box.className = 'form-error';
      box.setAttribute('role', 'alert');
      box.textContent = isEn
        ? 'The message could not be sent right now. Please try again, or email dinesenfrederik@gmail.com directly.'
        : 'Beskeden kunne ikke sendes lige nu. Prøv igen, eller skriv direkte til dinesenfrederik@gmail.com.';
      btn.parentElement.after(box);
    }
  });
}

// GA4 key event. `service` is the stable radio value (test/mix/tracking/both/other), so DA and EN
// leads group together; register it as an event-scoped custom dimension in GA4 to report on it.
// Only reaches GA4 after statistics consent (gtag.js isn't loaded before).
function trackLead(service) {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', { service, form_location: 'homepage' });
    }
  } catch (e) { console.warn('[Analytics]', e); }
}

function showSuccess(form, payload, isEn) {
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  if (!form.dataset.originalHtml) form.dataset.originalHtml = form.innerHTML;
  form.innerHTML = `
    <div class="form-success" role="status">
      <h3>${isEn ? 'Thanks, your message is on its way' : 'Tak, din besked er sendt'}</h3>
      <p>${isEn
        ? `I’ll get back to you at <strong>${esc(payload.email)}</strong> within 24 hours.`
        : `Jeg vender tilbage til <strong>${esc(payload.email)}</strong> inden for 24 timer.`}</p>
      <button type="button" class="btn btn-line" id="cf-reset">${isEn ? 'Send another message' : 'Send en ny besked'}</button>
    </div>`;
  document.getElementById('cf-reset').addEventListener('click', () => {
    form.innerHTML = form.dataset.originalHtml;
    delete form.dataset.listenerAttached;
    initForm();
  });
}
