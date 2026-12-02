// Adım 01 — throw satırını sil, gövdeyi sen yaz.
// Math.max / Math.abs / String.repeat kullanma.
// Çalıştır: npm run test:01

/** add(2, 3) → 5 */
export function add(a, b) {
  let toplam = a + b;
  return toplam;
}

/** isEven(4) → true, isEven(3) → false. Negatifte de çift/tek. */
export function isEven(n) {
  let mod = n % 2;
  if (mod === 0) {
    return true;
  }
  return false;
}

/** max2(3, 8) → 8. Eşitse o değer. Math.max yok. */
export function max2(a, b) {
  if(a > b) {
    return a;
  }
  return b;
}

/**
 * clamp = kıstır: n'yi [min, max] dışına çıkarma.
 * n < min → min, n > max → max, aradaysa (sınırlar dahil) n.
 * clamp(5, 0, 10) → 5;  clamp(-2, 0, 10) → 0;  clamp(15, 0, 10) → 10
 */
export function clamp(n, min, max) {
  if (n >= min && n <= max) {
    return n;
  }
  if (n > (min + max)) {
    return max;
  }
  return min;

}

/**
 * 90–100 A, 80–89 B, 70–79 C, 60–69 D, 0–59 F.
 * score 0–100 değilse null.
 */
export function letterGrade(score) {
  if (score > 100 || score < 0) {
    return null;
  }
  if (score >= 90) {
    return "A";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 60) {
    return "D"
  }
  return "F";
}

/** sumTo(4) → 10. n < 1 ise 0. */
export function sumTo(n) {
  if (n <= 0) {
    return 0;
  }
  let toplam = 0;
  for (let index = 0; index <= n; index++) {
    toplam += index;
  }
  return toplam;
}

/** countOdds(1, 5) → 3  (1,3,5). Aralık dahil. to < from ise 0. */
export function countOdds(from, to) {
  if (from > to) {
    return 0;
  }
  let toplam = 0;
  for (from; from <= to; from++) {
    if (from % 2 == 1) {
      toplam++;
    }
  }
  return toplam;
}

/** repeatString('ab', 3) → 'ababab'. n < 1 ise ''. String.repeat yok. */
export function repeatString(s, n) {
  if (n < 1) {
    return '';
  }
  let word = '';
  for (let i = 1; i <= n; i++) {
    word += s;
  }
  return word;
}

/** absolute(-4) → 4, absolute(4) → 4, absolute(0) → 0. Math.abs yok. */
export function absolute(n) {
  throw new Error('henüz yazılmadı: absolute');
}

/**
 * fizzBuzz(5) → ['1','2','Fizz','4','Buzz']
 * %15 FizzBuzz, %3 Fizz, %5 Buzz, değilse String(i). 1..n. n < 1 ise [].
 */
export function fizzBuzz(n) {
  throw new Error('henüz yazılmadı: fizzBuzz');
}
