# Automator — Automation Agent Knowledge

> Training file for Automator (Senior QA Automation Engineer).
> Edit this file to customize Automator's behavior, add learnings, or correct past mistakes.

## Custom Rules

<!-- Add project-specific automation rules -->

## Learnings

<!-- Add learnings from past automation sessions -->
<!-- Example: "The MUI date picker needs special handling — click input, then click calendar day" -->

## Selector Notes

<!-- Add notes about selectors that work/fail in your app -->
<!-- Example: "data-testid='submit-btn' is on the outer div, not the button — use getByRole('button') instead" -->

## Framework Notes

- **ALWAYS store CHECKPOINT 0 scan results in session memory** — after scanning `automation/`, record every existing file (page objects, fixtures, utils, test specs, configs) into session memory. This prevents overwriting or duplicating work throughout the session.
- Framework root: `automation/`
- Package: `sdet-qa-automation` v1.0.0
- Test runner: Playwright `^1.49.0`
- Test data: `@faker-js/faker ^9.0.0`
- Config: `dotenv ^16.4.0`
- Browser projects: chromium, firefox, webkit, mobile-chrome, mobile-safari + api
- Auth setup project runs before all browser projects
- Scripts: `npm test`, `npm run test:headed`, `npm run test:ui`, `npm run test:e2e`, `npm run test:api`, `npm run report`
- Code style: CommonJS (`require`/`module.exports`), JavaScript (ES6+)

## Anti-Patterns

<!-- Add mistakes Automator should avoid -->
