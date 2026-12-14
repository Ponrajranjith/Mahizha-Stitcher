/* ============================================================
   MAHIZHA STITCHER — customer site app
   Services · gallery · booking system · animations
   ============================================================ */
'use strict';

const PHONE = '+918778118330';
const WHATSAPP = 'https://wa.me/' + PHONE.slice(1);

/* ---------------- services data ---------------- */
const SERVICES = [
  {
    id: 'blouse-stitching',
    name: 'Blouse Stitching',
    img: 'blouse-designs.png',
    tag: 'Most loved',
    price: 'From ₹350',
    short: 'Perfectly fitted designer blouses — plain, padded, princess-cut, high-neck and back-neck styles stitched to your measurements.',
    long: 'Our signature service. Choose your neckline, sleeve length, lining and closure — we cut and stitch your blouse to your exact measurements with hand-finished seams. Bridal, silk, cotton and fancy materials all welcome.',
    features: ['All neck & sleeve designs', 'Padded & lined options', 'Bridal & silk expertise', 'Free fitting adjustment'],
  },
  {
    id: 'aari-work',
    name: 'Aari & Maggam Work',
    img: 'aari.avif',
    tag: 'Signature',
    price: 'From ₹1,200',
    short: 'Hand-embroidered Aari hook work on blouses, lehengas and sarees — florals, jaal, maggam beads and zari motifs.',
    long: 'Every motif is worked by hand with the aari hook by our skilled artisans. Bring your material or let us stitch and embroider the complete piece — bridal blouses, party-wear and lehenga panels.',
    features: ['Hand aari hook embroidery', 'Zari, sequin & bead motifs', 'Bridal designs & catalogues', 'Bring your own material'],
  },
  {
    id: 'zardosi-bead-work',
    name: 'Zardosi & Bead Work',
    img: 'zardosi.avif',
    tag: 'Bridal',
    price: 'From ₹1,800',
    short: 'Rich zardosi, cut-bead, kundan and pearl work for bridal and reception wear — regal, heavy and durable.',
    long: 'Traditional zardosi embroidery with gold thread, cut beads, kundan, pearls and stones — applied by hand for a royal finish that survives many wears. Ideal for bridal blouses, lehengas and anarkalis.',
    features: ['Gold zardosi thread work', 'Kundan, pearl & cut beads', 'Reception & bridal wear', 'Secure, durable finishing'],
  },
  {
    id: 'thread-mirror-work',
    name: 'Thread & Mirror Work',
    img: 'thread-mirror.jpg',
    tag: 'Festive',
    price: 'From ₹800',
    short: 'Colourful thread embroidery with mirror, kutch and folk motifs — perfect for festive kurtis, blouses and dupattas.',
    long: 'Vibrant thread embroidery combined with tiny abhla (mirrors), kutch and rabari styles. Lightweight, colourful and comfortable — beautiful on kurtis, blouse yokes and dupattas.',
    features: ['Mirror (abhla) work', 'Kutch & folk motifs', 'Colourful silk threads', 'Kurtis, blouses & dupattas'],
  },
  {
    id: 'mehndi',
    name: 'Mehndi Services',
    img: 'mehndi.jpeg',
    tag: 'At home or shop',
    price: 'From ₹300',
    short: 'Bridal, Arabic and Rajasthani henna art — applied at the boutique or at your home for weddings and festivals.',
    long: 'Our resident mehndi artists create intricate bridal full-hand and leg designs, Arabic trails and festive patterns using natural, skin-friendly henna. Guest mehndi for functions can be done at your location.',
    features: ['Bridal full-hand & leg', 'Arabic & Rajasthani styles', 'Home visits for functions', 'Natural dark-stain henna'],
  },
  {
    id: 'pre-pleated-sarees',
    name: 'Pre-Pleated Sarees',
    img: 'saree-packaging.png',
    tag: 'Ready to drape',
    price: 'From ₹200',
    short: 'Sarees professionally pre-pleated and set — drape beautifully in under two minutes, pleats that stay crisp.',
    long: 'We pre-pleat your saree to your waist measurement and set the pleats so they stay sharp — just tuck and go. Ideal for brides, mothers of the couple, and anyone who wants a perfect drape without the fuss.',
    features: ['Pleats set to your size', 'Stays crisp all day', 'Silk, georgette & fancy', 'Wedding-day time-saver'],
  },

  {
    id: 'alterations',
    name: 'Alterations & More',
    img: 'tailoring.jpg',
    tag: 'Walk-in friendly',
    price: 'From ₹80',
    short: 'Resizing, hemming, repairs, saree fall & pico, kurti stitching and all everyday tailoring under one roof.',
    long: 'Loose or tight, long or short — we take in, let out, hem and repair kurtas, blouses, trousers and dresses. We also do saree fall & pico, kurti and salwar stitching, kids wear and shirt stitching.',
    features: ['Resize & refit', 'Saree fall & pico', 'Repairs & rework', 'Kurti, salwar & shirt stitching'],
  },
];

