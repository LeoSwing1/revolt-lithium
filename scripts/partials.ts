/* Shared header, mobile drawer, footer, floating actions and consent — one source for every page. */
export type Ctx = { rel: string; home: boolean; product?: string; cfg: any; models: Record<string, any>; slug: (id: string) => string };

const ic = {
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.8-.5zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  lang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 21c-4.97 0-9-4.03-9-9s4.03-9 9-9 9 4.03 9 9-4.03 9-9 9z"/><path d="M12 3a9 9 0 0 0 0 18" stroke-linecap="round"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
  li: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>'
};

const langBtns = '<button type="button" class="lang-btn" data-lang="en" style="width:100%;text-align:left;background:none;border:0;padding:.5rem .75rem;cursor:pointer;font-weight:600;border-radius:6px"><span class="lang-flag">🌍</span> <span class="lang-name">English (EN)</span></button><button type="button" class="lang-btn" data-lang="hi" style="width:100%;text-align:left;background:none;border:0;padding:.5rem .75rem;cursor:pointer;font-weight:600;border-radius:6px"><span class="lang-flag">🇮🇳</span> <span class="lang-name">हिन्दी (HI)</span></button><button type="button" class="lang-btn" data-lang="bn" style="width:100%;text-align:left;background:none;border:0;padding:.5rem .75rem;cursor:pointer;font-weight:600;border-radius:6px"><span class="lang-flag">🇧🇩</span> <span class="lang-name">বাংলা (BN)</span></button><button type="button" class="lang-btn" data-lang="ta" style="width:100%;text-align:left;background:none;border:0;padding:.5rem .75rem;cursor:pointer;font-weight:600;border-radius:6px"><span class="lang-flag">🇮🇳</span> <span class="lang-name">தமிழ் (TA)</span></button>';

const groups = (c: Ctx) => ([
  ['E-Rickshaw', 'rickshaw', 'e-rickshaw-battery/'], ['E-2 Wheeler', 'twowheeler', 'e-scooter-battery/'], ['Inverter & Solar', 'inverter', 'lithium-inverter-battery/']
] as const).map(([name, key, path]) => ({ name, key, path, ids: Object.keys(c.models).filter(id => c.models[id].vehicle === key) }));
const a = (c: Ctx, hash: string) => (c.home ? '' : c.rel) + hash;   // section anchors resolve to the homepage from sub-pages

export const MARK = '<svg class="bm-o" viewBox="0 0 80 80" aria-hidden="true" focusable="false"><circle cx="40" cy="40" r="31" class="bm-track"/><circle cx="40" cy="40" r="31" class="bm-arc" pathLength="100"/><path d="M45 17 29.5 43H40l-4 20 16.5-27H42z" class="bm-bolt"/></svg>';
export const brandmark = (tag = true) => `<span class="bm"><span class="bm-w" aria-hidden="true">REV${MARK}LT</span><span class="vh">REVOLT</span>${tag ? '<small>LiFePO4 BATTERIES · MADE IN INDIA</small>' : ''}</span>`;

