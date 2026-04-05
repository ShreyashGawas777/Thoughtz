/**
 * THOUGHTZ — popup.js
 * All UI logic, routing, storage, fire animation, keyboard shortcuts
 */

// ─── STATE ──────────────────────────────────────────────────────────────────
let thoughts = [];        // Array of { id, text, timestamp, pinned }
let currentDetailId = null;

// ─── DOM REFS ────────────────────────────────────────────────────────────────
const screens = {
  hub:     document.getElementById('screen-hub'),
  capture: document.getElementById('screen-capture'),
  vault:   document.getElementById('screen-vault'),
  detail:  document.getElementById('screen-detail'),
};
const fireOverlay    = document.getElementById('fire-overlay');
const toast          = document.getElementById('toast');
const thoughtInput   = document.getElementById('thought-input');
const charNum        = document.getElementById('char-num');
const vaultList      = document.getElementById('vault-list');
const vaultCount     = document.getElementById('vault-count');
const detailText     = document.getElementById('detail-text');
const detailMeta     = document.getElementById('detail-meta');
const pinBtn         = document.getElementById('btn-pin');
const pinLabel       = document.getElementById('pin-label');

// ─── SCREEN NAVIGATION ───────────────────────────────────────────────────────
let activeScreen = 'hub';

function goTo(name) {
  const prev = screens[activeScreen];
  const next = screens[name];
  if (prev === next) return;

  prev.classList.add('exit');
  setTimeout(() => {
    prev.classList.remove('active', 'exit');
  }, 220);

  next.classList.add('active');
  activeScreen = name;

  // Screen-specific on-enter actions
  if (name === 'capture') {
    // Restore draft if any
    chrome.storage.local.get(['draft'], (res) => {
      if (res.draft) {
        thoughtInput.value = res.draft;
        updateCharCount();
      } else {
        thoughtInput.value = '';
        updateCharCount();
      }
      // Auto-focus
      setTimeout(() => thoughtInput.focus(), 50);
    });
  }
  if (name === 'vault') {
    renderVault();
  }
}

// ─── HUB ─────────────────────────────────────────────────────────────────────
document.getElementById('btn-go-capture').addEventListener('click', () => goTo('capture'));
document.getElementById('btn-go-vault').addEventListener('click', () => goTo('vault'));

// ─── CAPTURE ─────────────────────────────────────────────────────────────────
document.getElementById('btn-capture-back').addEventListener('click', () => {
  saveDraft();
  goTo('hub');
});

thoughtInput.addEventListener('input', () => {
  updateCharCount();
  saveDraftDebounced();
});

function updateCharCount() {
  const len = thoughtInput.value.length;
  charNum.textContent = len;
  charNum.parentElement.classList.toggle('warn', len > 1800);
}

// Debounced draft save
let draftTimer;
function saveDraftDebounced() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(saveDraft, 400);
}
function saveDraft() {
  chrome.storage.local.set({ draft: thoughtInput.value });
}
function clearDraft() {
  chrome.storage.local.remove('draft');
}

// BURN from capture
document.getElementById('btn-burn').addEventListener('click', () => {
  const text = thoughtInput.value.trim();
  if (!text) { showToast('Nothing to burn...'); return; }
  thoughtInput.value = '';
  updateCharCount();
  clearDraft();
  playFireAnimation(() => goTo('hub'));
});

// SAVE from capture
document.getElementById('btn-save').addEventListener('click', () => {
  const text = thoughtInput.value.trim();
  if (!text) { showToast('Write something first...'); return; }
  saveThought(text);
  thoughtInput.value = '';
  updateCharCount();
  clearDraft();
  showToast('Saved to vault ✓');
  goTo('hub');
});

// Keyboard shortcuts in capture
thoughtInput.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    document.getElementById('btn-save').click();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'Backspace') {
    e.preventDefault();
    document.getElementById('btn-burn').click();
  }
});

// ─── STORAGE HELPERS ─────────────────────────────────────────────────────────
function saveThought(text) {
  const thought = {
    id: Date.now().toString(),
    text,
    timestamp: Date.now(),
    pinned: false,
  };
  thoughts.unshift(thought);
  persistThoughts();
  return thought;
}

function persistThoughts() {
  chrome.storage.local.set({ thoughts });
}

