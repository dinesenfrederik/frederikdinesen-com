import { initSite } from './tools/site.js';
import { initForm } from './tools/form.js';

function init() {
  initSite();
  initForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