export const BOOT = `<div id="boot" aria-hidden="true"><div class="boot-in">
<svg class="boot-o" viewBox="0 0 120 120"><defs><radialGradient id="bg-glow"><stop offset="0" stop-color="#FFE38A" stop-opacity=".9"/><stop offset="1" stop-color="#FFC629" stop-opacity="0"/></radialGradient></defs>
<circle class="boot-halo" cx="60" cy="60" r="58" fill="url(#bg-glow)"/>
<circle class="boot-track" cx="60" cy="60" r="44"/><circle class="boot-arc" cx="60" cy="60" r="44" pathLength="100"/>
<g class="boot-spin"><circle cx="60" cy="16" r="4.5" class="boot-dot"/></g>
<g class="boot-zap"><path d="M14 40l8 4-5 3 9 5"/><path d="M106 34l-9 5 6 2-10 6"/><path d="M18 88l9-3-3 6 10-2"/><path d="M100 92l-8-5 1 6-9-4"/></g>
<path class="boot-bolt" d="M67.5 25.5 44.25 64.5H60l-6 30 24.75-40.5H63z"/></svg>
<div class="boot-word">REVOLT</div><div class="boot-tag">LiFePO4 BATTERIES · MADE IN INDIA</div></div></div>
<script>(function(){var b=document.getElementById('boot'),d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches){b.parentNode.removeChild(b);return}d.classList.add('booting');setTimeout(function(){d.classList.remove('booting')},1750);setTimeout(function(){b.parentNode&&b.parentNode.removeChild(b)},2400)})();</script>`;
export const PL_SVG = '<svg class="pl-o" viewBox="0 0 120 120" aria-hidden="true"><circle class="pl-track" cx="60" cy="60" r="44"/><circle class="pl-arc" cx="60" cy="60" r="44" pathLength="100"/><path class="pl-bolt" d="M67.5 25.5 44.25 64.5H60l-6 30 24.75-40.5H63z"/></svg>';
export const PL = (home: boolean) => `<div id="pl" class="${home ? '' : 'pl-load'}" aria-hidden="true">${PL_SVG}</div>${home ? '' : `<script>(function(){var p=document.getElementById('pl');try{if(sessionStorage.getItem('rv-nav')){sessionStorage.removeItem('rv-nav');p.className='pl-fast'}}catch(e){}if(matchMedia('(prefers-reduced-motion: reduce)').matches){p.className=''}})();</script>`}`;
export function header(c: Ctx): string {
  const r = c.rel, g = groups(c), M = c.models;
  const mega = g.map(x => `<div><p class="h4">${x.name}</p>${x.ids.map(id => `<a href="${r}batteries/${c.slug(id)}/"><b style="font-weight:600">${M[id].brand} ${M[id].code}</b><span>${M[id].v}V ${M[id].ah}Ah</span></a>`).join('')}<a href="${r}${x.path}" class="link" style="text-decoration:none">All ${x.name.toLowerCase()} batteries</a></div>`).join('');
  return `${c.home ? BOOT : ''}${PL(c.home)}<header class="hdr" id="hdr">
  <div class="container">
    <a class="logo" href="${c.home ? '#top' : r}">${brandmark()}</a>
    <nav aria-label="Main"><ul class="nav">
      <li><button class="nav-a" type="button" aria-expanded="false" aria-controls="dd-brands" data-i18n="brands">Our Brands ${ic.chev}</button>
        <div class="dd" id="dd-brands">
          <a href="${r}livgreen/"><img src="${r}img/brand/livgreen-logo-dark.webp" alt="" width="706" height="465"><span><b>Livgreen</b><small>Advanced lithium battery technology</small></span></a>
          <a href="${r}redtuff/"><img src="${r}img/brand/redtuff-logo-dark.webp" alt="" width="785" height="352"><span><b>Redtuff</b><small>Always on. Always win.</small></span></a>
          <a href="${a(c, '#brands')}"><span class="dd-mark">${MARK}</span><span><b>Revolt RLES</b><small>Our own series with Bluetooth BMS</small></span></a>
        </div></li>
      <li><button class="nav-a" type="button" aria-expanded="false" aria-controls="dd-batteries" data-i18n="batteries">Batteries ${ic.chev}</button>
        <div class="dd mega" id="dd-batteries">${mega}<div class="feature"><div><b>Not sure which battery?</b><p style="margin-top:.5rem;font-size:.9rem">Compare range, backup and 3-year cost before you buy.</p></div><a class="btn btn--lime btn--sm" href="${a(c, '#calculators')}">Open calculators</a></div></div></li>
      <li><a class="nav-a" href="${a(c, '#inverter')}" data-i18n="inverter">Inverter & Solar</a></li>
      <li><a class="nav-a" href="${a(c, '#specs')}" data-i18n="specs">Specifications</a></li>
      <li><a class="nav-a" href="${a(c, '#quality')}" data-i18n="quality">Quality</a></li>
      <li><a class="nav-a" href="${a(c, '#calculators')}" data-i18n="calc">Calculators</a></li>
      <li><a class="nav-a" href="${a(c, '#dealers')}" data-i18n="dealers">Dealers</a></li>
      <li><button class="nav-a" type="button" aria-expanded="false" aria-controls="dd-lang">${ic.lang} <span id="current-lang" data-i18n="lang_label">Language</span> ${ic.chev}</button>
        <div class="dd" id="dd-lang" style="min-width:140px;">${langBtns}</div></li>
    </ul></nav>
    <div class="hdr-cta">
      <a class="hdr-phone" href="tel:+919756073477" data-track="call"><span data-i18n="call">Call us</span><b>97560 73477</b></a>
      <a class="btn btn--lime" href="${a(c, '#quote')}" data-track="cta_quote" data-i18n="quote">Get a Quotation</a>
      <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><span></span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
  <div class="drawer-top">${brandmark()}<button class="drawer-x" type="button" aria-label="Close menu">×</button></div>
  <nav aria-label="Mobile">
    <details><summary data-i18n="batteries">Batteries</summary><div class="sub">${g.map(x => `<a href="${r}${x.path}">${x.name}<span>${x.ids.length} models</span></a>`).join('')}<a href="${a(c, '#batteries')}">Product showcase<span>3D view</span></a></div></details>
    <details><summary data-i18n="brands">Our Brands</summary><div class="sub"><a href="${r}livgreen/">Livgreen<span>Advanced technology</span></a><a href="${r}redtuff/">Redtuff<span>Always on</span></a><a href="${a(c, '#brands')}">Revolt RLES<span>Bluetooth BMS</span></a></div></details>
    <a class="d-link" href="${a(c, '#inverter')}" data-i18n="inverter">Inverter & Solar</a>
    <a class="d-link" href="${a(c, '#specs')}" data-i18n="specs">Specifications</a>
    <a class="d-link" href="${a(c, '#quality')}" data-i18n="quality">Quality</a>
    <a class="d-link" href="${a(c, '#calculators')}" data-i18n="calc">Calculators</a>
    <a class="d-link" href="${a(c, '#dealers')}" data-i18n="dealers">Dealers</a>
    <a class="d-link" href="${r}guides/">Buying guides</a>
    <a class="d-link" href="${a(c, '#quote')}" data-i18n="quote">Get a Quotation</a>
  </nav>
  <div class="drawer-foot">
    <a class="btn btn--lime btn--block" href="${a(c, '#quote')}" data-track="cta_quote" data-i18n="quote">Get a Quotation</a>
    <div class="phones"><a href="tel:+919756073477" data-track="call"><small data-i18n="call">Sales</small>97560 73477</a><a href="tel:+919990138500" data-track="call"><small>Dealers</small>99901 38500</a></div>
  </div>
</div>`;
}

