const PRODUCTS = [
  {
    id: 'boost-14-1m',
    name: '14x Server Boosts (1 Month)',
    category: 'boosts',
    catLabel: 'Server Boosts',
    desc: 'Instant Level 3 server perks: 100MB upload, vanity URL, 384kbps audio & custom banner.',
    price: 9.99,
    img: 'assets/thumbnails/boostsgroup-ezgif.com-video-to-webp-converter.webp',
    badge: 'Best Selling',
    flame: true
  },
  {
    id: 'boost-14-3m',
    name: '14x Server Boosts (3 Months)',
    category: 'boosts',
    catLabel: 'Server Boosts',
    desc: 'Full Level 3 server status locked in for 90 days with automated instant delivery.',
    price: 24.99,
    img: 'assets/thumbnails/boostsgroup-ezgif.com-video-to-webp-converter.webp',
    badge: 'Popular',
    flame: true
  },
  {
    id: 'nitro-full-1m',
    name: 'Discord Nitro Full (1 Month)',
    category: 'nitro',
    catLabel: 'Discord Nitro',
    desc: 'Custom emojis anywhere, HD streaming, 2 free server boosts, and animated avatars.',
    price: 4.49,
    img: 'assets/thumbnails/_MConverter.eu_Nitrogroups%20(2).webp',
    badge: 'Best Selling',
    flame: false
  },
  {
    id: 'nitro-full-1y',
    name: 'Discord Nitro Full (1 Year)',
    category: 'nitro',
    catLabel: 'Discord Nitro',
    desc: 'Full year of Nitro perks at a fraction of retail price. Instant gift/claim delivery.',
    price: 39.99,
    img: 'assets/thumbnails/_MConverter.eu_Nitrogroups%20(2).webp',
    badge: 'Save 60%',
    flame: false
  },
  {
    id: 'decorations-bundle',
    name: 'Avatar Decorations & Nameplates',
    category: 'decorations',
    catLabel: 'Decorations',
    desc: 'Stand out with animated Discord avatar frames, profile effects, and custom nameplates.',
    price: 3.49,
    img: 'assets/thumbnails/BG1_1-ezgif.com-video-to-webp-converter%20(1).webp',
    badge: 'New',
    flame: false
  },
  {
    id: 'members-1k',
    name: '1,000 Discord Server Members',
    category: 'members',
    catLabel: 'Members',
    desc: 'Realistic online & offline server members to grow social proof and community presence.',
    price: 6.99,
    img: 'assets/thumbnails/_MConverter.eu_members%20group.webp',
    badge: 'Best Selling',
    flame: true
  },
  {
    id: 'aged-accounts',
    name: 'Aged Discord Accounts (2015–2024)',
    category: 'accounts',
    catLabel: 'Accounts',
    desc: 'Clean, email-verified aged accounts from 2015, 2016, 2019, and 2024 with full access.',
    price: 5.99,
    img: 'assets/thumbnails/_MConverter.eu_discordaccounts.webp',
    badge: '',
    flame: false
  },
  {
    id: 'boost-panel',
    name: 'Automated Boost Panel',
    category: 'panel',
    catLabel: 'Panel & Reseller',
    desc: 'Self-serve boosting dashboard with API access, wholesale rates, and instant dispatch.',
    price: 25.00,
    img: 'assets/thumbnails/boost%20panel.webp',
    badge: 'Reseller',
    flame: false
  },
  {
    id: 'reactions-500',
    name: 'Discord Message Reactions (500x)',
    category: 'reactions',
    catLabel: 'Reactions',
    desc: 'Boost engagement on announcements, giveaways, and polls with 250–1000 instant reactions.',
    price: 2.99,
    img: 'assets/thumbnails/_MConverter.eu_message%20reactions.webp',
    badge: '',
    flame: false
  }
];

const BOOST_PRICING = {
  '1m': { 2: 2.49, 4: 4.49, 7: 6.99, 14: 9.99, 28: 18.99 },
  '3m': { 2: 5.99, 4: 10.99, 7: 16.99, 14: 24.99, 28: 46.99 }
};

let state = {
  filter: 'all',
  calcDuration: '1m',
  calcCount: 14,
  cart: JSON.parse(localStorage.getItem('orbitboost_cart') || '[]')
};

function saveCart() {
  localStorage.setItem('orbitboost_cart', JSON.stringify(state.cart));
  renderCart();
}

function addToCart(item) {
  const existing = state.cart.find(c => c.id === item.id);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...item, qty: 1 });
  saveCart();
  openCart();
}

