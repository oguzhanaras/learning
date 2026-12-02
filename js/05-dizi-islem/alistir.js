// Adım 05 — throw satırını sil, gövdeyi sen yaz.
// mapManual / filterManual / reduceManual içinde .map .filter .reduce YOK.
// Çalıştır: npm run test:05

/** mapManual([1, 2, 3], (x) => x * 2) → [2, 4, 6]. fn(item, index) çağır. */
export function mapManual(arr, fn) {
  throw new Error('henüz yazılmadı: mapManual');
}

/** filterManual([1, 2, 3, 4], (x) => x % 2 === 0) → [2, 4] */
export function filterManual(arr, fn) {
  throw new Error('henüz yazılmadı: filterManual');
}

/** reduceManual([1, 2, 3], (acc, x) => acc + x, 0) → 6 */
export function reduceManual(arr, fn, init) {
  throw new Error('henüz yazılmadı: reduceManual');
}

/** unique([1, 2, 1, 3, 2]) → [1, 2, 3]  ilk görülen, sıra korunur */
export function unique(arr) {
  throw new Error('henüz yazılmadı: unique');
}

/** groupBy([{t:'a'},{t:'b'},{t:'a'}], (x) => x.t) → { a: [...], b: [...] } */
export function groupBy(arr, keyFn) {
  throw new Error('henüz yazılmadı: groupBy');
}

/** chunk([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]. size < 1 → [] */
export function chunk(arr, size) {
  throw new Error('henüz yazılmadı: chunk');
}

/** pluck([{ a: 1 }, { a: 2 }], 'a') → [1, 2] */
export function pluck(arr, key) {
  throw new Error('henüz yazılmadı: pluck');
}

/** indexBy([{ id: 'a', n: 1 }, { id: 'b', n: 2 }], 'id') → { a: {...}, b: {...} } */
export function indexBy(arr, key) {
  throw new Error('henüz yazılmadı: indexBy');
}

/** flatten1([1, [2, 3], 4]) → [1, 2, 3, 4] */
export function flatten1(arr) {
  throw new Error('henüz yazılmadı: flatten1');
}