/* ---------------- gallery data ---------------- */
const GALLERY = [
  { cat: 'aari', cap: 'Bridal jaal aari blouse', img: 'aari.avif' },
  { cat: 'zardosi', cap: 'Zardosi & pearl reception blouse', img: 'zardosi.avif' },
  { cat: 'mehndi', cap: 'Bridal mehndi, full hand', img: 'mehndi.jpeg' },
  { cat: 'saree', cap: 'Pre-pleated silk sarees, gift-wrapped', img: 'saree-packaging.png' },
  { cat: 'mirror', cap: 'Mirror-work festive yoke', img: 'thread-mirror.jpg' },
  { cat: 'aari', cap: 'Designer aari blouse detail', img: 'blouse-designs.png' },
  { cat: 'saree', cap: 'Elegant silk saree drape', img: 'saree-drape.jpg' },
  { cat: 'mirror', cap: 'Thread & mirror embellishment', img: 'mirror-work.jpg' },
];

/* ---------------- helpers ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let toastT;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 3500);
}

/* ---------------- services render ---------------- */
function renderServices() {
  $('#svcGrid').innerHTML = SERVICES.map((s, i) => `
    <article class="svc-card reveal" data-id="${s.id}" style="transition-delay:${(i % 3) * 80}ms">
      <div class="svc-img">
        <img src="${s.img}" alt="${esc(s.name)} — handcrafted at Mahizha Stitcher" loading="lazy">
        ${s.tag ? `<span class="svc-tag">${esc(s.tag)}</span>` : ''}
        <span class="svc-price">${esc(s.price)}</span>
      </div>
      <div class="svc-body">
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.short)}</p>
        <div class="svc-acts">
          <button class="btn btn-ghost detail" data-detail="${s.id}">View Details</button>
          <a class="btn btn-gold" href="#book" data-book="${s.id}">Book Now</a>
        </div>
      </div>
    </article>`).join('');
}

/* ---------------- service detail modal ---------------- */
function openService(id) {
  const s = SERVICES.find(x => x.id === id);
  if (!s) return;
  const d = $('#svcDetail');
  d.innerHTML = `
    <button class="x" aria-label="Close">×</button>
    <img src="${s.img}" alt="${esc(s.name)} — Mahizha Stitcher">
    <span class="eyebrow">${esc(s.tag || 'Service')}</span>
    <h2 style="font-size:26px">${esc(s.name)}</h2>
    <p class="lead">${esc(s.long)}</p>
    <ul class="ticks">${s.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
    <div class="svc-li"><b>Starting at</b><span style="font-family:var(--serif);font-weight:700">${esc(s.price)}</span></div>
    <a class="btn btn-gold btn-full" href="#book" data-book="${s.id}" data-from-modal="1">Book Now</a>`;
  $('#svcModal').hidden = false;
  document.body.style.overflow = 'hidden';
  d.querySelector('.x').addEventListener('click', closeModals);
}

function closeModals() {
  ['#svcModal', '#bookModal'].forEach(sel => { $(sel).hidden = true; });
  document.body.style.overflow = '';
}

/* ---------------- bookings ---------------- */
const BK_KEY = 'mahizha_bookings';
function getBookings() { try { return JSON.parse(localStorage.getItem(BK_KEY)) || []; } catch { return []; } }
function saveBookings(b) { try { localStorage.setItem(BK_KEY, JSON.stringify(b)); } catch (e) { console.warn('Could not save in this browser', e); } }


