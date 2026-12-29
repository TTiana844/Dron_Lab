# Dron Lab

Interaktívne cvičenia z dronových show (odbor 2567 multimédiá). Žiak v prehliadači upravuje show v simulátore, odovzdá ju a dostane semafor a krátky komentár trénera. Architektúra je rovnaká ako v Insta360_Lab (Vercel + Upstash).

## Súbory
| Súbor | Čo robí |
|---|---|
| `index.html` | žiacka aj učiteľská stránka — **negeneruje sa ručne**, pozri Zostavenie. Učiteľ sa prihlási cez veľké biele tlačidlo **Učiteľský prehľad** v hlavičke (adresa `…/#ucitel`) |
| `src/index.template.html` | zdroj stránky |
| `build.mjs` | zloží `index.html` zo šablóny a z `api/_dron.js` |
| `api/_dron.js` | výpočet simulátorov a semaforu (rovnaký kód beží na serveri aj v prehliadači) |
| `api/_grade.js` | jedna známka za lekciu z vážených bodov: Základ 60, Výzva 24, Expert 16 (pozri Známkovanie) |
| `api/evaluate.js` | odovzdanie: server prepočíta semafor z parametrov, doplní AI komentár, uloží každý pokus |
| `api/mine.js` | „Moje odovzdania“ pre žiaka (bez známok), len po zadaní osobného PIN-u |
| `api/_pin.js`, `api/_guard.js` | osobný PIN žiaka (hash so soľou, zámok po 5 chybách), limity odovzdaní, odhalenie pokusu o ovplyvnenie AI |
| `api/teacher.js` | učiteľ: triedy, tabuľka lekcia × úroveň, ručná známka |
| `api/config.js`, `api/_db.js` | kód triedy a zoznam mien, Upstash (projekt `dron`) |
| `test/` | automatické testy |

## Známkovanie
Jedna známka za lekciu. Každá úroveň má 3 prípady (A, B, C) a body sa v nej delia rovnomerne.

| Úroveň | Body spolu | Za jeden prípad |
|---|---:|---:|
| Základ | 60 | 20 |
| ⭐ Výzva | 24 | 8 |
| ⭐⭐ Expert | 16 | 5,3 |

Úrovne sa počítajú samostatne, takže náročnejšie úlohy majú váhu aj pri neúplnom základe.

| Body | Známka |
|---|---|
| 90 – 100 | 1 |
| 75 – 89 | 2 |
| 50 – 74 | 3 |
| 30 – 49 | 4 |
| 0 – 29 | 5 |

Jednotka vyžaduje celý Základ (3 z 3). Neodovzdaná lekcia nemá žiadnu známku (nie automatickú päťku). Učiteľ môže známku ručne upraviť. Čísla sú v `api/_grade.js`.

## PIN a bezpečnosť
- Žiak sa prihlási kódom triedy, menom a **osobným PIN-om** (4 číslice). PIN vytvára učiteľ: Učiteľský prehľad → **PIN-y žiakov** → *Vytvoriť chýbajúce PIN-y* → *Vytlačiť lístky*. PIN platí vo všetkých projektoch so spoločnou databázou. V databáze je len hash.
- Bez PIN-u sa nedá odovzdať ani zobraziť „Moje odovzdania“. 5 nesprávnych pokusov = zámok na 5 minút.
- Odovzdáva vždy prihlásený žiak (odovzdanie sa započíta celému tímu).
- Server skladá prompt, model aj limity; známku počíta server z parametrov, nie AI.
- Poznámka žiaka, ktorá obsahuje pokyn pre AI, sa AI neposiela a pokus sa označí 🚩 v učiteľskom prehľade.
- Limity: 40 odovzdaní na žiaka za 5 minút, 600 požiadaviek na IP za 5 minút.

## Zostavenie
Po každej zmene `api/_dron.js` alebo `src/index.template.html` spusti `node build.mjs` a nahraj nový `index.html`.

## Premenné vo Verceli
`ANTHROPIC_API_KEY`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `TEACHER_PASSWORD`, `PIN_SALT` (dlhý náhodný text, rovnaký ako v ostatných projektoch so spoločnou databázou, neskôr ho nemeň); voliteľne `EVAL_MODEL` (predvolene Haiku 4.5) a `ANTHROPIC_WORKSPACE_ID`.

## Testy
`node test/test.mjs`, `node test/handler.test.mjs`, `node test/teacher.test.mjs`, `node test/mine.test.mjs` (alebo všetky naraz: `for t in test handler teacher mine; do node test/$t*.mjs; done`)

`node test/test.mjs` a ostatné testy bežia bez pripojenia (napodobenina databázy a AI).
