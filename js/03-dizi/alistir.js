// Adım 03 — throw satırını sil, gövdeyi sen yaz.
// includesManual içinde arr.includes kullanma.
// Çalıştır: npm run test:03

/** last([1, 2, 3]) → 3. last([]) → undefined */
export function last(arr) {
  throw new Error('henüz yazılmadı: last');
}

/** penultimate([1, 2, 3]) → 2. length < 2 ise undefined */
export function penultimate(arr) {
  throw new Error('henüz yazılmadı: penultimate');
}

/** includesManual([1, 2], 2) → true. .includes yok; === kullan. */
export function includesManual(arr, x) {
  throw new Error('henüz yazılmadı: includesManual');
}

/** sumArray([1, 2, 3]) → 6. [] → 0 */
export function sumArray(arr) {
  throw new Error('henüz yazılmadı: sumArray');
}

/** cloneArray(a) !== a, ama değerler aynı */
export function cloneArray(arr) {
  throw new Error('henüz yazılmadı: cloneArray');
}

/** pushAll([1], [2, 3]) → [1, 2, 3] ve gelen target'ın kendisi (yeni dizi değil) */
export function pushAll(target, items) {
  throw new Error('henüz yazılmadı: pushAll');
}

/** withoutIndex([10, 20, 30], 1) → [10, 30]. orijinal değişmez. */
export function withoutIndex(arr, i) {
  throw new Error('henüz yazılmadı: withoutIndex');
}

/** reverseCopy([1, 2, 3]) → [3, 2, 1]. orijinal [1, 2, 3] kalsın. */
export function reverseCopy(arr) {
  throw new Error('henüz yazılmadı: reverseCopy');
}
