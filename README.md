<div align="center">

<br />

<!-- LOGO / HERO BADGE -->
<img src="https://img.shields.io/badge/THOUGHTZ-v1.0.0-FF6B35?style=for-the-badge&logo=googlechrome&logoColor=white" alt="THOUGHTZ" height="42"/>

<br /><br />

# 🔥 THOUGHTZ
### *Capture the thought. Burn it or save it. Get back to work.*

<br />

<!-- SHIELDS ROW -->
[![Chrome Extension](https://img.shields.io/badge/Platform-Chrome%20Extension-4ECDC4?style=flat-square&logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-FF6B35?style=flat-square)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License: MIT](https://img.shields.io/badge/License-MIT-FFD166?style=flat-square)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-4ECDC4?style=flat-square)](./CONTRIBUTING.md)
[![No Dependencies](https://img.shields.io/badge/Dependencies-Zero-FF6B35?style=flat-square)](./manifest.json)
[![Size](https://img.shields.io/badge/Bundle%20Size-under%201MB-4ECDC4?style=flat-square)]()

<br />

> **A minimalist Chrome extension built on cognitive offloading psychology.**
> Stop fighting your own brain. Capture the distraction. Then burn it or bank it.

<br />

---

</div>

<br />

## 📌 The Problem

You're deep in work. Code, writing, studying — it doesn't matter.

Then your brain fires:

> *"Oh wait — text Aryan back."*
> *"That product idea from last week, what was it?"*
> *"Did I submit that form?"*

You have two choices, and **both are losing moves:**

- **Chase the thought** → lose your flow state, waste 20 minutes
- **Suppress the thought** → spend the next 20 minutes *fighting* your own brain

Neither works. This is the context-switch trap — and it costs knowledge workers an average of **23 minutes of recovery time** per interruption.

<br />

## 💡 The Insight

There's a concept in cognitive psychology called **cognitive offloading** — the practice of externalizing mental content to free up working memory.

When you write a distracting thought down, you're sending a signal to your prefrontal cortex:

> *"I've captured it. It's safe. Now we can focus."*

Your brain stops screaming because **it trusts the thought won't be lost.**

**THOUGHTZ is built entirely around this principle.**

<br />

---

## ✦ What Is THOUGHTZ?

THOUGHTZ is a **zero-friction cognitive offloading tool** disguised as a Chrome extension.

It lives in your toolbar. It opens in under a second. You type the thought. You make one decision:

| Action | Meaning | Result |
|--------|---------|--------|
| 🔥 **BURN IT** | It's noise. I don't need this. | Fire animation plays. Thought cremated. Brain gets closure. |
| 💾 **SAVE IT** | This matters. I'll come back to it. | Saved to your personal Vault with timestamp. Retrievable anytime. |

Then you close it. **And you're back in flow.**

<br />

---

## 🎬 How It Works

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   ⌘⇧T   →   THOUGHTZ opens   →   You type              │
│                                                         │
│           ┌─────────────┐                               │
│           │  The Thought │                               │
│           └──────┬──────┘                               │
│                  │                                       │
│         ┌────────┴────────┐                             │
│         ▼                 ▼                             │
│    🔥 BURN IT        💾 SAVE IT                         │
│    (noise/anxiety)   (idea/task)                        │
│         │                 │                             │
│         ▼                 ▼                             │
│   Fire animation    Vault storage                       │
│   Brain: closure    Brain: trust                        │
│         │                 │                             │
│         └────────┬────────┘                             │
│                  ▼                                       │
│           Back to flow. ✓                               │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

<br />

---

## 🖥️ Screens & Features

<br />

### `1` — The Hub *(Main Screen)*

> Clean. Minimal. Zero cognitive load.

The hub contains exactly two buttons. Nothing else. No feeds, no notifications, no clutter. The design is intentional — you should be able to make the right decision **faster than opening a new tab.**

```
┌─────────────────────────────┐
│  THOUGHTZ                   │
│                             │
│   ┌──────────┐ ┌─────────┐  │
│   │  ✏️ WRITE │ │ 🗃 VAULT│  │
│   │ CAPTURE  │ │        │  │
│   └──────────┘ └─────────┘  │
│                             │
│   ⌘⇧T to open anywhere      │
└─────────────────────────────┘
```

<br />

### `2` — Capture *(Write Your Thought)*

> Cursor auto-focuses. You just type.

The moment Capture opens, **your cursor is already in the text box.** No clicking. No friction. Just type.

- `⌘/Ctrl + Enter` → Save instantly
- `⌘/Ctrl + Backspace` → Burn instantly
- Live character counter (2,000 char limit)
- **Draft auto-save** — if Chrome closes mid-thought, your words survive

<br />

### `3` — The Vault *(Saved Thoughts)*

> Your second brain. Chronological. Searchable. Yours.

All saved thoughts live here, ordered by time with pinned items floating to the top. Each entry shows a preview and exact timestamp.

- 📌 **Pin** important thoughts to the top
- 🔥 **Burn** thoughts you've acted on
- 📤 **Export** your entire vault as `.txt` anytime

<br />

### `4` — Detail View *(Read Your Thought)*

> The full thought, in focus.

Click any vault item to read the complete text. From here you can pin it for frequent revisiting or permanently burn it once it's served its purpose.

<br />

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘ Shift T` / `Ctrl Shift T` | Open THOUGHTZ from anywhere |
| `⌘ Enter` / `Ctrl Enter` | Save the thought |
| `⌘ Backspace` / `Ctrl Backspace` | Burn the thought |

> **Pro tip:** The global shortcut works on any tab, any website, any time. You never have to move your mouse.

<br />

---

## 🏗️ Architecture & Technical Decisions

This extension is built **vanilla** — no React, no bundler, no build step. Every decision was made with performance and simplicity in mind.

```
thoughtz/
├── manifest.json       # MV3 manifest — permissions, shortcuts, service worker
├── popup.html          # Single-file UI with embedded CSS (all 4 screens)
├── popup.js            # All UI logic, routing, storage, keyboard handling
├── background.js       # Service worker — periodic sync to chrome.storage.sync
└── icons/
    ├── icon16.png
    ├── icon32.png
    ├── icon48.png
    └── icon128.png
```

<br />

### Why No Framework?

| Concern | Decision |
|---------|----------|
| **Bundle size** | Pure HTML/CSS/JS = ~13KB total. React would add 40KB+ |
| **Startup time** | Extensions should open *instantly*. No parse overhead. |
| **Dependencies** | Zero npm dependencies = zero supply chain risk |
| **Complexity** | 4 screens, 1 data model. A framework would be overkill. |

<br />

### Storage Strategy

```
chrome.storage.local          →  Primary. Instant. Offline-capable.
        ↓ (every 5 min)
chrome.storage.sync           →  Backup. Survives Chrome reinstalls.
                                 Syncs across signed-in devices.
```

The background service worker handles sync silently. If `storage.sync` quota is exceeded (it has a 100KB limit), it fails gracefully without affecting the local experience.

<br />

### The Fire Animation

Zero GIFs. Zero external assets. Pure CSS keyframe animation.

```css
/* 4 layered flame elements with staggered flicker timing */
.flame-1 { animation: flicker1 0.35s ease-in-out infinite alternate; }
.flame-2 { animation: flicker2 0.28s ease-in-out infinite alternate; }
.flame-3 { animation: flicker3 0.32s ease-in-out infinite alternate; }
/* + 4 ember particles rising with CSS custom properties */
```

The result: a convincing fire effect at **< 1KB of CSS** that runs at 60fps with zero layout thrash.

<br />

### Unsaved Draft Recovery

If Chrome closes the popup while you're mid-thought (which it always does when you click away), THOUGHTZ saves a draft to `chrome.storage.local` on every keystroke (debounced 400ms). Next time you open Capture, your thought is waiting exactly where you left off.

```js
thoughtInput.addEventListener('input', () => {
  saveDraftDebounced(); // debounced 400ms write to storage
});
```

<br />

---

## 🚀 Installation

### Method 1: Load Unpacked (Developer Mode)

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/thoughtz.git

# 2. Open Chrome and navigate to
chrome://extensions

# 3. Toggle ON "Developer mode" (top right corner)

# 4. Click "Load unpacked" → select the /thoughtz folder

# 5. Pin the 🔥 icon in your toolbar
```

**That's it. No npm install. No build step. Just works.**

<br />

### Method 2: Download ZIP

1. Download the latest release from [Releases](https://github.com/ShreyashGawas777/thoughtz/releases)
2. Unzip the file
3. Follow steps 2–5 above

<br />

---

## 🧠 The Psychology Behind THOUGHTZ

THOUGHTZ is grounded in three well-documented cognitive phenomena:

**1. The Zeigarnik Effect**
Unfinished tasks occupy working memory and create mental tension. Writing a thought down "closes the loop" — your brain treats it as handled.

**2. Cognitive Offloading**
Externalizing mental content (writing, drawing, recording) reduces the cognitive load on working memory, leaving more capacity for the task at hand.

**3. Catharsis & Closure**
The burn animation isn't just satisfying — it's functional. A visual, definitive act of deletion gives the brain a concrete signal: *this is over, we can let it go.* This is why BURN feels better than just pressing delete.

<br />

---

## 🗺️ Roadmap

| Status | Feature |
|--------|---------|
| ✅ | Core capture / burn / save flow |
| ✅ | Vault with pin & timestamp |
| ✅ | Draft auto-recovery |
| ✅ | Export to .txt |
| ✅ | Global keyboard shortcut |
| ✅ | Background sync to `chrome.storage.sync` |
| 🔲 | Thought tagging / categories |
| 🔲 | Search within Vault |
| 🔲 | Dark/light theme toggle |
| 🔲 | Weekly thought digest (optional notification) |
| 🔲 | Firefox port |
| 🔲 | Chrome Web Store listing |

<br />

---

## 🤝 Contributing

Contributions are welcome and appreciated. Here's how to get started:

```bash
# Fork the repo, then:
git clone https://github.com/YOUR_USERNAME/thoughtz.git
cd thoughtz

# Load in Chrome via chrome://extensions → Load unpacked
# Make your changes — the extension hot-reloads on save if you click the refresh icon

# Submit a PR with a clear description of what you changed and why
```

**Before submitting:**
- Keep it minimal. THOUGHTZ's value is in what it *doesn't* do.
- Test the fire animation still plays correctly
- Test draft recovery by closing mid-type and reopening
- Make sure keyboard shortcuts work

<br />

---

## 📄 License

```
MIT License

Copyright (c) 2025 THOUGHTZ

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.
```

Full license in [LICENSE](./LICENSE).

<br />

---

## 👤 Author

Built by someone who got distracted too many times while trying to build things.

If THOUGHTZ saved your flow state even once, consider giving it a ⭐

<br />

---

<div align="center">

**THOUGHTZ** — *Clear your mind. Focus on what matters.*

<br />

[![Star on GitHub](https://img.shields.io/github/stars/ShreyashGawas777/thoughtz?style=social)](https://github.com/yourusername/thoughtz)

<br />

*Built with 🔥 and an embarrassing number of distracting thoughts.*

</div>
