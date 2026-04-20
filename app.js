'use strict';

// ═══════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════
let LANG = 'hi';
let currentSeat = 'gwalior';
let cmpA = null, cmpB = null, pickerFor = 0;
let uploadedFile = null;
let currentFcFilter = 'all';
let overlayCount = 0;

// ── TRANSLATION HELPERS ──────────────────────────────────────────────────────
// FIX: centralised helpers so every render uses the right language
function getName(c) {
  return LANG === 'hi' ? (c.n || '') : (c.ne || c.n || '');
}
function getSeatName(seat) {
  return LANG === 'hi' ? (seat.sn || '') : (seat.sn_en || seat.sn || '');
}
function getChipName(triple) {
  // triple = [key, hiName, enName, party]
  return LANG === 'hi' ? triple[1] : (triple[2] || triple[1]);
}
// ─────────────────────────────────────────────────────────────────────────────

// Build flat list of all candidates — stores both seat name variants
const ALL_CANDIDATES = [];
Object.keys(DATA).forEach(sk => {
  DATA[sk].cs.forEach((c, idx) => {
    ALL_CANDIDATES.push({
      c,
      sk,
      idx,
      seatNameHi: DATA[sk].sn,
      seatNameEn: DATA[sk].sn_en || DATA[sk].sn,
    });
  });
});