export function footer(c: Ctx): string {
  const r = c.rel, s = c.cfg.social || {};
  const soc = [['facebook', 'Facebook', ic.fb], ['instagram', 'Instagram', ic.ig], ['youtube', 'YouTube', ic.yt], ['linkedin', 'LinkedIn', ic.li]].filter(([k]) => s[k]);
  return `<footer class="ftr">
  <div class="container">
    <div class="ftr-top">
      <div class="ftr-brand"><a href="${c.home ? '#top' : r}" class="ftr-logo">${brandmark()}</a>
        <p>Revolt Lithium Energy Solutions designs and builds LiFePO4 batteries in Muzaffarnagar, Uttar Pradesh, for e-rickshaws, electric two-wheelers, inverters and solar storage.</p>
        <div class="ftr-brands"><a href="${r}livgreen/" aria-label="Livgreen"><img src="${r}img/brand/livgreen-logo-light.webp" alt="Livgreen" width="706" height="465" loading="lazy"></a><a href="${r}redtuff/" aria-label="Redtuff"><img src="${r}img/brand/redtuff-logo-light.webp" alt="Redtuff" width="785" height="352" loading="lazy"></a></div>
        ${soc.length ? `<div class="social">${soc.map(([k, n, i]) => `<a href="${s[k]}" target="_blank" rel="noopener" aria-label="${n}">${i}</a>`).join('')}</div>` : ''}
      </div>
      <div><p class="h4">Batteries</p><ul><li><a href="${r}e-rickshaw-battery/">E-rickshaw</a></li><li><a href="${r}e-scooter-battery/">E-2 wheeler</a></li><li><a href="${r}lithium-inverter-battery/">Inverter &amp; solar</a></li><li><a href="${a(c, '#specs')}">Compare all models</a></li></ul></div>
      <div><p class="h4">Brands</p><ul><li><a href="${r}livgreen/">Livgreen</a></li><li><a href="${r}redtuff/">Redtuff</a></li><li><a href="${a(c, '#brands')}">Revolt RLES</a></li></ul>
        <p class="h4" style="margin-top:22px">Company</p><ul><li><a href="${a(c, '#quality')}">Quality &amp; manufacturing</a></li><li><a href="${a(c, '#dealers')}">Dealer network</a></li><li><a href="${r}guides/">Buying guides</a></li><li><a href="${a(c, '#calculators')}">Calculators</a></li></ul></div>
      <div><p class="h4">Contact</p><ul><li><a href="tel:+919756073477" data-track="call">+91 97560 73477</a></li><li><a href="tel:+919990138500" data-track="call">+91 99901 38500</a></li><li><a href="mailto:${c.cfg.business.email}" data-track="email">${c.cfg.business.email}</a></li><li><a data-review hidden href="#" target="_blank" rel="noopener">Review us on Google</a></li></ul></div>
      <div><p class="h4">Location</p><p>Showroom: Railway Under Pass, Sandhawali Road, Muzaffarnagar, UP 251003</p><p style="margin-top:.6rem">Registered office: 581, Brahmapuri, Civil Line Uttari, Muzaffarnagar, UP 251001</p><p style="margin-top:.6rem"><a href="https://www.google.com/maps/search/?api=1&amp;query=Railway+Under+Pass+Sandhawali+Road+Muzaffarnagar+251003" target="_blank" rel="noopener" data-track="directions">Get directions</a></p></div>
    </div>
    <div class="ftr-bot"><span>© <span id="yr">${new Date().getFullYear()}</span> Revolt Lithium Energy Solutions. Livgreen and Redtuff are brands of Revolt Lithium Energy Solutions.</span>
      <nav aria-label="Legal"><a href="${r}privacy.html">Privacy policy</a><a href="${r}terms.html">Terms &amp; conditions</a><a href="https://vsmgrowth.com" rel="noopener">Website by VSM Marketing</a></nav></div>
  </div>
</footer>`;
}

