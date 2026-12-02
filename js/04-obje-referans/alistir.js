// Adım 04 — throw satırını sil, gövdeyi sen yaz.
// Çalıştır: npm run test:04

/** get({ x: 1 }, 'x') → 1. get({ x: 1 }, 'y') → undefined */
export function get(obj, key) {
  throw new Error('henüz yazılmadı: get');
}

/** setClone({ x: 1 }, 'x', 2) → { x: 2 }, orijinal { x: 1 } */
export function setClone(obj, key, value) {
  throw new Error('henüz yazılmadı: setClone');
}

/** keysManual({ a: 1, b: 2 }) → ['a','b'] sırası Object.keys ile aynı olsun */
export function keysManual(obj) {
  throw new Error('henüz yazılmadı: keysManual');
}

/** countOwnKeys({ a: 1, b: 2 }) → 2 */
export function countOwnKeys(obj) {
  throw new Error('henüz yazılmadı: countOwnKeys');
}

/** mergeShallow({ a: 1, b: 2 }, { b: 9, c: 3 }) → { a: 1, b: 9, c: 3 } */
export function mergeShallow(a, b) {
  throw new Error('henüz yazılmadı: mergeShallow');
}

/** shallowEqual({ a: 1 }, { a: 1 }) → true. iç obje varsa referans === */
export function shallowEqual(a, b) {
  throw new Error('henüz yazılmadı: shallowEqual');
}

/** pickKeys({ a: 1, b: 2, c: 3 }, ['a', 'c', 'z']) → { a: 1, c: 3 } */
export function pickKeys(obj, keys) {
  throw new Error('henüz yazılmadı: pickKeys');
}
