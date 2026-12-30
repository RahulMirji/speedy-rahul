// Tokenise every code snippet with VS Code's own TextMate grammars (Shiki, dark-plus),
// then add VS Code's default bracket pair colours. Writes code.js for the renderer.
import { createHighlighter } from 'shiki';
import { writeFileSync } from 'node:fs';

const charge = `import { randomUUID } from 'node:crypto';
import { gateway } from './gateway';
import { log } from '../lib/log';
import type { Order } from '../orders';

const TIMEOUT_MS = 5_000;

export async function charge(order: Order) {
  let attempt = 0;
  while (attempt++ < 3) {
    const idempotencyKey = randomUUID();
    try {
      return await gateway.charge({
        orderId: order.id,
        amount: order.total,
        currency: 'INR',
        idempotencyKey,
      }, { timeoutMs: TIMEOUT_MS });
    } catch (err) {
      log.warn('charge retry', { attempt });
      if (attempt === 3) throw err;
    }
  }
}`;

const extra = {
  consoleLog: "    console.log('key:', idempotencyKey);",
  fixKey: '  const idempotencyKey = `charge_${order.id}`;',
  oldKey: '    const idempotencyKey = randomUUID();',
};

const BRACKETS = ['#FFD700', '#DA70D6', '#179FFF'];
const hl = await createHighlighter({ themes: ['dark-plus'], langs: ['ts'] });

function tokens(src, depth0 = 0) {
  const lines = hl.codeToTokens(src, { lang: 'ts', theme: 'dark-plus' }).tokens;
  let depth = depth0;
  return lines.map(line => {
    const out = [];
    for (const t of line) {
      const plain = (t.color || '').toUpperCase() === '#D4D4D4';
      if (!plain) { out.push([t.content, t.color]); continue; }
      let buf = '';
      for (const ch of t.content) {
        if ('([{'.includes(ch) || ')]}'.includes(ch)) {
          if (buf) { out.push([buf, t.color]); buf = ''; }
          if (')]}'.includes(ch)) depth--;
          out.push([ch, BRACKETS[((depth % 3) + 3) % 3]]);
          if ('([{'.includes(ch)) depth++;
        } else buf += ch;
      }
      if (buf) out.push([buf, t.color]);
    }
    return out;
  });
}

const CODE = {
  charge: tokens(charge),
  consoleLog: tokens(extra.consoleLog, 2)[0],
  fixKey: tokens(extra.fixKey, 1)[0],
  oldKey: tokens(extra.oldKey, 2)[0],
};
writeFileSync(new URL('./code.js', import.meta.url), 'window.CODE=' + JSON.stringify(CODE) + ';\n');
console.log('lines', CODE.charge.length);
console.log(CODE.charge[12].map(t => t[0] + '|' + t[1]).join(' '));
