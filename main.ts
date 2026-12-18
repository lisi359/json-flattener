// Fastest Nested JSON Flattener to Dotted CSV (Node) — make.fun entry.
// Reads /input/<id>.in (JSON array of objects), writes /output/<id>.out:
// flattened dotted columns sorted by JS default string order, arrays as
// compact JSON, null/missing empty, quote only on comma/quote/CR/LF.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

function cell(v) {
  if (v === null) return '';
  const t = typeof v;
  if (t === 'string') return v;
  if (t === 'number' || t === 'boolean') return String(v);
  return JSON.stringify(v); // array
}

function solve(buf) {
  const rowsIn = JSON.parse(buf.toString('utf8'));
  const colSet = new Set();
  const rows = new Array(rowsIn.length);
  for (let r = 0; r < rowsIn.length; r++) {
    const pairs = [];
    // iterative flatten: stack of [object, prefix]
    const stack = [[rowsIn[r], '']];
    while (stack.length) {
      const [obj, prefix] = stack.pop();
      for (const k in obj) {
        const v = obj[k];
        const name = prefix ? prefix + '.' + k : k;
        if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
          stack.push([v, name]);
        } else {
          colSet.add(name);
          pairs.push(name, cell(v));
        }
      }
    }
    rows[r] = pairs;
  }
  const cols = [...colSet].sort();
  const idx = new Map();
  for (let i = 0; i < cols.length; i++) idx.set(cols[i], i);
  const esc = s => {
    if (s.indexOf(',') < 0 && s.indexOf('"') < 0 && s.indexOf('\n') < 0 && s.indexOf('\r') < 0) return s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  const out = [cols.map(esc).join(',')];
  const cells = new Array(cols.length);
  for (const pairs of rows) {
    cells.fill('');
    for (let i = 0; i < pairs.length; i += 2) cells[idx.get(pairs[i])] = esc(pairs[i + 1]);
    out.push(cells.join(','));
  }
  return out.join('\n') + '\n';
}

let files = null;
try { files = readdirSync('/input').filter(f => f.endsWith('.in')); } catch { files = null; }
if (files && files.length) {
  mkdirSync('/output', { recursive: true });
  for (const f of files) {
    writeFileSync('/output/' + f.slice(0, -3) + '.out', solve(readFileSync('/input/' + f)));
  }
} else {
  process.stdout.write(solve(readFileSync(0)));
}