function loadThoughts(cb) {
  chrome.storage.local.get(['thoughts'], (res) => {
    thoughts = res.thoughts || [];
    cb();
  });
}

// ─── VAULT ───────────────────────────────────────────────────────────────────
document.getElementById('btn-vault-back').addEventListener('click', () => goTo('hub'));

function renderVault() {
  loadThoughts(() => {
    // Pinned first, then by timestamp desc
    const sorted = [...thoughts].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return b.timestamp - a.timestamp;
    });

    vaultCount.textContent = thoughts.length === 0 ? 'empty' :
      `${thoughts.length} thought${thoughts.length !== 1 ? 's' : ''}`;

    if (sorted.length === 0) {
      vaultList.innerHTML = `
        <div class="vault-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          <span>No saved thoughts yet</span>
        </div>`;
      return;
    }

    vaultList.innerHTML = sorted.map(t => `
      <div class="vault-item${t.pinned ? ' pinned' : ''}" data-id="${t.id}">
        <div class="vault-item-pin">
          <svg viewBox="0 0 24 24" fill="#FFD166" stroke="#FFD166" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="17" x2="12" y2="22"/>
            <path d="M5 17h14v-1.76a2 2 0 00-1.11-1.79l-1.78-.9A2 2 0 0115 10.76V6h1a2 2 0 000-4H8a2 2 0 000 4h1v4.76a2 2 0 01-1.11 1.79l-1.78.9A2 2 0 005 15.24V17z"/>
          </svg>
        </div>
        <div class="vault-item-body">
          <div class="vault-item-preview">${escapeHtml(t.text)}</div>
          <div class="vault-item-meta">${formatDate(t.timestamp)}</div>
        </div>
        <div class="vault-item-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </div>
      </div>
    `).join('');

    vaultList.querySelectorAll('.vault-item').forEach(el => {
      el.addEventListener('click', () => openDetail(el.dataset.id));
    });
  });
}

document.getElementById('btn-export').addEventListener('click', exportTxt);

function exportTxt() {
  if (thoughts.length === 0) { showToast('Nothing to export yet'); return; }
  const sorted = [...thoughts].sort((a, b) => b.timestamp - a.timestamp);
  const content = sorted.map(t =>
    `[${formatDate(t.timestamp)}]${t.pinned ? ' 📌' : ''}\n${t.text}`
  ).join('\n\n' + '─'.repeat(40) + '\n\n');

  const blob = new Blob([`THOUGHTZ Export\n${'═'.repeat(40)}\n\n${content}`], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `thoughtz-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Exported ✓');
}

// ─── DETAIL ──────────────────────────────────────────────────────────────────
document.getElementById('btn-detail-back').addEventListener('click', () => {
  currentDetailId = null;
  goTo('vault');
});

function openDetail(id) {
  const thought = thoughts.find(t => t.id === id);
  if (!thought) return;
  currentDetailId = id;

  detailText.textContent = thought.text;
  detailMeta.textContent = formatDate(thought.timestamp);
  updatePinButton(thought.pinned);

  goTo('detail');
}

function updatePinButton(isPinned) {
  pinBtn.classList.toggle('pinned', isPinned);
  pinLabel.textContent = isPinned ? 'UNPIN' : 'PIN';
}

document.getElementById('btn-pin').addEventListener('click', () => {
  const thought = thoughts.find(t => t.id === currentDetailId);
  if (!thought) return;
  thought.pinned = !thought.pinned;
  persistThoughts();
  updatePinButton(thought.pinned);
  showToast(thought.pinned ? 'Pinned to top ✓' : 'Unpinned');
});

document.getElementById('btn-burn-detail').addEventListener('click', () => {
  const idx = thoughts.findIndex(t => t.id === currentDetailId);
  if (idx === -1) return;
  thoughts.splice(idx, 1);
  persistThoughts();
  playFireAnimation(() => {
    currentDetailId = null;
    goTo('vault');
  });
});

// ─── FIRE ANIMATION ──────────────────────────────────────────────────────────
function playFireAnimation(onComplete) {
  fireOverlay.classList.add('show');
  setTimeout(() => {
    fireOverlay.classList.remove('show');
    if (onComplete) onComplete();
  }, 1400);
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// ─── UTILITIES ───────────────────────────────────────────────────────────────
function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
    ' · ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ─── INIT ────────────────────────────────────────────────────────────────────
loadThoughts(() => {});