export function floating(c: Ctx): string {
  const q = (c.home ? '' : c.rel) + (c.product ? `?model=${c.product}` : '') + '#quote';
  return `<a class="fab" id="fab" href="https://wa.me/${c.cfg.business.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp">${ic.wa}<span>WhatsApp us</span></a>
<nav class="dock" aria-label="Quick actions"><a href="tel:+919756073477" data-track="call">${ic.phone}Call</a><a class="wa" href="https://wa.me/${c.cfg.business.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp">${ic.wa}WhatsApp</a><a class="q" href="${q}" data-track="cta_quote">Get quotation</a></nav>
<div class="consent" id="consent" role="region" aria-label="Cookie choice"><p>We use cookies only to measure which ads and pages bring enquiries. Nothing is tracked until you accept. <a href="${c.rel}privacy.html">Privacy policy</a></p><div><button class="btn btn--lime btn--sm" type="button" data-consent="yes">Accept</button><button class="btn btn--ghost-l btn--sm" type="button" data-consent="no">Essential only</button></div></div>`;
}

/* <head> meta that comes from config: verification tokens. */
export function verifyMeta(cfg: any): string {
  const v = cfg.verification || {};
  return [['google-site-verification', v.google], ['msvalidate.01', v.bing], ['facebook-domain-verification', v.facebook], ['p:domain_verify', v.pinterest]]
    .filter(([, x]) => x).map(([n, x]) => `<meta name="${n}" content="${x}">`).join('\n');
}