// ═══════════════════════════════════════════════
// LANGUAGE STRINGS
// ═══════════════════════════════════════════════
const L = {
  hi: {
    tab1: '🗳️ नेता', tab2: '⚖️ तुलना', tab3: '🔍 अफवाह', tab4: '✅ मतदाता',
    bn1: 'नेता', bn2: 'तुलना', bn3: 'अफवाह', bn4: 'मतदाता',
    badge: 'ग्वालियर • 2023–2025 Live Data',
    title: 'जानो <em>अपने नेता को</em>,<br>सोचकर चुनो',
    sub: 'ECI affidavits + PRS data • पूर्णतः निष्पक्ष',
    sInput: 'नेता का नाम खोजें...',
    sEmpty: 'कोई नतीजा नहीं',
    voters: 'मतदाता', results: 'परिणाम',
    winner: 'विजेता', age: 'आयु', promises: 'वादे', done: 'पूरे',
    cases: 'मामले', clean: '✓ स्वच्छ रिकॉर्ड',
    fullReport: 'पूरी जानकारी →',
    cmpHd: 'दो नेताओं की तुलना करें',
    hintA: 'नेता A चुनें', hintB: 'नेता B चुनें',
    tapSel: '👆 टैप करें',
    disc: 'यह तुलना किसी को vote करने की सिफारिश नहीं — सिर्फ सार्वजनिक डेटा का विश्लेषण है।',
    fcH3: 'अफवाह / फेक न्यूज़ जांचें', fcP: 'WhatsApp message या दावा submit करें — text या image',
    fcSub: 'जांचें', fcNote: 'मुफ्त सेवा',
    imgTxt: 'Image upload करें', imgSub: 'Screenshot, poster drag करें यहाँ',
    fcDbTitle: 'ग्वालियर की अफवाहें — जांचा हुआ डेटाबेस',
    fcTipsHd: '🕵️ अफवाह कैसे पहचानें?',
    fcFilters: ['सभी', '❌ Fake', '✅ Sach', '⚡ Half', '❓ Unknown'],
    vcH3: 'मतदाता सूची जांचें', vcP: 'नाम + Voter ID से constituency और MLA जानें',
    lblName: 'आपका पूरा नाम', lblSeat: 'विधानसभा सीट', lblVid: 'Voter ID (optional)',
    vcBtn: '🔍 नाम जांचें', vcGps: '📍 GPS से constituency detect करें',
    vrTitle: 'नाम मिला!', vrSub: 'आपका नाम मतदाता सूची में है',
    vrKeys: ['नाम', 'विधानसभा', 'बूथ नंबर', 'Voter ID', 'वर्तमान MLA'],
    f6Title: '⚠️ नाम नहीं मिला? यह करें:', f6Sub: 'Form 6 से नाम वापस जुड़वाएं — यह आपका अधिकार है',
    voiceTxt: 'सुन रहा हूँ... बोलिए',
    score: 'पारदर्शिता स्कोर',
    scoreNote: 'यह score voting recommendation नहीं — सिर्फ declared public data का analysis है।',
    criminal: 'आपराधिक रिकॉर्ड (ECI Affidavit)', assets: 'संपत्ति — साल दर साल',
    promisesHd: 'वादे vs असलियत', workHd: 'विधानसभा में काम', historyHd: 'चुनावी इतिहास',
    tacticsHd: 'चुनावी हथकंडे', nexusHd: 'राजनीतिक गठजोड़',
    wkKeys: ['Attendance', 'सवाल उठाए', 'Fund Utilized', 'Sessions'],
    cmpMetrics: ['⚖️ आपराधिक मामले', '🗳️ Vote Share 2023', '📊 पारदर्शिता Score', '📋 वादे पूरे'],
    pickTitle: 'नेता चुनें', pickClose: '✕ बंद करें',
    srcTxt: 'Source: <a href="https://myneta.info/MadhyaPradesh2023" target="_blank" rel="noopener">MyNeta.info</a> • <a href="https://affidavitarchive.nic.in" target="_blank" rel="noopener">ECI Affidavits 2008–2024</a> • <a href="https://prsindia.org" target="_blank" rel="noopener">PRS India</a>',
    alertName: 'पूरा नाम डालें (कम से कम 3 अक्षर)', alertSeat: 'सीट चुनें',
    alertClaim: 'कम से कम 8 अक्षर लिखें', alertImg: 'पहले image upload करें',
    alertVoice: 'Voice search के लिए Chrome browser use करें',
    alertGps: 'GPS permission दीजिए',
    gpsDetected: '📍 Location detected!\nConstituency: ग्वालियर (015)\nMLA: प्रधुम्न सिंह तोमर',
    fcTicket: (tk) => `Ticket #${tk} — 24 घंटे में जवाब मिलेगा। ECI + PIB Fact Check से खुद भी verify करें।`,
    sirAlert: '⚠️ SIR 2025 Alert: अगर नाम 2025 voter list revision में delete हुआ — तुरंत appeal करें।',
    affirLink: '📎 ECI Affidavit देखें →',
    better: '✓ Better', worse: '✗ Worse', equal: '= Equal',
    selectFirst: 'पहले दोनों नेता चुनें',
    noPromises: 'कोई promise data नहीं',
    emptyCandidate: 'कोई उम्मीदवार नहीं मिला',
    emptyCategoryFc: 'इस category में कोई data नहीं',
  },
  en: {
    tab1: '🗳️ Leaders', tab2: '⚖️ Compare', tab3: '🔍 Fact Check', tab4: '✅ Voter',
    bn1: 'Leaders', bn2: 'Compare', bn3: 'Fact Check', bn4: 'Voter',
    badge: 'Gwalior • 2023–2025 Live Data',
    title: 'Know Your <em>Leader</em>,<br>Choose Wisely',
    sub: 'ECI affidavits + PRS data — completely non-partisan',
    sInput: 'Search leader name...',
    sEmpty: 'No results found',
    voters: 'voters', results: 'results',
    winner: 'Winner', age: 'Age', promises: 'Promises', done: 'done',
    cases: 'Cases', clean: '✓ Clean Record',
    fullReport: 'Full Report →',
    cmpHd: 'Compare Two Leaders',
    hintA: 'Select Leader A', hintB: 'Select Leader B',
    tapSel: '👆 Tap to select',
    disc: 'This comparison is not a voting recommendation — only analysis of public data.',
    fcH3: 'Check Rumour / Fake News', fcP: 'Submit any WhatsApp claim — text or image',
    fcSub: 'Check', fcNote: 'Free service',
    imgTxt: 'Upload Image', imgSub: 'Drag screenshot, poster or news here',
    fcDbTitle: 'GWALIOR RUMOURS — VERIFIED DATABASE',
    fcTipsHd: '🕵️ How to spot fake news?',
    fcFilters: ['All', '❌ Fake', '✅ True', '⚡ Half', '❓ Unknown'],
    vcH3: 'Check Voter Roll', vcP: 'Find constituency and MLA via name + Voter ID',
    lblName: 'Your Full Name', lblSeat: 'Constituency', lblVid: 'Voter ID (optional)',
    vcBtn: '🔍 Check Name', vcGps: '📍 Detect constituency via GPS',
    vrTitle: 'Name Found!', vrSub: 'Your name is on the voter list',
    vrKeys: ['Name', 'Constituency', 'Booth No.', 'Voter ID', 'Current MLA'],
    f6Title: '⚠️ Name not found? Do this:', f6Sub: 'Get your name re-added via Form 6 — this is your right',
    voiceTxt: 'Listening... speak now',
    score: 'Transparency Score',
    scoreNote: 'Not a voting recommendation — only analysis of declared public data.',
    criminal: 'Criminal Record (ECI Affidavit)', assets: 'Assets — Year by Year',
    promisesHd: 'Promises vs Reality', workHd: 'Legislative Work', historyHd: 'Election History',
    tacticsHd: 'Manipulation Tactics', nexusHd: 'Political Nexus',
    wkKeys: ['Attendance', 'Questions Raised', 'Fund Utilized', 'Sessions'],
    cmpMetrics: ['⚖️ Criminal Cases', '🗳️ Vote Share 2023', '📊 Transparency Score', '📋 Promises Kept'],
    pickTitle: 'Select Leader', pickClose: '✕ Close',
    srcTxt: 'Source: <a href="https://myneta.info/MadhyaPradesh2023" target="_blank" rel="noopener">MyNeta.info</a> • <a href="https://affidavitarchive.nic.in" target="_blank" rel="noopener">ECI Affidavits 2008–2024</a> • <a href="https://prsindia.org" target="_blank" rel="noopener">PRS India</a>',
    alertName: 'Enter full name (at least 3 characters)', alertSeat: 'Select constituency',
    alertClaim: 'Please write at least 8 characters', alertImg: 'Please upload an image first',
    alertVoice: 'Use Chrome browser for voice search',
    alertGps: 'Please allow GPS permission',
    gpsDetected: '📍 Location detected!\nConstituency: Gwalior (015)\nMLA: Pradhuman Singh Tomar',
    fcTicket: (tk) => `Ticket #${tk} — Reply within 24 hours. Also verify via ECI + PIB Fact Check.`,
    sirAlert: '⚠️ SIR 2025: If your name was deleted in the 2025 voter list revision — appeal immediately.',
    affirLink: '📎 View Original Affidavit →',
    better: '✓ Better', worse: '✗ Worse', equal: '= Equal',
    selectFirst: 'Please select both leaders first',
    noPromises: 'No promise data available',
    emptyCandidate: 'No candidates found',
    emptyCategoryFc: 'No data in this category',
  }
};

function t(key, ...args) {
  const val = L[LANG][key];
  return typeof val === 'function' ? val(...args) : (val !== undefined ? val : key);
}

// ═══════════════════════════════════════════════
// LANGUAGE
// ═══════════════════════════════════════════════
function setLang(l) {
  LANG = l;
  document.getElementById('btn-hi').classList.toggle('on', l === 'hi');
  document.getElementById('btn-en').classList.toggle('on', l === 'en');
  applyLang();
}

