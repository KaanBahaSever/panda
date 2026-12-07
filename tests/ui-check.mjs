// Checks panel CSS & HTML invariants so narrow-screen and CSP bugs don't regress.
// usage: node tests/ui-check.mjs          Exit code 1 on failure.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const www = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'Panda', 'wwwroot');
const css = readFileSync(join(www, 'style.css'), 'utf8');
const html = readFileSync(join(www, 'index.html'), 'utf8');
const js = readFileSync(join(www, 'app.js'), 'utf8');

const problems = [];

// Strip CSS comments so line/order checks only look at live rules.
const cleanCss = css.replace(/\/\*[\s\S]*?\*\//g, '');

// Find where the narrow-screen media queries start and verify desktop rules don't appear after them.
const phoneMediaIdx = cleanCss.indexOf('@media (max-width: 760px)');
if (phoneMediaIdx < 0) {
  problems.push('style.css: missing @media (max-width: 760px) narrow-screen rules');
} else {
  // Walk top-level blocks after phoneMediaIdx (skipping @media blocks) to catch desktop rules overriding mobile rules.
  const tail = cleanCss.slice(phoneMediaIdx);
  let i = 0;
  while (i < tail.length) {
    while (i < tail.length && /\s/.test(tail[i])) i++;
    if (i >= tail.length) break;
    const brace = tail.indexOf('{', i);
    if (brace < 0) break;
    const header = tail.slice(i, brace).trim();
    // Skip balanced braces
    let depth = 1, j = brace + 1;
    while (j < tail.length && depth > 0) {
      if (tail[j] === '{') depth++;
      else if (tail[j] === '}') depth--;
      j++;
    }
    if (!header.startsWith('@media')) {
      for (const sel of ['.set-side', '.set-nav', '.set-find', '.set-body', '.set-actions', '.cmd-row', '.field.inline']) {
        if (header.includes(sel))
          problems.push(`style.css: desktop rule "${header}" appears after @media (max-width: 760px) and would override phone layout`);
      }
    }
    i = j;
  }
}

// Single-column grids in cards/settings must use minmax(0, 1fr) so nowrap children can't push cards wider than 320px.
for (const sel of ['.layout', '.col', '.np', '#set-form', '.group']) {
  const re = new RegExp(`(?:^|[\\n}])\\s*${sel.replace('.', '\\.')}\\s*\\{([^}]*)\\}`);
  const m = cleanCss.match(re);
  if (!m || !m[1].includes('minmax(0, 1fr)'))
    problems.push(`style.css: "${sel}" grid should set grid-template-columns: minmax(0, 1fr) to prevent narrow-screen overflow`);
}

// CSP safety: no inline style="" attributes or inline <script> blocks in index.html.
if (/\sstyle\s*=/i.test(html)) problems.push('index.html: inline style="..." attribute violates Content-Security-Policy');
if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) problems.push('index.html: inline <script> violates Content-Security-Policy');

// Settings unsaved-changes guard must remain wired to both click-close and Escape (cancel).
if (!js.includes("addEventListener('cancel'") || !js.includes('tryCloseSettings'))
  problems.push('app.js: missing unsaved-changes close guard (tryCloseSettings / cancel event)');

if (problems.length) {
  console.log(problems.join('\n'));
  process.exit(1);
}
console.log('ui checks ok: CSS cascade order, minmax(0, 1fr) grids, CSP, and unsaved-settings guard');
