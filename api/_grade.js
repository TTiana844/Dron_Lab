// api/_grade.js — jedna známka za lekciu z troch úrovní (Základ, Výzva, Expert), vážené bodovanie.
// Všetky čísla sú v jednom bloku nižšie, aby sa dali ľahko upraviť.
//
// Body za lekciu (spolu 100), v každej úrovni rozdelené rovnomerne medzi 3 prípady (A, B, C):
//   Základ 60 b.,  Výzva 24 b.,  Expert 16 b.
// Úrovne sa počítajú samostatne: náročnejšie úlohy majú svoju váhu aj vtedy, keď základ nie je splnený celý.
// Známka: 90–100 = 1, 75–89 = 2, 50–74 = 3, 30–49 = 4, 0–29 = 5.
// Jednotka vyžaduje celý Základ (3 z 3). Pri týchto váhach to platí samo (bez celého základu je max. 80 b.),
// pravidlo je tu pre prípad, že by sa váhy alebo pásma neskôr zmenili.
// Neodovzdaná lekcia (attempted = false) nemá žiadnu známku (nie automatickú päťku).

export const POINTS = [60, 24, 16];
export const BANDS = [[90, 1], [75, 2], [50, 3], [30, 4], [0, 5]]; // [od koľkých bodov, známka]
export const gradeOf = p => BANDS.find(([min]) => p >= min)[1];

// solved[úroveň] = pole 3 pravdivostných hodnôt pre prípady A, B, C (aspoň jeden pokus prešiel)
export function lessonScore(solved, attempted = true) {
  const n = lv => (solved[lv] || []).filter(Boolean).length;
  let pts = 0;
  for (let lv = 0; lv < POINTS.length; lv++) pts += (POINTS[lv] * n(lv)) / 3;
  pts = Math.round(pts * 10) / 10;
  let grade = attempted ? gradeOf(pts) : null;
  if (grade === 1 && n(0) !== 3) grade = 2;
  return { points: pts, grade };
}