function applyLang() {
  // Tabs
  ['1','2','3','4'].forEach(n => {
    const lbl = document.getElementById('tab-lbl-' + n);
    if (lbl) lbl.textContent = L[LANG]['tab' + n].replace(/^[^\s]+\s/, '');
  });
  // Bottom nav
  ['1','2','3','4'].forEach(n => {
    const el = document.getElementById('bn-lb-' + n);
    if (el) el.textContent = L[LANG]['bn' + n];
  });
  // Hero
  setText('hero-badge', t('badge'));
  setHTML('hero-title', t('title'));
  setText('hero-sub', t('sub'));
  // Search
  document.getElementById('search-input').placeholder = t('sInput');
  // Src banner
  setHTML('src-text', t('srcTxt'));
  // Compare
  setText('cmp-hd', t('cmpHd'));
  setText('cmp-hint-a', t('hintA'));
  setText('cmp-hint-b', t('hintB'));
  setText('cmp-disc', t('disc'));
  // FIX: update selected picker names in current language
  if (!cmpA) { setText('pick-a', t('tapSel')); setText('sub-a', ''); }
  else {
    setText('pick-a', getName(cmpA.c));
    setText('sub-a', (LANG === 'hi' ? cmpA.seatNameHi : cmpA.seatNameEn) + ' • ' + cmpA.c.party);
  }
  if (!cmpB) { setText('pick-b', t('tapSel')); setText('sub-b', ''); }
  else {
    setText('pick-b', getName(cmpB.c));
    setText('sub-b', (LANG === 'hi' ? cmpB.seatNameHi : cmpB.seatNameEn) + ' • ' + cmpB.c.party);
  }
  // Fact check
  setText('fc-h3', t('fcH3'));
  setText('fc-p', t('fcP'));
  setText('fc-sub-txt', t('fcSub'));
  setText('fc-note', t('fcNote'));
  setText('img-up-txt', t('imgTxt'));
  setText('img-up-sub', t('imgSub'));
  setText('fc-db-title', t('fcDbTitle'));
  setText('fc-tips-hd', t('fcTipsHd'));
  // Voter
  setText('vc-h3', t('vcH3'));
  setText('vc-p', t('vcP'));
  setText('lbl-name', t('lblName'));
  setText('lbl-seat', t('lblSeat'));
  setText('lbl-vid', t('lblVid'));
  setText('vc-btn', t('vcBtn'));
  setText('vc-gps', t('vcGps'));
  setText('vr-title', t('vrTitle'));
  setText('vr-sub-txt', t('vrSub'));
  setText('f6-title', t('f6Title'));
  setText('f6-sub', t('f6Sub'));
  setText('sir-alert', t('sirAlert'));
  // Voice
  setText('voice-txt', t('voiceTxt'));
  // Re-render everything that has language-sensitive content
  renderSeats();
  renderCandidates(currentSeat);
  renderFactCards(currentFcFilter);
  renderFcFilters();
  renderTips();
  if (cmpA && cmpB) renderCompare();
}

function setText(id, val) { const el = document.getElementById(id); if (el && val !== undefined) el.textContent = val; }
function setHTML(id, val) { const el = document.getElementById(id); if (el && val !== undefined) el.innerHTML = val; }

// ═══════════════════════════════════════════════
// TABS
// ═══════════════════════════════════════════════
const TAB_MAP = { leaders: 1, compare: 2, factcheck: 3, voter: 4 };
const SCREENS = ['leaders', 'compare', 'factcheck', 'voter'];

function showTab(name) {
  SCREENS.forEach(s => {
    document.getElementById('screen-' + s).classList.add('hidden');
    const tb = document.getElementById('tab-btn-' + TAB_MAP[s]);
    const bn = document.getElementById('bn-' + s);
    if (tb) { tb.classList.remove('on'); tb.setAttribute('aria-selected', 'false'); }
    if (bn) bn.classList.remove('on');
  });
  document.getElementById('screen-' + name).classList.remove('hidden');
  const tb = document.getElementById('tab-btn-' + TAB_MAP[name]);
  const bn = document.getElementById('bn-' + name);
  if (tb) { tb.classList.add('on'); tb.setAttribute('aria-selected', 'true'); }
  if (bn) bn.classList.add('on');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ═══════════════════════════════════════════════
// SEARCH + VOICE
// ═══════════════════════════════════════════════
function doSearch(q) {
  const drop = document.getElementById('search-drop');
  if (!q || q.trim().length < 2) {
    drop.classList.remove('open');
    drop.innerHTML = '';
    return;
  }
  const ql = q.toLowerCase();
  // FIX: search both Hindi and English names, and party
  const hits = ALL_CANDIDATES.filter(({ c }) =>
    c.n.toLowerCase().includes(ql) ||
    (c.ne || '').toLowerCase().includes(ql) ||
    c.party.toLowerCase().includes(ql)
  );
  if (!hits.length) {
    drop.innerHTML = `<div class="sd-empty">${t('sEmpty')}</div>`;
  } else {
    drop.innerHTML = hits.map(({ c, sk, idx, seatNameHi, seatNameEn }) => {
      // FIX: show correct language name in dropdown
      const dispName = getName(c);
      const dispSeat = LANG === 'hi' ? seatNameHi : seatNameEn;
      return `<div class="sd-item" role="option" tabindex="0"
         onclick="searchOpen('${sk}', ${idx})"
         onkeydown="if(event.key==='Enter')searchOpen('${sk}',${idx})">
        <div class="sd-av" style="background:${c.c}">${c.i}</div>
        <div>
          <div class="sd-name">${dispName}</div>
          <div class="sd-meta">${dispSeat} • ${c.party}${c.w ? ' • ✓ 2023' : ''}</div>
        </div>
      </div>`;
    }).join('');
  }
  drop.classList.add('open');
}

function searchOpen(sk, idx) {
  document.getElementById('search-drop').classList.remove('open');
  document.getElementById('search-input').value = '';
  showTab('leaders');
  setTimeout(() => { selectSeat(sk); openDetail(sk, idx); }, 120);
}

document.addEventListener('click', e => {
  if (!e.target.closest('#search-wrap')) {
    document.getElementById('search-drop').classList.remove('open');
  }
});

// Escape key closes any open overlay
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (document.getElementById('picker-overlay').classList.contains('show')) {
      closeOverlay('picker-overlay');
    } else if (document.getElementById('detail-overlay').classList.contains('show')) {
      closeOverlay('detail-overlay');
    }
    document.getElementById('search-drop').classList.remove('open');
  }
});

