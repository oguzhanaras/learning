// Adım 02 — throw satırını sil, gövdeyi sen yaz.
// Çalıştır: npm run test:02

/** applyDiscount(100, 10) → 90. percent 0–100 dışıysa price aynen. */
export function applyDiscount(price, percent) {
  throw new Error('henüz yazılmadı: applyDiscount');
}

/** withDefault(null, 5) → 5. withDefault(0, 5) → 0. Sadece null/undefined düşer. */
export function withDefault(value, fallback) {
  throw new Error('henüz yazılmadı: withDefault');
}

/** pickFirst(null, 0, 2) → 0. Hepsi null/undefined ise undefined. */
export function pickFirst(a, b, c) {
  throw new Error('henüz yazılmadı: pickFirst');
}

/** times(3, (i) => i * 2) → [0, 2, 4]. n < 1 ise []. */
export function times(n, fn) {
  throw new Error('henüz yazılmadı: times');
}

/** const h = pipe2(f, g); h(x) === g(f(x)) */
export function pipe2(f, g) {
  throw new Error('henüz yazılmadı: pipe2');
}

/** area({ width: 3, height: 4 }) → 12 */
export function area(rect) {
  throw new Error('henüz yazılmadı: area');
}

/**
 * formatName('Ada', 'Lovelace') → 'Ada Lovelace'
 * formatName('Ada', 'Lovelace', { upper: true }) → 'ADA LOVELACE'
 */
export function formatName(first, last, opts) {
  throw new Error('henüz yazılmadı: formatName');
}
