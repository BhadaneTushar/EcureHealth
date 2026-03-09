#!/bin/bash
# reinject-context.sh — SessionStart hook for compact events
# Re-injects critical project rules after context compaction

cat << 'CONTEXT'
## Critical Context (re-injected after compaction)

### Git Rules
- NEVER push to main — it is frozen
- ALL work goes to sdet-agents-dev branch
- Use: git push origin sdet-agents-dev

### Automation Framework
- JavaScript + CommonJS (require/module.exports)
- Playwright + Page Object Model pattern
- Locator priority: data-testid > getByRole > getByText > CSS
- NEVER hardcode credentials — use process.env
- NEVER use page.waitForTimeout() — use Playwright auto-waiting
- Test files: automation/tests/e2e/feature-name.spec.js
- Page objects: automation/pages/PageName.js extending BasePage.js

### Protected Files (DO NOT MODIFY)
- automation/playwright.config.js
- automation/package.json
- automation/explorer/ (entire directory)
- .env files

### Agent System
- Agent definitions: _sdet/agents/<name>.yaml
- Knowledge: _sdet/knowledge/<name>.md + shared.md
- Workflows: _sdet/workflows/<name>/
- All outputs: outputs/<agent-name>/
CONTEXT
