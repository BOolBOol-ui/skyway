/* ============================================================
   COUNTRY DATA – add a new country by adding one object here
   ============================================================ */
const img = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1920&q=80`;

const countries = [
  { id: 'egypt',  name: 'Egypt',        flag: '🇪🇬', price: 199, city: 'Cairo',
    tagline: 'Walk in the footsteps of the pharaohs.',
    image: img('1503177119275-0aa32b3a9368'), gradient: 'linear-gradient(135deg,#c9892b,#5a3a10)' },
  { id: 'france', name: 'France',       flag: '🇫🇷', price: 329, city: 'Paris',
    tagline: 'Romance, art and the City of Light await.',
    image: img('1502602898657-3e91760cbb34'), gradient: 'linear-gradient(135deg,#3a5fa8,#1a2a52)' },
  { id: 'italy',  name: 'Italy',        flag: '🇮🇹', price: 299, city: 'Rome',
    tagline: 'Step into the glory of ancient Rome.',
    image: img('1552832230-c0197dd311b5'), gradient: 'linear-gradient(135deg,#b5532b,#4a2310)' },
  { id: 'uk',     name: 'United Kingdom', flag: '🇬🇧', price: 349, city: 'London',
    tagline: 'Tea time under the chimes of Big Ben.',
    image: img('1513635269975-59663e0ac1ad'), gradient: 'linear-gradient(135deg,#4a5a78,#1a2234)' },
  { id: 'japan',  name: 'Japan',        flag: '🇯🇵', price: 599, city: 'Tokyo',
    tagline: 'Where tradition meets the future, beneath Mount Fuji.',
    image: img('1490806843957-31f4c9a91c65'), gradient: 'linear-gradient(135deg,#d96a8a,#2a3a6a)' },
  { id: 'usa',    name: 'USA',          flag: '🇺🇸', price: 549, city: 'New York',
    tagline: 'Give us your dreams – the big apple is calling.',
    image: img('1605130284535-11dd9eedc58a'), gradient: 'linear-gradient(135deg,#2a5a8a,#0f1f3a)' },
  { id: 'uae',    name: 'UAE',          flag: '🇦🇪', price: 279, city: 'Dubai',
    tagline: 'Touch the sky at the top of Burj Khalifa.',
    image: img('1512453979798-5ea266f8880c'), gradient: 'linear-gradient(135deg,#1f7ab0,#0a2038)' },
  { id: 'turkey', name: 'Turkey',       flag: '🇹🇷', price: 249, city: 'Istanbul',
    tagline: 'Where East meets West, beside Hagia Sophia.',
    image: img('1541432901042-2d8bd64b4a9b'), gradient: 'linear-gradient(135deg,#a8452f,#3a1a14)' },
  { id: 'saudi',  name: 'Saudi Arabia', flag: '🇸🇦', price: 229, city: 'Riyadh',
    tagline: 'Discover the Kingdom – skylines and sacred heritage.',
    image: img('1586724237569-f3d0c1dee8c6'), gradient: 'linear-gradient(135deg,#2f7a4a,#0f2a1a)' },
  { id: 'greece', name: 'Greece',       flag: '🇬🇷', price: 289, city: 'Athens',
    tagline: 'Blue domes and golden sunsets in Santorini.',
    image: img('1570077188670-e3a8d69ac5ff'), gradient: 'linear-gradient(135deg,#2a8ad0,#0d2a55)' }
];

const airlines = [
  { name: 'EgyptAir',        code: 'MS' }, { name: 'Emirates',        code: 'EK' },
  { name: 'Qatar Airways',   code: 'QR' }, { name: 'Turkish Airlines', code: 'TK' },
  { name: 'Lufthansa',       code: 'LH' }, { name: 'Air France',      code: 'AF' }
];
const classMultiplier = { Economy: 1, Business: 2.6, First: 4.2 };

/* ---------- DOM refs ---------- */
const $ = id => document.getElementById(id);
const navbar = $('navbar'), navLinks = $('navLinks');
const bgs = [$('bgA'), $('bgB')];
const cardsBox = $('countryCards');
let activeBg = 0, current = countries[0], selectedFlight = null;

/* ---------- Navbar ---------- */
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));
$('hamburger').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ---------- Preload images (instant switching) ---------- */
const loaded = {};
countries.forEach(c => {
  const im = new Image();
  im.onload  = () => (loaded[c.id] = true);
  im.onerror = () => (loaded[c.id] = false);   // fallback gradient will be used
  im.src = c.image;
});

/* ---------- Render country cards ---------- */
countries.forEach(c => {
  const el = document.createElement('div');
  el.className = 'card';
  el.dataset.id = c.id;
  el.innerHTML = `<span class="flag">${c.flag}</span><h3>${c.name}</h3><p>from</p><div class="price">$${c.price}</div>`;
  el.addEventListener('click', () => {
    selectCountry(c.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  cardsBox.appendChild(el);
});

/* ---------- Select a country: change hero, form, active card ---------- */
function setBackground(c) {
  const next = bgs[1 - activeBg], prev = bgs[activeBg];
  // use image if it loaded fine, otherwise the gradient fallback
  next.style.backgroundImage = loaded[c.id] === false
    ? c.gradient
    : `url("${c.image}"), ${c.gradient}`;
  next.classList.add('active');
  prev.classList.remove('active');
  activeBg = 1 - activeBg;
}

function selectCountry(id) {
  current = countries.find(c => c.id === id);
  setBackground(current);

  // restart the text animation
  const t = $('heroTitle'), p = $('heroTagline');
  t.textContent = `Fly to ${current.name}`;
  p.textContent = current.tagline;
  [t, p].forEach(e => { e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; });

  $('to').value = `${current.city}, ${current.name}`;
  document.querySelectorAll('.card').forEach(c => c.classList.toggle('active', c.dataset.id === id));
}

/* ---------- Dates: min today, return after departure ---------- */
const iso = d => d.toISOString().split('T')[0];
const today = new Date();
$('depart').min = $('ret').min = iso(today);
$('depart').addEventListener('change', () => { $('ret').min = $('depart').value || iso(today); });

/* ---------- Search + validation ---------- */
$('searchForm').addEventListener('submit', e => {
  e.preventDefault();
  const err = $('formError');
  const from = $('from').value.trim(), dep = $('depart').value, ret = $('ret').value;
  const pax = parseInt($('pax').value, 10);

  err.textContent = '';
  if (!from)                      return (err.textContent = '⚠ Please enter your departure city.');
  if (!$('to').value)             return (err.textContent = '⚠ Please pick a destination from the list below.');
  if (!dep)                       return (err.textContent = '⚠ Please choose a departure date.');
  if (!ret)                       return (err.textContent = '⚠ Please choose a return date.');
  if (ret <= dep)                 return (err.textContent = '⚠ Return date must be after the departure date.');
  if (!pax || pax < 1 || pax > 9) return (err.textContent = '⚠ Passengers must be between 1 and 9.');

  renderFlights(from, dep, ret, pax, $('cabin').value);
});

/* ---------- Generate fake flights ---------- */
const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pad = n => String(n).padStart(2, '0');

function renderFlights(from, dep, ret, pax, cabin) {
  const list = $('flightList');
  list.innerHTML = '';
  const shuffled = [...airlines].sort(() => Math.random() - .5).slice(0, rand(4, 6));

  shuffled.forEach((al, i) => {
    const depH = rand(0, 22), depM = rand(0, 11) * 5;
    const durMin = rand(150, 780);
    const arr = (depH * 60 + depM + durMin) % 1440;
    const stops = durMin > 480 ? '1 stop' : 'Non-stop';
    const price = Math.round(current.price * classMultiplier[cabin] * (0.85 + Math.random() * 0.5));

    const f = { airline: al.name, price, total: price * pax, from, dep, cabin, pax };
    const card = document.createElement('div');
    card.className = 'flight';
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="airline"><strong>${al.name}</strong><small>${al.code}${rand(100, 999)} · ${cabin}</small></div>
      <div class="route">
        <div class="time">${pad(depH)}:${pad(depM)}<small>${from.slice(0, 12)}</small></div>
        <div class="line">${Math.floor(durMin / 60)}h ${durMin % 60}m · ${stops}</div>
        <div class="time">${pad(Math.floor(arr / 60))}:${pad(arr % 60)}<small>${current.city}</small></div>
      </div>
      <div class="fprice">$${price}<small>per person · $${price * pax} total</small></div>
      <button class="btn btn-primary">Book Now</button>`;
    card.querySelector('button').addEventListener('click', () => openModal(f));
    list.appendChild(card);
  });

  $('resultsSub').textContent = `${from} → ${current.city}, ${current.name} · ${dep} to ${ret} · ${pax} passenger(s) · ${cabin}`;
  $('results').hidden = false;
  $('results').scrollIntoView({ behavior: 'smooth' });
}

