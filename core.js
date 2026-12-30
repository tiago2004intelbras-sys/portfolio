'use strict';
// Eventos imutáveis. A identidade é composta pela origem e pelo ID.
function reconcile(events) {
  const seen = new Map();
  let cents = 0, duplicates = 0;
  for (const {source, id, amount} of events) {
    if (!source || !id || !Number.isSafeInteger(amount) || amount < 0)
      throw new Error('Evento inválido');
    const key = JSON.stringify([source, id]);
    if (seen.has(key)) {
      if (seen.get(key) !== amount) throw new Error('Valor divergente');
      duplicates++;
      continue;
    }
    seen.set(key, amount);
    cents += amount;
    if (!Number.isSafeInteger(cents)) throw new Error('Total fora do limite');
  }
  return {cents, duplicates, count: seen.size};
}

function restore(raw) {
  const state = JSON.parse(raw);
  if (state?.version !== 1 || !Number.isInteger(state.step) ||
      state.step < 0 || state.step > 3) throw new Error('Backup inválido');
  return state.step;
}

if (typeof module !== 'undefined') module.exports = {reconcile, restore};
