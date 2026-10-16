<!-- Moved verbatim from _sdet/knowledge/automation-agent.md (progressive loading, 2026-10-16). -->
> **Read this file when:** creating or extending `automation/pages/BasePage.js`, or adding any FS-2 wrapper / DOM-capture method.

### Canonical BasePage implementations (inline — the shipped `automation/pages/BasePage.js` is minimal)

The framework's `BasePage.js` ships with only basic navigation/fill/assert helpers. The FS-2 MANDATORY
interaction + DOM-capture methods below are NOT in it yet — generate them into `BasePage.js` the first
time a mode needs them. These are the canonical bodies; reuse them verbatim so generated code does not
drift into subtly-wrong MUI/React handling.

```javascript
// Define once on the class so selectFromDropdown / waitForToast etc. resolve.
static DEFAULT_TIMEOUT = 15000;

// ---- core interaction wrappers (page objects call this.<method>, never raw Playwright) ----
async click(locator)             { await locator.waitFor({ state: 'visible', timeout: BasePage.DEFAULT_TIMEOUT }); await locator.click(); }
async fill(locator, value)       { await locator.fill(''); await locator.fill(String(value)); }   // clear then fill
async sendKeys(locator, value)   { await this.fill(locator, value); }                              // alias for fill
async typeText(locator, value)   { await locator.click(); await locator.pressSequentially(String(value)); } // React-controlled + masked inputs
async pressKey(key)              { await this.page.keyboard.press(key); }                          // Enter/Escape/Tab
async scrollIntoView(locator)    { await locator.scrollIntoViewIfNeeded(); }                       // works inside modals
async uploadFile(locator, paths) { await locator.setInputFiles(paths); }
async selectOption(locator, label) { await locator.selectOption({ label }); }                      // native <select>

// MUI/custom combobox: click the trigger, then click the rendered option
async selectMUIOption(combobox, text) {
  await combobox.click();
  await this.page.getByRole('option', { name: text }).first().click();
}
// MUI Autocomplete typeahead: type to trigger the list, then click the result
async searchAndSelect(input, text) {
  await input.click();
  await input.pressSequentially(String(text));
  await this.page.getByRole('option', { name: text }).first().click();
}
// API-populated dropdown where any valid option is acceptable
async selectFirstAvailableOption(trigger) {
  await trigger.click();
  await this.page.getByRole('option').first().click();
}
async waitForToast(timeout = BasePage.DEFAULT_TIMEOUT) {
  const toast = this.page.locator('[role="alert"]').first();
  await toast.waitFor({ state: 'visible', timeout });
  return (await toast.textContent())?.trim();
}
async waitForApiResponse(urlPattern, method) {
  return this.page.waitForResponse(r =>
    (typeof urlPattern === 'string' ? r.url().includes(urlPattern) : urlPattern.test(r.url()))
    && (method ? r.request().method() === method : true));
}
async clickAndWaitForApi(locator, urlPattern, method) {
  const [response] = await Promise.all([this.waitForApiResponse(urlPattern, method), locator.click()]);
  return response;
}

// ---- captureDOM: dump a simplified, interactive-element-focused DOM tree for locator discovery ----
// MANDATORY before finalizing selectors. Returns an indented text tree; pass { saveToFile:true } to also
// write it under reports/dom-snapshots/. Generic — no domain coupling.
async captureDOM(options = {}) {
  const { scope = 'main', maxDepth = 8, visibleOnly = true } = options;
  return await this.page.evaluate(({ scope, maxDepth, visibleOnly }) => {
    const INTERACTIVE_TAGS = new Set([
      'a','button','input','select','textarea','option','label','form','table','tr','td','th',
      'h1','h2','h3','h4','h5','h6','img','dialog','nav','main','header','footer','section','ul','li',
    ]);
    const ATTR_PICK = [
      'role','id','name','class','type','placeholder','value','aria-label','aria-labelledby',
      'aria-describedby','data-testid','data-cy','href','for','disabled','checked','selected','readonly','required',
    ];
    const isVis = (el) => {
      const s = window.getComputedStyle(el);
      return s.display !== 'none' && s.visibility !== 'hidden' && s.opacity !== '0' && el.offsetWidth > 0;
    };
    function walk(el, depth) {
      if (depth > maxDepth) return '';
      if (el.nodeType === Node.TEXT_NODE) { const t = el.textContent.trim(); return t && t.length < 200 ? t : ''; }
      if (el.nodeType !== Node.ELEMENT_NODE) return '';
      if (visibleOnly && !isVis(el)) return '';
      const tag = el.tagName.toLowerCase();
      const hasRole = el.getAttribute('role');
      const isI = INTERACTIVE_TAGS.has(tag) || hasRole;
      let attrs = '';
      if (isI) {
        const parts = [];
        for (const a of ATTR_PICK) { const v = el.getAttribute(a); if (v) parts.push(a + '="' + v.substring(0, 100) + '"'); }
        if (parts.length) attrs = ' ' + parts.join(' ');
      }
      const kids = [];
      for (const c of el.childNodes) { const l = walk(c, depth + 1); if (l) kids.push(l); }
      const indent = '  '.repeat(depth);
      if (!isI && !hasRole && ['div', 'span'].includes(tag)) return kids.join('\n');
      if (!kids.length) { const t = (el.textContent || '').trim().slice(0, 100); return (t || attrs) ? indent + '<' + tag + attrs + '>' + t + '</' + tag + '>' : ''; }
      return [indent + '<' + tag + attrs + '>', ...kids, indent + '</' + tag + '>'].join('\n');
    }
    return walk(document.querySelector(scope) || document.body, 0);
  }, { scope, maxDepth, visibleOnly });
}
// capture-after-action variants — act, then snapshot the resulting DOM
async clickAndCaptureDOM(locator, opts)         { await this.click(locator); return this.captureDOM(opts); }
async fillAndCaptureDOM(locator, value, opts)   { await this.fill(locator, value); return this.captureDOM(opts); }
async selectAndCaptureDOM(locator, value, opts) { await this.selectFromDropdown(locator, value); return this.captureDOM(opts); }
```

**Mode F option-label harvester** (the reason the headless replay exists — capture every dropdown's
`value → visible label` so generated specs select by label, not by recorded numeric index). Run this inside
`page.evaluate()` at each replay step and store the result on the timeline entry:

```javascript
const selectOptions = await page.evaluate(() => {
  const result = {};
  document.querySelectorAll('select').forEach((sel, i) => {
    const lbl = sel.getAttribute('aria-label')
      || (sel.labels && sel.labels[0] ? sel.labels[0].textContent.trim() : '')
      || sel.name || 'select-' + i;
    result[lbl] = Array.from(sel.options).map(o => ({ value: o.value, label: o.text.trim(), selected: o.selected }));
  });
  document.querySelectorAll('[role="listbox"] [role="option"]').forEach((opt) => {
    const lbl = opt.closest('[role="listbox"]')?.getAttribute('aria-label') || 'custom-dropdown';
    (result[lbl] ||= []).push({
      value: opt.getAttribute('data-value') || opt.textContent.trim(),
      label: opt.textContent.trim(),
      selected: opt.getAttribute('aria-selected') === 'true',
    });
  });
  return result;
});
```

> Capture/replay harness scripts are one-shot tooling, so a small `waitForTimeout` between steps there is
> acceptable — but NEVER use `waitForTimeout` inside test-path BasePage methods or specs (use auto-waiting).
