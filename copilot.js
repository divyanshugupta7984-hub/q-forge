export function parse(text, N = 3, C = 7) {
  const cols = [], notes = [];
  let cleared = false;
  const empty = () => Array(N).fill(null);
  const splitter = /\band then\b|\bthen\b|,|;|\.|\band\b(?=\s*(?:h\b|x\b|z\b|hadamard|flip|not|cnot|cx|bell|ghz|superposition|clear))/;
  const parts = text.toLowerCase().split(splitter).map(s => s.trim()).filter(Boolean);

  for (const p of parts) {
    const nums = (p.match(/\d/g) || []).map(Number);
    if (nums.some(n => n >= N)) { notes.push(`Only qubits 0-${N - 1} exist: "${p}"`); continue; }

    if (/clear|reset|empty/.test(p)) {
      cols.length = 0; cleared = true; notes.push('Cleared');
    } else if (/ghz/.test(p)) {
      let c = empty(); c[0] = 'H'; cols.push(c);
      c = empty(); c[0] = 'C'; c[1] = 'T'; cols.push(c);
      c = empty(); c[1] = 'C'; c[2] = 'T'; cols.push(c);
      notes.push('GHZ: H on q0, CNOT q0→q1, CNOT q1→q2');
    } else if (/bell|entangle/.test(p)) {
      let c = empty(); c[0] = 'H'; cols.push(c);
      c = empty(); c[0] = 'C'; c[1] = 'T'; cols.push(c);
      notes.push('Bell state: H on q0, then CNOT q0→q1');
    } else if (/superposition/.test(p)) {
      const c = empty(); c.fill('H'); cols.push(c);
      notes.push('H on every qubit');
    } else if (/cnot|\bcx\b|controlled/.test(p)) {
      if (nums.length < 2 || nums[0] === nums[1]) { notes.push(`CNOT needs two different qubits: "${p}"`); continue; }
      const c = empty(); c[nums[0]] = 'C'; c[nums[1]] = 'T'; cols.push(c);
      notes.push(`CNOT q${nums[0]}→q${nums[1]}`);
    } else {
      const g = /hadamard|\bh\b/.test(p) ? 'H' : /\bz\b|phase/.test(p) ? 'Z' : /\bx\b|flip|not/.test(p) ? 'X' : null;
      if (!g) { notes.push(`Didn't understand: "${p}"`); continue; }
      const c = empty();
      if (/\ball\b|every/.test(p)) c.fill(g);
      else (nums.length ? nums : [0]).forEach(n => { c[n] = g; });
      cols.push(c);
      notes.push(`${g} added`);
    }
  }

  if (cols.length > C) { cols.length = C; notes.push(`Only ${C} steps fit, extra ones were dropped`); }
  while (cols.length < C) cols.push(empty());
  return { grid: cols, notes, ok: cleared || parts.some((_, i) => true) && notes.some(n => !/^(Didn't|Only qubits|CNOT needs)/.test(n)) };
}