// Apps Script web app address (ends in /exec). Sends the owner's alert at once.
const INSTANT_ALERT_URL = 'https://script.google.com/macros/s/AKfycbySs44OgMIiaIABgoRcU_3HLWY84_Z_6hXuu7R5GUlbtvw17UX_0PRzCMt14ek5bQ0ieA/exec';

async function makeBooking(data) {
  const firebase = await firebaseReady;

  const bookingData = {
    ...data,
    status: 'Pending confirmation',
    createdAt: firebase.serverTimestamp()
  };

  const docRef = await firebase.addDoc(
    firebase.collection(firebase.db, 'bookings'),
    bookingData
  );

  if (INSTANT_ALERT_URL) {
    fetch(INSTANT_ALERT_URL, { method: 'POST', mode: 'no-cors', keepalive: true }).catch(() => {});
  }

  const b = {
    ...data,
    id: docRef.id,
    status: 'Pending confirmation',
    at: new Date().toISOString()
  };

  const all = getBookings();
  all.unshift(b);
  saveBookings(all);
  renderBookings();

  return b;
}


function fillServiceSelect(sel, preId) {
  sel.innerHTML = SERVICES.map(s => `<option value="${s.id}">${esc(s.name)} · ${esc(s.price)}</option>`).join('');
  if (preId) sel.value = preId;
}

function cleanPhone(v) {
  const d = v.replace(/\D/g, '');
  return d.length === 12 && d.startsWith('91') ? d.slice(2) : d.length === 11 && d.startsWith('0') ? d.slice(1) : d;
}
function validatePhone(v) { return /^[6-9]\d{9}$/.test(cleanPhone(v)); }