function updateQty(id, delta) {
  const idx = state.cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const list = state.filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === state.filter);
  grid.innerHTML = list.map(p => `
    <article class="ob-pcard">
      ${p.badge ? `<span class="ob-pcard-badge">${p.badge}</span>` : ''}
      ${p.flame ? `<img class="ob-pcard-flame" src="assets/flame.gif" alt="" aria-hidden="true">` : ''}
      <div class="ob-pcard-media">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="ob-pcard-body">
        <span class="ob-pcard-cat">${p.catLabel}</span>
        <h3 class="ob-pcard-title">${p.name}</h3>
        <p class="ob-pcard-desc">${p.desc}</p>
        <div class="ob-pcard-foot">
          <span class="ob-pcard-price">$${p.price.toFixed(2)}</span>
          <button class="ob-pcard-add" onclick="addProductById('${p.id}')">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join('');
}

window.addProductById = (id) => {
  const p = PRODUCTS.find(x => x.id === id);
  if (p) addToCart({ id: p.id, name: p.name, price: p.price });
};

window.addPlanToCart = (name, price) => {
  addToCart({ id: 'plan-' + name.toLowerCase().replace(/\s+/g, '-'), name, price });
};

function renderCalculator() {
  const price = BOOST_PRICING[state.calcDuration][state.calcCount];
  const level = state.calcCount >= 14 ? 'Level 3 Unlocked' : state.calcCount >= 7 ? 'Level 2 Unlocked' : 'Level 1 Unlocked';
  const durLabel = state.calcDuration === '1m' ? '1 Month' : '3 Months';

  const levelEl = document.getElementById('calcLevelPill');
  const priceEl = document.getElementById('calcPrice');
  const subEl = document.getElementById('calcSub');
  const perksEl = document.getElementById('calcPerks');

  if (levelEl) levelEl.textContent = level;
  if (priceEl) priceEl.textContent = `$${price.toFixed(2)}`;
  if (subEl) subEl.textContent = `${state.calcCount}x Server Boosts • ${durLabel} • Instant Delivery`;

  if (perksEl) {
    const perks = [
      { label: '100+ Emoji & 128kbps Audio', req: 2 },
      { label: 'Animated Server Icon & Invite BG', req: 2 },
      { label: '50MB Upload & 1080p 60fps Stream', req: 7 },
      { label: 'Server Banner & Custom Role Icons', req: 7 },
      { label: 'Vanity Invite URL (discord.gg/you)', req: 14 },
      { label: '100MB Upload & 384kbps Audio', req: 14 }
    ];
    perksEl.innerHTML = perks.map(pk =>
      `<li class="${state.calcCount >= pk.req ? 'unlocked' : ''}">${pk.label}</li>`
    ).join('');
  }
}

function renderCart() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const totalQty = state.cart.reduce((s, c) => s + c.qty, 0);
  const totalSum = state.cart.reduce((s, c) => s + c.price * c.qty, 0);

  if (countEl) countEl.textContent = totalQty;
  if (totalEl) totalEl.textContent = `$${totalSum.toFixed(2)}`;
  if (!itemsEl) return;

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:2rem;">Your cart is empty. Pick a boost or Nitro pack to get started.</p>`;
    return;
  }

  itemsEl.innerHTML = state.cart.map(c => `
    <div class="ob-cart-item">
      <div>
        <div style="font-weight:600;font-size:0.92rem;">${c.name}</div>
        <div style="color:var(--text-muted);font-size:0.82rem;">$${(c.price * c.qty).toFixed(2)}</div>
      </div>
      <div style="display:flex;align-items:center;gap:0.45rem;">
        <button class="ob-filter-btn" style="padding:0.25rem 0.6rem;" onclick="updateQty('${c.id}', -1)">-</button>
        <span style="min-width:18px;text-align:center;font-weight:600;">${c.qty}</span>
        <button class="ob-filter-btn" style="padding:0.25rem 0.6rem;" onclick="updateQty('${c.id}', 1)">+</button>
      </div>
    </div>
  `).join('');
}

window.updateQty = updateQty;

function openCart() {
  document.getElementById('cartBackdrop')?.classList.add('open');
}
function closeCart() {
  document.getElementById('cartBackdrop')?.classList.remove('open');
}

function initDiscordFeed() {
  const feed = document.getElementById('discordFeed');
  if (!feed) return;
  const msgs = [
    { user: 'OrbitBot', tag: 'APP', text: 'Order #OB-4912 delivered — 14x Server Boosts applied in 42s.' },
    { user: 'kairo.dev', tag: '', text: 'bro wtf that was instant, vanity url already active' },
    { user: 'OrbitBot', tag: 'APP', text: 'Order #OB-4913 delivered — Nitro Full (1 Year) claimed.' },
    { user: 'mira', tag: '', text: '3rd time using OrbitBoost for my community, never drops' }
  ];
  let idx = 0;
  function pushMsg() {
    if (feed.children.length >= 4) feed.removeChild(feed.firstElementChild);
    const m = msgs[idx % msgs.length];
    const div = document.createElement('div');
    div.className = 'ob-dmsg';
    div.innerHTML = `
      <div class="ob-dmsg-avatar">${m.user[0].toUpperCase()}</div>
      <div>
        <span class="ob-dmsg-name">${m.user}</span>${m.tag ? `<span class="ob-dmsg-tag">${m.tag}</span>` : ''}
        <p class="ob-dmsg-text">${m.text}</p>
      </div>`;
    feed.appendChild(div);
    idx++;
  }
  msgs.slice(0, 3).forEach(pushMsg);
  setInterval(pushMsg, 3600);
}

