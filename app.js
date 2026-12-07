// Split hero headline into letter-by-letter wave spans
function initHeroHeadlineWave() {
  const el = document.getElementById('hero-wave-headline');
  if (!el) return;
  const text = el.textContent.trim();
  let idx = 0;
  const htmlParts = text.split(' ').map((word) => {
    const letters = Array.from(word).map((ch) => {
      return `<span class="calme-letter" style="--i:${idx++}">${ch}</span>`;
    }).join('');
    return `<span class="inline-block whitespace-nowrap">${letters}</span>`;
  });
  el.innerHTML = htmlParts.join(' ');
}

function initBookingFromQuery() {
  const serviceSelect = document.getElementById('booking-service');
  if (!serviceSelect) return;

  const params = new URLSearchParams(window.location.search);
  const serviceValue = params.get('service');
  if (!serviceValue) return;

  const optionExists = Array.from(serviceSelect.options).some((opt) => opt.value === serviceValue);
  if (optionExists) {
    serviceSelect.value = serviceValue;
  }
}

function toggleMobileMenu(forceState) {
  const drawer = document.getElementById('mobile-nav-drawer');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');
  if (!drawer || !toggleBtn || !openIcon || !closeIcon) return;

  const shouldOpen = typeof forceState === 'boolean'
    ? forceState
    : drawer.classList.contains('hidden');

  if (shouldOpen) {
    drawer.classList.remove('hidden');
    toggleBtn.setAttribute('aria-expanded', 'true');
    openIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
  } else {
    drawer.classList.add('hidden');
    toggleBtn.setAttribute('aria-expanded', 'false');
    openIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  }
}

function toggleFaq(index) {
  const panel = document.getElementById(`faq-panel-${index}`);
  const icon = document.getElementById(`faq-icon-${index}`);
  if (!panel || !icon) return;

  const isHidden = panel.classList.contains('hidden');
  const button = panel.previousElementSibling;
  if (isHidden) {
    panel.classList.remove('hidden');
    icon.textContent = '−';
    if (button) button.setAttribute('aria-expanded', 'true');
  } else {
    panel.classList.add('hidden');
    icon.textContent = '+';
    if (button) button.setAttribute('aria-expanded', 'false');
  }
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const service = document.getElementById('booking-service').value;
  const name = document.getElementById('booking-name').value.trim();
  const email = document.getElementById('booking-email').value.trim();
  const date = document.getElementById('booking-date').value;
  const time = document.getElementById('booking-time').value;
  const confirmation = document.getElementById('booking-confirmation');
  const detail = document.getElementById('booking-summary-detail');

  const whenStr = date ? ` on ${date} (${time})` : ` (${time})`;
  detail.textContent = `${name} (${email}) selected ${service}${whenStr}. Click "book directly on jane" to complete your live reservation.`;
  confirmation.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroHeadlineWave();
  initBookingFromQuery();
});