function bookingFormHandler(formId, fields) {
  $(formId).addEventListener('submit', async e => {
    e.preventDefault();

    const name = $(fields.name).value.trim();
    const phone = $(fields.phone).value.trim();
    const date = $(fields.date).value;

    if (!name) {
      toast('Please enter your name');
      $(fields.name).focus();
      return;
    }

    if (!validatePhone(phone)) {
      toast('Please enter a valid 10-digit mobile number');
      $(fields.phone).focus();
      return;
    }

    if (!date) {
      toast('Please choose a preferred date');
      $(fields.date).focus();
      return;
    }

    const svcId = fields.service
      ? $(fields.service).value
      : ($(formId).dataset.service || fields.svcId);

    const svc = SERVICES.find(s => s.id === svcId);

    const btn = $(formId).querySelector('[type="submit"]');
    if (btn.disabled) return; // stops double submissions
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending…';
    const slow = setTimeout(() => toast('Still sending. Please check your internet and keep this page open.'), 12000);

    try {
      const b = await makeBooking({
        name: name.slice(0, 100),
        phone: cleanPhone(phone),
        date,
        time: $(fields.time).value,
        service: svc ? svc.name : 'Service',
        serviceId: svcId,
        mode: fields.mode ? $(fields.mode).value : 'At the boutique',
        notes: $(fields.notes).value.trim().slice(0, 1000)
      });

      if (fields.after) fields.after(b);

      toast('✓ Your booking request has been submitted successfully! We will call ' + phone + ' to confirm.');

    } catch (error) {
      console.error('Firebase booking error:', error);
      toast('Booking failed (' + (error.code || 'connection error') + '). Please call 87781 18330.');
    } finally {
      clearTimeout(slow);
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}

/* ---------------- book form (main section) ---------------- */
function initBookingForm() {
  bookingFormHandler('#bookForm', {
    name: '#bkName', phone: '#bkPhone', date: '#bkDate',
    time: '#bkTime', service: '#bkService', mode: '#bkMode', notes: '#bkNotes',
    after: () => { $('#bookForm').reset(); },
  });
}

/* ---------------- book modal (from Book Now buttons) ---------------- */
function initBookModal() {
  bookingFormHandler('#bmForm', {
    name: '#bmName', phone: '#bmPhone', date: '#bmDate',
    time: '#bmTime', notes: '#bmNotes',
    svcId: null, // read from form dataset
    after: () => { closeModals(); openBookings(); },
  });
}

let pendingSvc = null;
function openBookModal(svcId) {
  pendingSvc = svcId;
  const s = SERVICES.find(x => x.id === svcId);
  $('#bmTitle').textContent = s ? s.name : 'Book a service';
  $('#bmDesc').textContent = s ? s.price + ' · Tell us your date and we\'ll confirm by phone.' : '';
  $('#bmForm').dataset.service = svcId;
  $('#bookModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

/* ---------------- bookings drawer ---------------- */
function openBookings() {
  renderBookings();
  $('#veil').classList.add('on');
  $('#bookDrawer').classList.add('on');
  document.body.style.overflow = 'hidden';
}
function closeBookings() {
  $('#veil').classList.remove('on');
  $('#bookDrawer').classList.remove('on');
  document.body.style.overflow = '';
}
function renderBookings() {
  const list = getBookings();
  const body = $('#bdBody');
  if (!list.length) {
    body.innerHTML = '<div class="empty">No bookings yet.<br>Use “Book Now” to reserve a service.</div>';
    return;
  }
  body.innerHTML = list.map(b => `
    <div class="bk-item">
      <div class="h"><span>${esc(b.service)}</span><span class="pill">${esc(b.status)}</span></div>
      <div class="meta"><b>${esc(b.name)}</b> · ${esc(b.phone)}</div>
      <div class="meta">${esc(b.date)} · ${esc(b.time)} · ${esc(b.mode)}</div>
      ${b.notes ? `<div class="meta">“${esc(b.notes)}”</div>` : ''}
      <div class="meta">Ref: <b>${esc(b.id)}</b></div>
      <button class="bk-cancel" data-cancel="${esc(b.id)}">Remove from this list</button>
    </div>`).join('');
}
function initBookingsDrawer() {
  $('#bookFab').addEventListener('click', openBookings);
  $('#bdClose').addEventListener('click', closeBookings);
  $('#veil').addEventListener('click', () => { closeBookings(); closeModals(); });
  $('#bdBody').addEventListener('click', e => {
    const id = e.target.dataset && e.target.dataset.cancel;
    if (!id) return;
    if (!confirm('Remove from this list? To cancel the appointment, please call 87781 18330.')) return;
    saveBookings(getBookings().filter(b => b.id !== id));
    renderBookings();
    toast('Removed from this list');
  });
}

/* ---------------- gallery ---------------- */
function renderGallery() {
  const cats = [['all', 'All work'], ['aari', 'Aari'], ['zardosi', 'Zardosi'], ['mirror', 'Mirror'], ['mehndi', 'Mehndi'], ['saree', 'Sarees']];
  $('#galChips').innerHTML = cats.map(([id, label], i) =>
    `<button class="chip${i === 0 ? ' on' : ''}" data-cat="${id}">${label}</button>`).join('');
  $('#galGrid').innerHTML = GALLERY.map((g, i) => `
    <figure class="gal-item reveal${g.cat !== 'aari' ? '' : ''}" data-cat="${g.cat}" style="transition-delay:${(i % 4) * 70}ms">
      <img src="${g.img}" alt="${esc(g.cap)} — Mahizha Stitcher gallery" loading="lazy">
      <figcaption class="gcap">${esc(g.cap)}</figcaption>
    </figure>`).join('');
  $('#galChips').addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    $$('#galChips .chip').forEach(c => c.classList.toggle('on', c === btn));
    const cat = btn.dataset.cat;
    $$('#galGrid .gal-item').forEach(f => f.classList.toggle('hide', cat !== 'all' && f.dataset.cat !== cat));
  });
}

/* ---------------- nav ---------------- */
function initNav() {
  const nav = $('#nav');
  const links = $('#navLinks');
  const burger = $('#burger');
  const onScroll = () => {
    const top = window.scrollY < 40;
    nav.classList.toggle('scrolled', !top);
    nav.classList.toggle('on-top', top);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.classList.toggle('x', open);
    burger.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => {
    if (e.target.closest('a')) { links.classList.remove('open'); burger.classList.remove('x'); burger.setAttribute('aria-expanded', 'false'); }
  });
}

/* ---------------- hash routing (#/service/…) ---------------- */
function initRouting() {
  const go = () => {
    const m = location.hash.match(/^#\/service\/([\w-]+)/);
    if (m) { const s = SERVICES.find(x => x.id === m[1]); if (s) openService(s.id); }
  };
  window.addEventListener('hashchange', go);
  go();
}

/* ---------------- reveal on scroll ---------------- */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));
}

/* ---------------- hero counters ---------------- */
function initCounters() {
  const els = $$('.hero-stats b[data-count]');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, t0 = performance.now();
      const tick = now => {
        const p = Math.min((now - t0) / 1400, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN') + (target >= 4500 ? '+' : target >= 8 ? '+' : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  els.forEach(el => io.observe(el));
}

/* ---------------- global clicks (delegation) ---------------- */
function initDelegation() {
  document.addEventListener('click', e => {
    const book = e.target.closest('[data-book]');
    if (book) {
      const id = book.dataset.book;
      // allow hash default for modal-booked items opened from svc modal
      closeModals();
      openBookModal(id);
      return;
    }
    const det = e.target.closest('[data-detail]');
    if (det) { openService(det.dataset.detail); return; }
    const card = e.target.closest('.svc-card');
    if (card && !e.target.closest('a,button')) openService(card.dataset.id);
  });
  $('#bmClose').addEventListener('click', closeModals);
  $('#svcModal').addEventListener('click', e => { if (e.target === $('#svcModal')) closeModals(); });
  $('#bookModal').addEventListener('click', e => { if (e.target === $('#bookModal')) closeModals(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModals(); closeBookings(); } });
}

/* ---------------- init ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#yr').textContent = new Date().getFullYear();
  renderServices();
  renderGallery();
  fillServiceSelect($('#bkService'));
  initNav();
  initBookingForm();
  initBookModal();
  initBookingsDrawer();
  initDelegation();
  initRouting();
  initReveal();
  initCounters();
  // hero bg fade-in once loaded
  const hbg = document.querySelector('.hero-bg img');
  if (hbg) {
    if (hbg.complete) hbg.classList.add('loaded');
    else hbg.addEventListener('load', () => hbg.classList.add('loaded'));
  }
  // min date = today
  const today = new Date().toLocaleDateString('en-CA'); // local date, not UTC
  ['#bkDate', '#bmDate'].forEach(s => $(s).min = today);
});


/* Firebase connection */
const firebaseReady = Promise.all([
  import("https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js"),
  import("https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js"),
  import("https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js")
]).then(([firebase, firestore, authModule]) => {

  const firebaseConfig = {
    apiKey: "AIzaSyDeTRrNPTYYIv0K9Pi-gVvMjBot1fsDvZg",
    authDomain: "mahizha-stitcher.firebaseapp.com",
    projectId: "mahizha-stitcher",
    storageBucket: "mahizha-stitcher.firebasestorage.app",
    messagingSenderId: "1026171699656",
    appId: "1:1026171699656:web:e9edfddaa1b5930edd80fd",
    measurementId: "G-RCXNGY8PGF"
  };

  const app = firebase.initializeApp(firebaseConfig);
  const db = firestore.getFirestore(app);
  const auth = authModule.getAuth(app);

  return {
    app,
    db,
    auth,

    // Firestore
    collection: firestore.collection,
    addDoc: firestore.addDoc,
    serverTimestamp: firestore.serverTimestamp,
    doc: firestore.doc,
    updateDoc: firestore.updateDoc,
    onSnapshot: firestore.onSnapshot,
    query: firestore.query,
    orderBy: firestore.orderBy,

    // Authentication
    signIn: authModule.signInWithEmailAndPassword,
    signOut: authModule.signOut,
    onAuthStateChanged: authModule.onAuthStateChanged
  };
});


/* ---------------- booking notifications ---------------- */
const swReady = 'serviceWorker' in navigator
  ? navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).catch(e => { console.warn('Service worker failed', e); return null; })
  : Promise.resolve(null);

let pendingBookingId = new URLSearchParams(location.search).get('booking');

// Runs now, and again once the bookings load (for example after logging in)
function highlightPending() {
  const card = Array.from(document.querySelectorAll('[data-card]')).find(el => el.dataset.card === pendingBookingId);
  if (!card || !card.offsetParent) return;
  pendingBookingId = null;
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.style.outline = '3px solid #c9a227';
  setTimeout(() => { card.style.outline = ''; }, 5000);
}

function openBookingInDashboard(id) {
  pendingBookingId = id;
  location.hash = 'owner';
  setTimeout(highlightPending, 300);
}

/* ---------------- push alerts (work when the site is closed) ---------------- */
// Firebase Console > Project settings > Cloud Messaging > Web Push certificates
const VAPID_KEY = 'BEqYPC_i5cc_3219kDAmRnMbNrQgB4QNIieYwptHMoJYnGug_Ns9CJUFkGW-D1irxY400psS-rf8pvEjQFVZAts';
let pushListening = false;

async function enablePushAlerts() {
  if (VAPID_KEY.startsWith('PASTE')) throw new Error('Add the VAPID key in app.js first.');
  if (!('Notification' in window) || await Notification.requestPermission() !== 'granted') {
    throw new Error('Notifications are blocked or not supported on this browser.');
  }
  const fb = await firebaseReady;
  const base = 'https://www.gstatic.com/firebasejs/13.5.0/firebase-';
  const [m, fs] = await Promise.all([import(base + 'messaging.js'), import(base + 'firestore.js')]);
  if (!await m.isSupported()) throw new Error('This browser does not support push alerts.');
  const messaging = m.getMessaging(fb.app);
  if (!pushListening) {
    pushListening = true;
    m.onRegistered(messaging, fid => {
      fs.setDoc(fs.doc(fb.db, 'ownerDevices', fid), { updatedAt: fs.serverTimestamp() })
        .then(() => toast('✓ Booking alerts are on for this device'))
        .catch(e => toast('Could not save this device (' + e.code + ')'));
    });
  }
  await m.register(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: await swReady });
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', e => {
    if (e.data && e.data.type === 'open-booking') openBookingInDashboard(e.data.id);
  });
  navigator.serviceWorker.startMessages();
}

