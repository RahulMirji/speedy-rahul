// Tokenise the episode's code with VS Code's own TextMate grammars (Shiki, dark-plus), then
// add VS Code's default bracket pair colours. Writes code.js, read by the editor and terminal.
//   code/<name>.<ext>   a whole file      -> CODE.<name>: one token list per line
//   code/lines.json     single lines      -> CODE.<key>: one token list
//                       {"key": ["    the line", bracketDepth, "ts"], ...}
// Run from the episode folder: node gen_code.mjs   (needs npm install for shiki)
import { createHighlighter } from 'shiki';
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';

const dir = new URL('./code/', import.meta.url);
const LANG = {ts: 'ts', tsx: 'tsx', js: 'js', jsx: 'jsx', mjs: 'js', py: 'python', go: 'go', rs: 'rust', rb: 'ruby', java: 'java',
  kt: 'kotlin', swift: 'swift', c: 'c', cpp: 'cpp', cs: 'csharp', php: 'php', sh: 'shellscript', json: 'json', yaml: 'yaml', yml: 'yaml',
  toml: 'toml', sql: 'sql', md: 'markdown', html: 'html', css: 'css'};
const files = existsSync(dir) ? readdirSync(dir).filter(f => f !== 'lines.json' && LANG[f.split('.').pop()]).sort() : [];
const lines = existsSync(new URL('lines.json', dir)) ? JSON.parse(readFileSync(new URL('lines.json', dir), 'utf8')) : {};
const langs = [...new Set([...files.map(f => LANG[f.split('.').pop()]), ...Object.values(lines).map(v => LANG[v[2] || 'ts'] || v[2])])];
const BRACKETS = ['#FFD700', '#DA70D6', '#179FFF'];
const hl = langs.length ? await createHighlighter({ themes: ['dark-plus'], langs }) : null;

function tokens(src, lang, depth0 = 0) {
  const out0 = hl.codeToTokens(src, { lang, theme: 'dark-plus' }).tokens;
  let depth = depth0;
  return out0.map(line => {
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

const CODE = {};
for (const f of files) {
  const name = f.replace(/\.[^.]+$/, '').replace(/[^\w]/g, '_');
  CODE[name] = tokens(readFileSync(new URL(f, dir), 'utf8').replace(/\n$/, ''), LANG[f.split('.').pop()]);
  console.log(name, CODE[name].length, 'lines');
}
for (const [key, [text, depth, lang]] of Object.entries(lines)) CODE[key] = tokens(text, LANG[lang || 'ts'] || lang, depth || 0)[0];
writeFileSync(new URL('./code.js', import.meta.url), 'window.CODE=' + JSON.stringify(CODE) + ';\n');
console.log('code.js', Object.keys(CODE).join(', ') || '(empty)');
