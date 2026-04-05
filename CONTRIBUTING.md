# Contributing to THOUGHTZ

Thank you for considering a contribution. THOUGHTZ is intentionally minimal — contributions should respect that philosophy.

## Core Principle

> Every feature added is a distraction from the core loop: capture → burn/save → back to work.

Before opening a PR, ask: *does this make the tool faster and more frictionless, or does it add complexity that slows the user down?*

## How to Contribute

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Test thoroughly in Chrome (load unpacked via chrome://extensions)
5. Submit a Pull Request with a clear description

## What We Welcome

- Bug fixes
- Performance improvements
- Accessibility improvements
- New keyboard shortcuts
- Better animations (must remain CSS-only, no external assets)
- README improvements

## What We'll Likely Decline

- External dependencies / npm packages
- Features that add UI elements to the Hub screen
- Anything that increases time-to-capture beyond the current baseline
- Backend integrations (THOUGHTZ is intentionally local-first)

## Code Style

- Vanilla JS — no frameworks
- CSS custom properties for all colors/tokens
- Comments on non-obvious logic
- Keep bundle size under 1MB total

## Reporting Bugs

Open an issue with:
- Chrome version
- Steps to reproduce
- Expected vs actual behavior