/* ---------- Booking modal ---------- */
const modal = $('modal');

function openModal(flight) {
  selectedFlight = flight;
  $('modalSummary').textContent = `${flight.airline} · ${flight.from} → ${current.city} · $${flight.total} total`;
  $('bookingForm').reset();
  $('bookingError').textContent = '';
  $('bookingStep').hidden = false;
  $('successStep').hidden = true;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}
$('closeModal').addEventListener('click', closeModal);
$('doneBtn').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

$('bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('pName').value.trim(), email = $('pEmail').value.trim(), phone = $('pPhone').value.trim();
  const err = $('bookingError');

  if (name.length < 3)                                    return (err.textContent = 'Please enter your full name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))       return (err.textContent = 'Please enter a valid email address.');
  if (!/^[+\d][\d\s-]{6,}$/.test(phone))                  return (err.textContent = 'Please enter a valid phone number.');

  const ref = 'SW' + Math.random().toString(36).slice(2, 8).toUpperCase() + rand(10, 99);
  $('refNumber').textContent = ref;
  $('successSummary').textContent = `Thank you, ${name.split(' ')[0]}! Confirmation sent to ${email}.`;
  $('bookingStep').hidden = true;
  $('successStep').hidden = false;
});

/* ---------- Init ---------- */
selectCountry(countries[0].id);