function initWhyUsWidgets() {
  const secBar = document.getElementById('whySecureBar');
  const secProg = document.getElementById('whySecureProgress');
  const secDot = document.getElementById('whySecureDot');
  const secTxt = document.getElementById('whySecureText');
  if (secBar && secProg && secDot && secTxt) {
    let phase = 0;
    const states = [
      { w: '35%', done: false, spin: true, text: 'Encrypting card...' },
      { w: '75%', done: false, spin: true, text: 'Verifying Stripe...' },
      { w: '100%', done: true, spin: false, text: 'Payment secured ✓' }
    ];
    setInterval(() => {
      phase = (phase + 1) % states.length;
      const s = states[phase];
      secBar.style.width = s.w;
      secProg.classList.toggle('JC-CUW-secureProgress--done', s.done);
      secDot.classList.toggle('JC-CUW-secureDot--spin', s.spin);
      secDot.classList.toggle('JC-CUW-secureDot--ok', s.done);
      secTxt.textContent = s.text;
    }, 2000);
  }

  const stepWrap = document.getElementById('whyInstantSteps');
  if (stepWrap) {
    const items = Array.from(stepWrap.children);
    let step = 1;
    setInterval(() => {
      step = (step + 1) % items.length;
      items.forEach((el, i) => {
        el.classList.toggle('JC-CUW-instantStepItem--done', i <= step);
        el.classList.toggle('JC-CUW-instantStepItem--current', i === step);
      });
    }, 1500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Smooth cursor-following glow + card spotlight
  const glow = document.getElementById('mouseGlow');
  if (glow) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;

    window.addEventListener('mousemove', e => {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.classList.add('active');

      const card = e.target.closest('.ob-pcard, .JC-ChooseUs-card, .JC-HIW-card, .ob-plan');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
    });

    document.addEventListener('mouseleave', () => glow.classList.remove('active'));

    (function tick() {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      glow.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    })();
  }

  // Category filter buttons
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.filter = btn.dataset.filter;
      renderProducts();
    });
  });

  // Boost calculator controls
  document.querySelectorAll('[data-dur]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-dur]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.calcDuration = btn.dataset.dur;
      renderCalculator();
    });
  });
  document.querySelectorAll('[data-boosts]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-boosts]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.calcCount = parseInt(btn.dataset.boosts, 10);
      renderCalculator();
    });
  });

  document.getElementById('calcAddBtn')?.addEventListener('click', () => {
    const price = BOOST_PRICING[state.calcDuration][state.calcCount];
    const durLabel = state.calcDuration === '1m' ? '1 Month' : '3 Months';
    addToCart({
      id: `custom-boost-${state.calcCount}-${state.calcDuration}`,
      name: `${state.calcCount}x Server Boosts (${durLabel})`,
      price
    });
  });

  // Cart drawer controls
  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
  document.getElementById('cartBackdrop')?.addEventListener('click', e => {
    if (e.target.id === 'cartBackdrop') closeCart();
  });

  document.getElementById('checkoutForm')?.addEventListener('submit', e => {
    e.preventDefault();
    if (state.cart.length === 0) return;
    const status = document.getElementById('checkoutStatus');
    const invite = document.getElementById('checkoutInvite').value.trim();
    const email = document.getElementById('checkoutEmail').value.trim();
    if (status) {
      status.style.display = 'block';
      status.textContent = `Order queued for ${invite || 'your server'}! Receipt sent to ${email}.`;
    }
    state.cart = [];
    saveCart();
  });

  // FAQ accordion (single open at a time)
  document.querySelectorAll('.ob-faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.ob-faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
      });
      if (!wasOpen) item.classList.add('open');
    });
  });

  renderProducts();
  renderCalculator();
  renderCart();
  initDiscordFeed();
  initWhyUsWidgets();
  initHowItWorksWidgets();
});

function initHowItWorksWidgets() {
  const bar = document.getElementById('hiwPayBar');
  const dot = document.getElementById('hiwPayDot');
  const txt = document.getElementById('hiwPayText');
  const btn = document.getElementById('hiwPayBtn');
  if (!bar || !dot || !txt || !btn) return;
  let phase = 0;
  const states = [
    { w: '45%', spin: true, ok: false, text: 'Processing card...', btn: 'Pay $9.99' },
    { w: '100%', spin: false, ok: true, text: 'Payment confirmed!', btn: 'Paid ✓' }
  ];
  setInterval(() => {
    phase = (phase + 1) % states.length;
    const s = states[phase];
    bar.style.width = s.w;
    dot.classList.toggle('JC-HIW-payDot--spin', s.spin);
    dot.classList.toggle('JC-HIW-payDot--ok', s.ok);
    btn.classList.toggle('JC-HIW-payBtn--done', s.ok);
    txt.textContent = s.text;
    btn.textContent = s.btn;
  }, 2400);
}