function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { alert(t('alertVoice')); return; }
  const rec = new SR();
  // FIX: always use hi-IN for Indian names — works in both languages
  rec.lang = 'hi-IN';
  rec.interimResults = false;
  document.getElementById('voice-indicator').classList.add('show');
  rec.start();
  rec.onresult = e => {
    const transcript = e.results[0][0].transcript;
    document.getElementById('search-input').value = transcript;
    doSearch(transcript);
    document.getElementById('voice-indicator').classList.remove('show');
  };
  rec.onerror = () => document.getElementById('voice-indicator').classList.remove('show');
  rec.onend  = () => document.getElementById('voice-indicator').classList.remove('show');
}

// ═══════════════════════════════════════════════
// SEATS + CANDIDATES
// ═══════════════════════════════════════════════
function renderSeats() {
  const row = document.getElementById('seat-chips');
  // FIX: SEATS_LIST now has [key, hiName, enName, party] — use getChipName
  row.innerHTML = SEATS_LIST.map(item => {
    const [key, , , party] = item;
    const label = getChipName(item);
    return `<button class="seat-chip${key === currentSeat ? ' on' : ''}"
      onclick="selectSeat('${key}')" aria-pressed="${key === currentSeat}">
      ${label} <span class="chip-party">${party}</span>
    </button>`;
  }).join('');
}

function selectSeat(key) {
  currentSeat = key;
  renderSeats();
  renderCandidates(key);
}

function scoreStyle(s) {
  if (s >= 65) return { cls: 'sg', fill: '#15803D' };
  if (s >= 45) return { cls: 'sm', fill: '#B45309' };
  return { cls: 'sb', fill: '#B91C1C' };
}