async function showBookingNotification(id, body) {
  const title = 'You have received a new booking!';
  const options = { body, tag: id, icon: 'logo.png', data: { id } };
  try {
    const reg = await swReady;
    if (reg) { await reg.showNotification(title, options); return; }
    const n = new Notification(title, options);
    n.onclick = () => { window.focus(); openBookingInDashboard(id); n.close(); };
  } catch (e) { console.warn('Notification not supported', e); }
}

/* =========================================
   MAHIZHA STITCHER - OWNER DASHBOARD
========================================= */

const OWNER_UID = 'BfCIWdv3UgaC3dxpjl3e7cm1D9D2';

let stopBookingListener = null;

async function initOwnerDashboard() {

  const firebase = await firebaseReady;

  const panel = document.getElementById('ownerPanel');
  const login = document.getElementById('ownerLogin');
  const dashboard = document.getElementById('ownerDashboard');
  const loginForm = document.getElementById('ownerLoginForm');
  const message = document.getElementById('ownerMessage');
  const bookingsArea = document.getElementById('ownerBookings');

  if (!panel || !loginForm) return;

  // Show dashboard only when owner opens #owner
  function showOwnerPage() {
    const isOwner = location.hash === '#owner';
    panel.style.display = isOwner ? 'block' : 'none';
    ['main', 'footer', '#bookFab'].forEach(sel => { document.querySelector(sel).style.display = isOwner ? 'none' : ''; });
    if (isOwner) window.scrollTo(0, 0);
  }

  showOwnerPage();
  window.addEventListener('hashchange', showOwnerPage);

  function escOwner(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  // Owner login
  loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    message.textContent = 'Logging in...';

    const email = document.getElementById('ownerEmail').value.trim();
    const password = document.getElementById('ownerPassword').value;

    try {
      const result = await firebase.signIn(
        firebase.auth,
        email,
        password
      );

      if (result.user.uid !== OWNER_UID) {
        await firebase.signOut(firebase.auth);
        message.textContent = 'You are not authorized as shop owner.';
        return;
      }

      message.textContent = 'Login successful!';

    } catch (error) {
      console.error(error);
      message.textContent = 'Login failed. Check your email and password.';
    }
  });

  // Monitor login status
  firebase.onAuthStateChanged(firebase.auth, async user => {

    if (stopBookingListener) {
      stopBookingListener();
      stopBookingListener = null;
    }

    if (!user || user.uid !== OWNER_UID) {
      if (user) {
        await firebase.signOut(firebase.auth);
      }

      login.hidden = false;
      dashboard.hidden = true;
      return;
    }

    login.hidden = true;
    dashboard.hidden = false;

    const alertsButton = document.getElementById('ownerAlerts');
    const turnOn = () => enablePushAlerts().catch(e => toast(e.message));
    alertsButton.onclick = turnOn;
    if ('Notification' in window && Notification.permission === 'granted') turnOn();

    // Track existing bookings to avoid notifying for old bookings
    let firstBookingSnapshot = true;
    const knownBookingIds = new Set();

     if ('Notification' in window &&
    Notification.permission === 'default') {
  Notification.requestPermission(); // do not wait: bookings must load regardless
}


    // Load customer bookings in real time
    const bookingsQuery = firebase.query(
      firebase.collection(firebase.db, 'bookings'),
      firebase.orderBy('createdAt', 'desc')
    );

    stopBookingListener = firebase.onSnapshot(
      bookingsQuery,
      snapshot => {

        // Notify owner about newly received bookings
        if (firstBookingSnapshot) {
          snapshot.docs.forEach(doc => {
            knownBookingIds.add(doc.id);
          });
          firstBookingSnapshot = false;
        } else {
          snapshot.docChanges().forEach(change => {
            if (change.type === 'added' &&
                !knownBookingIds.has(change.doc.id)) {

              knownBookingIds.add(change.doc.id);

              const booking = change.doc.data();

              if ('Notification' in window &&
                  Notification.permission === 'granted') {

                showBookingNotification(change.doc.id,
                  booking.name + ' booked ' + booking.service + ' for ' + booking.date);
              }
            }
          });
        }

        if (snapshot.empty) {
          bookingsArea.innerHTML =
            '<p>No customer bookings received yet.</p>';
          return;
        }

        bookingsArea.innerHTML = snapshot.docs.map(document => {

          const b = document.data();
          const id = document.id;

          return `
            <div class="bk-item" data-card="${escOwner(id)}">
              <h3>${escOwner(b.service)}</h3>

              <p><b>Customer:</b> ${escOwner(b.name)}</p>
              <p><b>Phone:</b> <a href="tel:${escOwner(b.phone)}">${escOwner(b.phone)}</a>
                · <a href="https://wa.me/91${escOwner(cleanPhone(String(b.phone ?? '')))}" target="_blank" rel="noopener">WhatsApp</a></p>
              <p><b>Submitted:</b> ${escOwner(b.createdAt && b.createdAt.toDate ? b.createdAt.toDate().toLocaleString('en-IN') : 'Just now')}</p>
              <p><b>Date:</b> ${escOwner(b.date)}</p>
              <p><b>Time:</b> ${escOwner(b.time)}</p>
              <p><b>Mode:</b> ${escOwner(b.mode)}</p>
              <p><b>Notes:</b> ${escOwner(b.notes)}</p>

              <p><b>Status:</b> ${escOwner(b.status)}</p>

              <button
                type="button"
                data-booking-id="${escOwner(id)}"
                data-status="Accepted">
                Accept
              </button>

              <button
                type="button"
                data-booking-id="${escOwner(id)}"
                data-status="Rejected">
                Reject
              </button>
            </div>
            <hr>
          `;
        }).join('');
        highlightPending();

      },
      error => {
        console.error(error);
        bookingsArea.textContent =
          'Unable to load bookings (' + error.code + '). Check the Firestore rules.';
      }
    );

  });

  // Accept or reject booking
  bookingsArea.addEventListener('click', async function(e) {

    const button = e.target.closest('[data-booking-id]');
    if (!button) return;

    const id = button.dataset.bookingId;
    const status = button.dataset.status;

    button.disabled = true;

    try {
      await firebase.updateDoc(
        firebase.doc(firebase.db, 'bookings', id),
        { status: status }
      );

      console.log('Booking updated:', status);

    } catch (error) {
      console.error(error);
      alert('Unable to update booking. Please try again.');
      button.disabled = false;
    }
  });

  // Logout
  document.getElementById('ownerLogout')
    .addEventListener('click', async function() {

      if (stopBookingListener) {
        stopBookingListener();
        stopBookingListener = null;
      }

      await firebase.signOut(firebase.auth);
      loginForm.reset();
      message.textContent = '';
    });
}

// Initialize owner dashboard
document.addEventListener('DOMContentLoaded', () => {
  initOwnerDashboard().catch(error => {
    console.error('Owner dashboard error:', error);
  });
});
