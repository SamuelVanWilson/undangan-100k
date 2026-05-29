/* ============================================================
   script.js — Undangan Digital 100K
   Tanpa musik. RSVP dikirim ke WhatsApp.
   ============================================================ */

const WEDDING_DATE = new Date('2025-06-14T08:00:00');

// ─── GANTI NOMOR WA PEMILIK ───
// Format: kode negara + nomor tanpa 0 di depan
// Contoh: 628123456789 (untuk 0812-3456-789)
const WA_NUMBER = '6281514610382';

// ─── LOADING & INIT ───
window.addEventListener('load', () => {
  setTimeout(() => {
    // 1. Sembunyikan loading screen
    const ls = document.getElementById('loading-screen');
    if (ls) {
      ls.classList.add('out');
      setTimeout(() => { ls.style.display = 'none'; }, 700);
    }
    
    // 2. Jalankan animasi reveal
    initReveal();
    
    // 3. Munculkan kelopak bunga
    spawnPetals();
  }, 500); // loading cepet aja
});

// ─── PETALS ───
function spawnPetals() {
  const c = document.getElementById('petals');
  if (!c) return;
  const emojis = ['🌸','🌺','🌼','✿','❀'];
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = emojis[i % emojis.length];
    p.style.cssText = `
      left: ${Math.random()*100}%;
      font-size: ${.7+Math.random()*.9}rem;
      animation-duration: ${9+Math.random()*10}s;
      animation-delay: ${Math.random()*14}s;
    `;
    c.appendChild(p);
  }
}

// ─── COUNTDOWN ───
function tick() {
  const diff = WEDDING_DATE - new Date();
  if (diff <= 0) {
    ['cd-days','cd-hours','cd-mins','cd-secs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '00';
    });
    const lbl = document.querySelector('.cdown-label');
    if (lbl) lbl.textContent = '🎉 Hari Bahagia Telah Tiba!';
    return;
  }
  const pad = n => String(n).padStart(2, '0');
  flip('cd-days',  pad(Math.floor(diff / 86400000)));
  flip('cd-hours', pad(Math.floor((diff % 86400000) / 3600000)));
  flip('cd-mins',  pad(Math.floor((diff % 3600000) / 60000)));
  flip('cd-secs',  pad(Math.floor((diff % 60000) / 1000)));
}
setInterval(tick, 1000);
tick();

function flip(id, val) {
  const el = document.getElementById(id);
  if (!el || el.textContent === val) return;
  el.style.transition = 'opacity .15s, transform .15s';
  el.style.opacity = '.3'; el.style.transform = 'scale(.82)';
  setTimeout(() => {
    el.textContent = val;
    el.style.opacity = '1'; el.style.transform = 'scale(1)';
  }, 120);
}

// ─── RSVP → WHATSAPP ───
document.getElementById('rsvp-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const name   = document.getElementById('rsvp-name').value.trim();
  const attend = document.querySelector('input[name="hadir"]:checked').value;
  const guests = document.getElementById('rsvp-guests').value;

  if (!name) { shake(document.getElementById('rsvp-name')); return; }

  // Susun pesan WhatsApp (pure teks, tanpa simbol)
  let pesan = '';
  if (attend === 'hadir') {
    const jml = guests ? ` (${guests} orang)` : '';
    pesan =
      `Assalamualaikum warahmatullahi wabarakatuh.\n\n` +
      `Perkenalkan, saya ${name}. Saya ingin mengkonfirmasi kehadiran saya${jml} pada acara pernikahan Rizky dan Aulia, Sabtu 14 Juni 2025. Insya Allah kami dapat hadir.\n\n` +
      `Barakallahu lakuma wa baraka alaikuma wa jama a bainakuma fi khair. Aamiin.`;
  } else {
    pesan =
      `Assalamualaikum warahmatullahi wabarakatuh.\n\n` +
      `Perkenalkan, saya ${name}. Mohon maaf, saya tidak dapat hadir pada acara pernikahan Rizky dan Aulia, Sabtu 14 Juni 2025.\n\n` +
      `Semoga acara pernikahannya berjalan lancar dan penuh berkah. Aamiin.`;
  }

  // Encode & buka WhatsApp
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`;

  // Tampilkan notif sukses dulu, lalu redirect
  const btn = document.getElementById('btn-rsvp');
  btn.textContent = 'Membuka WhatsApp...';
  btn.disabled = true;

  const ok = document.getElementById('rsvp-ok');
  ok.classList.remove('hidden');
  ok.innerHTML = attend === 'hadir'
    ? `✅ Terima kasih, <strong>${esc(name)}</strong>! WhatsApp sedang dibuka...`
    : `🙏 Terima kasih, <strong>${esc(name)}</strong>! Doa terbaik kami menyertai Anda.`;

  // Buka WA setelah sedikit jeda agar user bisa lihat notif
  setTimeout(() => { window.open(url, '_blank'); }, 800);
});

// ─── SCROLL REVEAL ───
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal, .reveal-up').forEach(el => obs.observe(el));
}

// ─── UTILS ───
function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake .4s ease';
  el.focus();
}

const shakeCSS = document.createElement('style');
shakeCSS.textContent = `
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    25%{transform:translateX(-8px)}
    75%{transform:translateX(8px)}
  }
`;
document.head.appendChild(shakeCSS);

function esc(s) {
  return String(s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