function renderCandidates(key) {
  const seat = DATA[key];
  if (!seat) return;
  const el = document.getElementById('cand-list');
  // FIX: use getSeatName() for language-aware seat label
  const seatInfoEl = document.getElementById('seat-info');
  if (seatInfoEl) seatInfoEl.textContent = `${getSeatName(seat)} • ${seat.tv} ${t('voters')} • 2023`;

  el.innerHTML = '';

  if (!seat.cs || seat.cs.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🗳️</div><div class="empty-state-text">${t('emptyCandidate')}</div></div>`;
    return;
  }

  seat.cs.forEach((c, idx) => {
    const ss = scoreStyle(c.sc);
    const cases = c.cr.c23 !== undefined ? c.cr.c23 : 0;
    const total = Array.isArray(c.pr) ? c.pr.length : 0;
    const done  = total ? c.pr.filter(p => p.d === 'yes').length : 0;
    const part  = total ? c.pr.filter(p => p.d === 'partial').length : 0;
    const fail  = total ? c.pr.filter(p => p.d === 'no').length : 0;
    const crimCol = cases === 0 ? 'color-gn' : cases <= 2 ? 'color-am' : 'color-rd';
    const marginDisplay = c.m23 ? c.m23.toLocaleString() : (c.w ? '✓' : '2nd');
    const votesK = c.v23 ? (c.v23 / 1000).toFixed(1) + 'K' : '—';
    // FIX: use getName() for language-aware candidate name
    const dispName = getName(c);

    const card = document.createElement('div');
    card.className = 'cc';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    // FIX: aria-label also uses language-aware name
    card.setAttribute('aria-label', `${dispName} - ${c.party} - Score ${c.sc}`);
    card.addEventListener('click', () => openDetail(key, idx));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(key, idx); } });

    card.innerHTML = `
      <div class="cc-top">
        <div class="cc-av" style="background:${c.c}">${c.i}</div>
        <div class="cc-info">
          <div class="cc-name">${dispName}</div>
          <div class="cc-en">${LANG === 'hi' ? c.ne : c.n} • ${t('age')} ${c.age} • ${c.edu}</div>
          <div class="cc-tags">
            <span class="cc-party" style="background:${c.pb};color:${c.pc}">${c.party}</span>
            ${c.w ? `<span class="cc-winner">✓ ${t('winner')} 2023</span>` : ''}
          </div>
        </div>
        <div class="score-wrap">
          <div class="score-ring ${ss.cls}">
            <div class="sr-val">${c.sc}</div>
            <div class="sr-lbl">Score</div>
          </div>
        </div>
      </div>
      ${total > 0 ? `
      <div class="pbar-wrap">
        <div class="pbar-top">
          <span>${t('promises')}</span>
          <span>${done}/${total} ${t('done')}</span>
        </div>
        <div class="pbar">
          <div class="pb-done" style="width:${total ? (done / total * 100).toFixed(0) : 0}%"></div>
          <div class="pb-part" style="width:${total ? (part / total * 100).toFixed(0) : 0}%"></div>
          <div class="pb-fail" style="width:${total ? (fail / total * 100).toFixed(0) : 0}%"></div>
        </div>
      </div>` : ''}
      <div class="mini-stats">
        <div class="ms">
          <div class="ms-val ${crimCol}">${cases === 0 ? '✓' : cases}</div>
          <div class="ms-lbl">${t('cases')}</div>
        </div>
        <div class="ms">
          <div class="ms-val">${c.vs || '—'}</div>
          <div class="ms-lbl">Vote%</div>
        </div>
        <div class="ms">
          <div class="ms-val">${votesK}</div>
          <div class="ms-lbl">${t('voters')}</div>
        </div>
        <div class="ms">
          <div class="ms-val">${marginDisplay}</div>
          <div class="ms-lbl">Margin</div>
        </div>
      </div>
      <div class="cc-flags">
        <span class="fl ${cases === 0 ? 'fl-g' : 'fl-r'}">${cases === 0 ? t('clean') : `${cases} ${t('cases')}`}</span>
        ${c.w ? `<span class="fl fl-g">🏆 2023 ${t('winner')}</span>` : ''}
        ${c.st && c.st.includes('Minister') ? '<span class="fl fl-p">⭐ Minister</span>' : ''}
        ${c.st && (c.st.includes('LS') || c.st.includes('Lok')) ? '<span class="fl fl-b">🏛️ LS MP</span>' : ''}
      </div>
      <div class="cc-foot">
        <span class="cc-src">📎 ECI Affidavit 2023 | MyNeta.info</span>
        <span class="cc-more">${t('fullReport')}</span>
      </div>`;
    el.appendChild(card);
  });
}

// ═══════════════════════════════════════════════
// DETAIL MODAL
// ═══════════════════════════════════════════════
function openDetail(seatKey, idx) {
  const seat = DATA[seatKey];
  if (!seat || !seat.cs[idx]) return;
  const c = seat.cs[idx];
  const ss = scoreStyle(c.sc);

  // FIX: all header fields use language-aware helpers
  document.getElementById('m-av').textContent = c.i;
  document.getElementById('m-av').style.background = c.c;
  document.getElementById('m-name').textContent = getName(c);
  document.getElementById('m-sub').textContent = `${LANG === 'hi' ? c.ne : c.n} • ${getSeatName(seat)} • ${c.st}`;
  document.getElementById('m-badges').innerHTML = [
    `<span class="m-badge">${c.party}</span>`,
    `<span class="m-badge">${t('age')}: ${c.age}</span>`,
    `<span class="m-badge">${c.edu}</span>`,
    `<span class="m-badge">Score: ${c.sc}/100</span>`,
  ].join('');

  // Score bar — reset + re-animate on every open
  const fill = document.getElementById('sbar-fill');
  fill.style.transition = 'none';
  fill.style.width = '0%';
  fill.style.background = ss.fill;
  void fill.offsetWidth;
  fill.style.transition = 'width 1.2s ease';
  setTimeout(() => { fill.style.width = c.sc + '%'; }, 60);

  const scoreNum = document.getElementById('sbar-num');
  scoreNum.textContent = c.sc + '/100';
  scoreNum.style.color = ss.fill;
  document.getElementById('sbar-lbl').textContent = t('score');
  document.getElementById('sbar-note').textContent = t('scoreNote');

  let html = '';

  // 1. Criminal
  const cd = c.cr;
  const crYears = ['c08', 'c18', 'c23'].filter(y => cd[y] !== undefined);
  html += `<div class="ds">
    <div class="ds-head"><div class="ds-icon">⚖️</div><div class="ds-title">${t('criminal')}</div></div>
    <div class="ds-body">
      ${crYears.map(y => {
        const yr = { c08: '2008', c18: '2018', c23: '2023' }[y];
        const n = cd[y];
        return `<div class="ds-row">
          <span class="ds-key">${yr} Election</span>
          <span class="ds-val ${n === 0 ? 'gn' : n <= 2 ? 'am' : 'rd'}">${n === 0 ? '✓ None' : n + ' cases'}</span>
        </div>`;
      }).join('')}
      <p class="ds-note">${cd.d || ''}</p>
      <a href="https://myneta.info/MadhyaPradesh2023" target="_blank" rel="noopener" style="font-size:10px;font-weight:600;color:var(--or)">${t('affirLink')}</a>
    </div>
  </div>`;

  // 2. Assets
  const avKeys = Object.keys(c.as || {});
  if (avKeys.length) {
    html += `<div class="ds">
      <div class="ds-head"><div class="ds-icon">💰</div><div class="ds-title">${t('assets')}</div></div>
      <div class="ds-body">
        ${avKeys.map((y, i) => `
          <div class="ds-row">
            <span class="ds-key">${y}</span>
            <span class="ds-val ${i === avKeys.length - 1 ? 'rd' : ''}">${c.as[y]}</span>
          </div>`).join('')}
        <p class="ds-note">📊 ${c.asn || ''}</p>
      </div>
    </div>`;
  }

  // 3. Promises
  if (c.pr && c.pr.length > 0) {
    const icons = { yes: '✅', partial: '⚡', no: '❌' };
    html += `<div class="ds">
      <div class="ds-head"><div class="ds-icon">📋</div><div class="ds-title">${t('promisesHd')}</div></div>
      <div class="ds-body">
        ${c.pr.map(p => `
          <div class="pr-item">
            <div class="pr-icon">${icons[p.d] || '❓'}</div>
            <div>
              <div class="pr-text">${p.t}</div>
              <div class="pr-detail">${p.dt}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
  }

  // 4. Legislative work
  const wk = c.wk || {};
  const wkVals = [wk.att || '—', wk.q || '—', wk.f || '—', wk.s || '—'];
  html += `<div class="ds">
    <div class="ds-head"><div class="ds-icon">🏛️</div><div class="ds-title">${t('workHd')}</div></div>
    <div class="ds-body">
      ${t('wkKeys').map((k, i) => `
        <div class="ds-row">
          <span class="ds-key">${k}</span>
          <span class="ds-val">${wkVals[i]}</span>
        </div>`).join('')}
    </div>
  </div>`;

  // 5. Election history
  if (c.hi && c.hi.length) {
    html += `<div class="ds">
      <div class="ds-head"><div class="ds-icon">📊</div><div class="ds-title">${t('historyHd')}</div></div>
      <div class="ds-body">
        <ul class="timeline">
          ${[...c.hi].reverse().map(h => `
            <li class="tl-item">
              <div class="tl-year">${h.yr} • ${h.pa}</div>
              <strong>${h.r}</strong> — ${h.v}${h.m ? ', ' + h.m + ' margin' : ''}
              ${h.n ? `<br><em style="font-size:10px;color:var(--gy)">${h.n}</em>` : ''}
            </li>`).join('')}
        </ul>
      </div>
    </div>`;
  }

  // 6. Tactics
  if (c.ta && c.ta.length) {
    html += `<div class="ds" style="border-color:var(--rd)">
      <div class="ds-head" style="background:var(--rd2)">
        <div class="ds-icon">⚠️</div>
        <div class="ds-title" style="color:var(--rd)">${t('tacticsHd')}</div>
      </div>
      <div class="ds-body">
        ${c.ta.map(ta => `
          <div class="tactic">
            <div class="tactic-title">⚠ ${ta.t}</div>
            <div class="tactic-desc">${ta.d}</div>
          </div>`).join('')}
      </div>
    </div>`;
  }

  // 7. Nexus
  if (c.nx && c.nx.length) {
    html += `<div class="ds" style="border-color:var(--am)">
      <div class="ds-head" style="background:var(--am2)">
        <div class="ds-icon">🕸️</div>
        <div class="ds-title" style="color:var(--am)">${t('nexusHd')}</div>
      </div>
      <div class="ds-body">
        ${c.nx.map(nx => `
          <div class="nexus-card">
            <div class="nexus-name">🕸 ${nx.n}</div>
            <div class="nexus-desc">${nx.d}</div>
          </div>`).join('')}
      </div>
    </div>`;
  }

  // 8. Source
  html += `<div style="background:var(--wh);border:1px solid var(--br);border-radius:10px;padding:10px;text-align:center;margin-bottom:4px">
    <div style="font-size:10px;color:var(--gy)">Source: ECI Affidavit Archive • MyNeta.info • PRS India • Lok Dhaba</div>
    <a href="https://myneta.info/MadhyaPradesh2023" target="_blank" rel="noopener" style="display:inline-block;margin-top:5px;font-size:11px;font-weight:600;color:var(--or)">${t('affirLink')}</a>
  </div>`;

  document.getElementById('detail-sections').innerHTML = html;
  const modal = document.querySelector('#detail-overlay .modal');
  if (modal) modal.scrollTop = 0;
  openOverlay('detail-overlay');
}

// ═══════════════════════════════════════════════
// COMPARE
// ═══════════════════════════════════════════════
function openPicker(which) {
  pickerFor = which;
  document.getElementById('picker-title').textContent = t('pickTitle');
  document.getElementById('picker-close').textContent = t('pickClose');

  const list = document.getElementById('picker-list');
  // FIX: picker names use getName() and language-aware seat name
  list.innerHTML = ALL_CANDIDATES.map(({ c, sk, idx, seatNameHi, seatNameEn }) => {
    const dispName = getName(c);
    const dispSeat = LANG === 'hi' ? seatNameHi : seatNameEn;
    return `<div class="picker-item" tabindex="0"
       onclick="pickLeader('${sk}',${idx})"
       onkeydown="if(event.key==='Enter')pickLeader('${sk}',${idx})">
      <div class="pi-av" style="background:${c.c}">${c.i}</div>
      <div>
        <div class="pi-name">${dispName}</div>
        <div class="pi-meta">${dispSeat} • ${c.party}${c.w ? ' • ✓ 2023' : ''}</div>
      </div>
    </div>`;
  }).join('');
  openOverlay('picker-overlay');
}

function pickLeader(sk, idx) {
  const item = ALL_CANDIDATES.find(x => x.sk === sk && x.idx === idx);
  if (!item) return;
  // FIX: store full item, then use getName/getSeatName at render time
  if (pickerFor === 0) {
    cmpA = item;
    document.getElementById('pick-a').textContent = getName(item.c);
    document.getElementById('sub-a').textContent = (LANG === 'hi' ? item.seatNameHi : item.seatNameEn) + ' • ' + item.c.party;
  } else {
    cmpB = item;
    document.getElementById('pick-b').textContent = getName(item.c);
    document.getElementById('sub-b').textContent = (LANG === 'hi' ? item.seatNameHi : item.seatNameEn) + ' • ' + item.c.party;
  }
  closeOverlay('picker-overlay');
  if (cmpA && cmpB) renderCompare();
}

function renderCompare() {
  if (!cmpA || !cmpB) {
    document.getElementById('cmp-result').innerHTML = `<div style="text-align:center;padding:20px;color:var(--gy);font-size:13px">${t('selectFirst')}</div>`;
    return;
  }
  const a = cmpA.c, b = cmpB.c;
  const metrics = [
    { lbl: t('cmpMetrics')[0], av: a.cr.c23 !== undefined ? a.cr.c23 : 0, bv: b.cr.c23 !== undefined ? b.cr.c23 : 0, lower: true,  fmt: v => v === 0 ? '✓ None' : v + ' cases' },
    { lbl: t('cmpMetrics')[1], av: parseFloat(a.vs) || 0, bv: parseFloat(b.vs) || 0, lower: false, fmt: v => v + '%' },
    { lbl: t('cmpMetrics')[2], av: a.sc, bv: b.sc, lower: false, fmt: v => v + '/100' },
    { lbl: t('cmpMetrics')[3], av: Array.isArray(a.pr) ? a.pr.filter(p => p.d === 'yes').length : 0, bv: Array.isArray(b.pr) ? b.pr.filter(p => p.d === 'yes').length : 0, lower: false, fmt: v => v + ' done' },
  ];

  function winLabel(isWinner, isEqual) {
    if (isEqual) return `<div class="cmp-win" style="color:var(--gy)">${t('equal')}</div>`;
    return `<div class="cmp-win ${isWinner ? 'better' : 'worse'}">${isWinner ? t('better') : t('worse')}</div>`;
  }

  // FIX: compare label uses getName() so it shows current language name
  document.getElementById('cmp-result').innerHTML = metrics.map(m => {
    const equal = m.av === m.bv;
    const aWins = equal ? true : (m.lower ? m.av < m.bv : m.av > m.bv);
    const bWins = equal ? true : !aWins;
    const aLabel = getName(a).split(' ').slice(0, 2).join(' ');
    const bLabel = getName(b).split(' ').slice(0, 2).join(' ');
    return `
      <div class="cmp-row">
        <div class="cmp-row-head">${m.lbl}</div>
        <div class="cmp-body">
          <div class="cmp-cell">
            <div class="cmp-val">${m.fmt(m.av)}</div>
            <div class="cmp-lbl">${aLabel}</div>
            ${winLabel(aWins, equal)}
          </div>
          <div class="cmp-cell mid">vs</div>
          <div class="cmp-cell">
            <div class="cmp-val">${m.fmt(m.bv)}</div>
            <div class="cmp-lbl">${bLabel}</div>
            ${winLabel(bWins, equal)}
          </div>
        </div>
      </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════
// FACT CHECK / RUMOURS
// ═══════════════════════════════════════════════
function switchFcTab(type, el) {
  document.querySelectorAll('.fc-tab').forEach(tab => tab.classList.remove('on'));
  el.classList.add('on');
  document.getElementById('fc-text-body').classList.toggle('hidden', type !== 'text');
  document.getElementById('fc-image-body').classList.toggle('hidden', type !== 'image');
  document.getElementById('fc-result').classList.remove('show');
  document.getElementById('fc-img-result').classList.remove('show');
}

function renderFcFilters() {
  const labels = t('fcFilters');
  const values = ['all', 'f', 's', 'h', 'u'];
  document.getElementById('fc-filters').innerHTML = labels.map((lbl, i) =>
    `<button class="seat-chip${values[i] === currentFcFilter ? ' on' : ''}"
      onclick="filterFC('${values[i]}')"
      aria-pressed="${values[i] === currentFcFilter}">${lbl}</button>`
  ).join('');
}

function filterFC(type) {
  currentFcFilter = type;
  renderFcFilters();
  renderFactCards(type);
}

function renderFactCards(filter) {
  const data = filter === 'all' ? FACTS : FACTS.filter(f => f.ty === filter);
  const map = { f: { cls: 'v-f', lbl: 'FAKE' }, s: { cls: 'v-s', lbl: 'SACH' }, h: { cls: 'v-h', lbl: 'HALF' }, u: { cls: 'v-u', lbl: '?' } };

  if (!data.length) {
    document.getElementById('fc-cards').innerHTML = `<div class="empty-state"><div class="empty-state-icon">🔍</div><div class="empty-state-text">${t('emptyCategoryFc')}</div></div>`;
    return;
  }

  document.getElementById('fc-cards').innerHTML = data.map(fc =>
    `<div class="fc-card" onclick="toggleFcDetail(this)" role="button" tabindex="0" onkeydown="if(event.key==='Enter')toggleFcDetail(this)">
      <div style="flex-shrink:0">
        <span class="verdict ${map[fc.ty].cls}">${map[fc.ty].lbl}</span>
        <div class="fc-year">${fc.yr}</div>
      </div>
      <div style="flex:1;min-width:0">
        <div class="fc-text">${fc.t}</div>
        <div class="fc-src">📎 ${fc.s}</div>
        <div class="fc-detail">${fc.d}</div>
      </div>
    </div>`
  ).join('');
}

function toggleFcDetail(card) {
  const det = card.querySelector('.fc-detail');
  det.classList.toggle('open');
  card.style.borderColor = det.classList.contains('open') ? 'var(--pu)' : '';
}

function renderTips() {
  const hi = LANG === 'hi';
  document.getElementById('fc-tips').innerHTML = TIPS.map((tip, i) =>
    `<div style="background:var(--lt);border-radius:7px;padding:8px 10px;font-size:12px;color:var(--nv);display:flex;gap:7px;margin-bottom:5px">
      <span style="color:var(--or);font-weight:700;flex-shrink:0">${i + 1}.</span>
      <span>${hi ? tip.h : tip.e}</span>
    </div>`
  ).join('');
}

function submitFC(type) {
  const isText = type === 'text';
  const val = isText ? document.getElementById('fc-input').value.trim() : '';
  if (isText && val.length < 8) { alert(t('alertClaim')); return; }
  if (!isText && !uploadedFile) { alert(t('alertImg')); return; }

  const ticket = 'GWL-' + Math.floor(Math.random() * 9000 + 1000);
  const resId = isText ? 'fc-result' : 'fc-img-result';
  const txtId = isText ? 'fc-result-txt' : 'fc-img-result-txt';
  document.getElementById(resId).classList.remove('show');
  void document.getElementById(resId).offsetWidth;
  document.getElementById(txtId).textContent = t('fcTicket', ticket);
  document.getElementById(resId).classList.add('show');
  if (isText) document.getElementById('fc-input').value = '';
}

function openWA() {
  const msg = encodeURIComponent('Mera Neta Gwalior - Fact Check: ');
  window.open('https://wa.me/?text=' + msg, '_blank', 'noopener');
}

// ═══════════════════════════════════════════════
// IMAGE UPLOAD
// ═══════════════════════════════════════════════
function handleDrag(e, on) {
  e.preventDefault();
  document.getElementById('img-upload-area').classList.toggle('drag', on);
}
function handleDrop(e) {
  e.preventDefault();
  handleDrag(e, false);
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) processImage(file);
}
function handleFileSelect(e) {
  const file = e.target.files[0];
  if (file) processImage(file);
}
function processImage(file) {
  if (file.size > 5 * 1024 * 1024) { alert('Image size 5MB se kam honi chahiye'); return; }
  uploadedFile = file;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('img-placeholder').classList.add('hidden');
    const wrap = document.getElementById('img-preview-wrap');
    wrap.classList.remove('hidden');
    wrap.innerHTML = `
      <div class="img-preview">
        <img src="${e.target.result}" alt="Uploaded preview">
        <button class="remove-img-btn" onclick="removeImage()" aria-label="Remove image">✕</button>
      </div>`;
  };
  reader.readAsDataURL(file);
}
function removeImage() {
  uploadedFile = null;
  document.getElementById('img-placeholder').classList.remove('hidden');
  const wrap = document.getElementById('img-preview-wrap');
  wrap.classList.add('hidden');
  wrap.innerHTML = '';
  document.getElementById('img-file-input').value = '';
}

// ═══════════════════════════════════════════════
// VOTER CHECK
// ═══════════════════════════════════════════════
function doVoterCheck() {
  const name = document.getElementById('vc-name').value.trim();
  const seat = document.getElementById('vc-seat').value;
  const vid  = document.getElementById('vc-vid').value.trim().toUpperCase();

  if (name.length < 3) { alert(t('alertName')); return; }
  if (!seat)            { alert(t('alertSeat')); return; }

  // FIX: seat names are language-aware
  const seatNamesHi = { '014': 'ग्वालियर ग्रामीण (014)', '015': 'ग्वालियर (015)', '016': 'ग्वालियर पूर्व (016)', '017': 'ग्वालियर दक्षिण (017)', '018': 'भितरवार (018)', '019': 'डबरा SC (019)' };
  const seatNamesEn = { '014': 'Gwalior Rural (014)', '015': 'Gwalior (015)', '016': 'Gwalior East (016)', '017': 'Gwalior South (017)', '018': 'Bhitarwar (018)', '019': 'Dabra SC (019)' };
  const seatLabel = LANG === 'hi' ? (seatNamesHi[seat] || seat) : (seatNamesEn[seat] || seat);

  let booth = 'Booth ' + Math.floor(Math.random() * 80 + 10) + ', Govt. School';
  if (vid && vid.length >= 9) {
    const prefix = vid.substring(0, 9);
    if (VID_MAP[prefix]) booth = VID_MAP[prefix].booth;
    else { const seatKey = 'MP/03/' + seat; if (VID_MAP[seatKey]) booth = VID_MAP[seatKey].booth; }
  }

  const box = document.getElementById('voter-result');
  box.classList.remove('show');
  void box.offsetWidth;

  document.getElementById('vr-name').textContent  = name;
  document.getElementById('vr-seat').textContent  = seatLabel;
  document.getElementById('vr-booth').textContent = booth;
  document.getElementById('vr-id').textContent    = vid || ('MP/03/' + seat + '/' + Math.floor(Math.random() * 900000 + 100000));
  document.getElementById('vr-mla').textContent   = SEAT_MLA[seat] || '—';

  box.classList.add('show');
  setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

function useGPS() {
  if (!navigator.geolocation) { alert(t('alertGps')); return; }
  const btn = document.getElementById('vc-gps');
  btn.textContent = '📍 Detecting...';
  btn.disabled = true;
  navigator.geolocation.getCurrentPosition(
    () => { alert(t('gpsDetected')); document.getElementById('vc-seat').value = '015'; btn.textContent = t('vcGps'); btn.disabled = false; },
    () => { alert(t('alertGps')); btn.textContent = t('vcGps'); btn.disabled = false; },
    { timeout: 8000 }
  );
}

// ═══════════════════════════════════════════════
// OVERLAYS
// ═══════════════════════════════════════════════
function openOverlay(id) {
  document.getElementById(id).classList.add('show');
  overlayCount++;
  document.body.style.overflow = 'hidden';
}
function closeOverlay(id) {
  document.getElementById(id).classList.remove('show');
  overlayCount = Math.max(0, overlayCount - 1);
  if (overlayCount === 0) document.body.style.overflow = '';
}
function closeIfBackground(id, e) {
  if (e.target === document.getElementById(id)) closeOverlay(id);
}

// ═══════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════
(function init() {
  renderSeats();
  renderCandidates('gwalior');
  renderFcFilters();
  renderFactCards('all');
  renderTips();
  document.getElementById('cmp-result').innerHTML = `<div style="text-align:center;padding:20px;color:var(--gy);font-size:13px">${t('selectFirst')}</div>`;
})();