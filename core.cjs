function lineAmountMinor(seconds, rate) {
  if (!Number.isSafeInteger(seconds) || seconds < 0 || !Number.isSafeInteger(rate) || rate < 0) throw Error('Nonnegative integer inputs required');
  const amount = (BigInt(seconds) * BigInt(rate) + 1800n) / 3600n;
  if (amount > BigInt(Number.MAX_SAFE_INTEGER)) throw Error('Amount too large');
  return Number(amount);
}
module.exports = { lineAmountMinor };
