<!-- Moved verbatim from _sdet/knowledge/automation-agent.md (progressive loading, 2026-10-16). -->
> **Read this file when:** a form contains an MUI X DatePicker (DOB or any date field).

**Full Playwright climb implementation** (inlined — self-contained, no external repo dependency).
The header-detection helpers run inside `page.evaluate()` because they must scan rendered text across
unknown MUI markup; the click helpers stay in the browser context for the same reason:

```javascript
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

async function selectDOB(page, dob) {
  // dob = "MM/DD/YYYY", e.g. "03/12/1993"
  const [m, d, y] = dob.split('/').map(Number);

  // 1. Open the calendar via the icon button next to the DOB input.
  await page.getByRole('button', { name: /date of birth/i }).click();

  // 2. Climb to YEAR view: click header up to 2 times (DAY → MONTH → YEAR).
  for (let i = 0; i < 3; i++) {
    if (await detectView(page) === 'year') break;
    await clickCalendarHeader(page);
  }

  // 3. Decade-step until target year is in the displayed range.
  while (true) {
    const range = await readYearRange(page);  // { start, end }
    if (y >= range.start && y <= range.end) break;
    await clickArrow(page, y < range.start ? 'prev' : 'next');
  }

  // 4. Click year → goes to MONTH view of that year.
  await page.getByRole('button', { name: String(y), exact: true }).click();

  // 5. Click month abbr → goes to DAY view.
  await page.getByRole('button', { name: MONTHS_SHORT[m - 1], exact: true }).click();

  // 6. Click day (exact:true avoids matching "12" inside "12:00 AM" elsewhere).
  await page.getByRole('button', { name: String(d), exact: true }).click();
}

async function detectView(page) {
  return await page.evaluate(() => {
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const rxMY = new RegExp('^(' + months.join('|') + ')\\s+\\d{4}$');
    const rxR  = /^\d{4}\s*[–\-]\s*\d{4}$/;
    const rxY  = /^\d{4}$/;
    for (const el of document.querySelectorAll('button, div, span, h1, h2, h3, h4, h5, h6')) {
      const t = (el.textContent || '').trim();
      if (t.length <= 25 && rxMY.test(t)) return 'day';
      if (t.length <= 14 && rxR.test(t))  return 'year';
      if (t.length <= 6  && rxY.test(t))  return 'month';
    }
    return null;
  });
}

async function readYearRange(page) {
  return await page.evaluate(() => {
    const rxR = /^(\d{4})\s*[–\-]\s*(\d{4})$/;
    for (const el of document.querySelectorAll('button, div, span, h1, h2, h3, h4, h5, h6')) {
      const t = (el.textContent || '').trim();
      const m = rxR.exec(t);
      if (m && t.length <= 14) return { start: +m[1], end: +m[2] };
    }
    return null;
  });
}

async function clickCalendarHeader(page) {
  // Click the BUTTON whose text matches a header pattern — not an outer div wrapper.
  await page.evaluate(() => {
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const rx = new RegExp(
      '^((' + months.join('|') + ')\\s+\\d{4}|\\d{4}|\\d{4}\\s*[\\u2013\\-]\\s*\\d{4})$'
    );
    for (const btn of document.querySelectorAll('button')) {
      const t = (btn.textContent || '').trim();
      if (t.length <= 25 && rx.test(t)) { btn.click(); return; }
    }
  });
}

async function clickArrow(page, direction) {
  // Find the prev/next pair: icon-only buttons sharing a parent, sorted by X-coord.
  await page.evaluate((dir) => {
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const rx = new RegExp('^((' + months.join('|') + ')\\s+\\d{4}|\\d{4}|\\d{4}\\s*[\\u2013\\-]\\s*\\d{4})$');
    let headerEl = null;
    for (const el of document.querySelectorAll('button, div, span, h1, h2, h3, h4, h5, h6')) {
      const t = (el.textContent || '').trim();
      if (t.length <= 25 && rx.test(t)) { headerEl = el; break; }
    }
    if (!headerEl) return;
    let node = headerEl.parentElement;
    while (node && node !== document.body) {
      const iconBtns = [...node.querySelectorAll('button')].filter(
        b => !b.disabled && b.offsetParent && (b.textContent || '').trim() === ''
      );
      const byParent = new Map();
      iconBtns.forEach(b => {
        const arr = byParent.get(b.parentElement) || [];
        arr.push(b);
        byParent.set(b.parentElement, arr);
      });
      for (const [, group] of byParent) {
        if (group.length === 2) {
          group.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
          (dir === 'prev' ? group[0] : group[1]).click();
          return;
        }
      }
      node = node.parentElement;
    }
  }, direction);
}
```

Wire it into BasePage as `async selectDOB(locator, dob)` (open via the locator passed in rather than a
hardcoded `name: /date of birth/i`) so page objects call `this.selectDOB(this.dobInput, '03/12/1993')`.
