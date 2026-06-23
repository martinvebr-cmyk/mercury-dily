MERCURY DÍLY — appka k nasazení (Vebr Marine)
==============================================

CO TO JE
PWA (webová appka) — hledání dílů, prohlížeč motorů s výkresy + díly + ceny (100% ceník),
košík objednávek. Funguje na iPhonu, Macu i Androidu, dá se „přidat na plochu".

OBSAH BALÍKU (vše jsou statické soubory — žádný server/databáze netřeba)
  index.html        – hledání dílů
  motory.html       – výběr motoru (kategorie)
  engine.html       – prohlížeč motoru (výkres + díly + košík)
  data.json         – ceník (43 580 dílů)
  manifest.json, icon.svg, sw.js – PWA + offline
  engine/           – 395 modelů (model.json + zmenšené výkresy .png)

NASAZENÍ NA GITHUB PAGES (jako „Kuba mluví")
  Repo je už připravené (git init + commit hotov, větev main, .nojekyll).
  1) Na github.com vytvoř NOVÝ prázdný repozitář, např.:  mercury-dily
     (bez README, bez .gitignore — necháš prázdný)
  2) V terminálu:
       cd "/Users/martinvebr/Desktop/VebrMarine.cz/MercuryApp"
       git remote add origin https://github.com/martinvebr-cmyk/mercury-dily.git
       git push -u origin main
     (HTTPS push vyžaduje GitHub Personal Access Token místo hesla,
      nebo použij appku GitHub Desktop – jednodušší.)
  3) GitHub → repo → Settings → Pages → Source: „Deploy from a branch"
     → větev: main, složka: / (root) → Save
  4) Za pár minut poběží:  https://martinvebr-cmyk.github.io/mercury-dily/
  Pozn.: web má ~2,2 GB (nad doporučením Pages 1 GB) — obvykle funguje, ale
  GitHub může poslat upozornění. Když by to vadilo, dej vědět – zmenším výkresy víc.

JINÉ MOŽNOSTI NAHRÁNÍ
  A) Vlastní webhosting (DOPORUČENO – zvládne 67 tis. souborů):
     - přes FTP nahraj CELOU složku do podsložky, např.  vebrmarine.cz/mercury/
     - otevři https://vebrmarine.cz/mercury/
  B) Netlify Drop (netlify.com/drop): přetáhni složku → dostaneš HTTPS adresu zdarma.
     (Pozor: hodně souborů, nahrávání chvíli trvá.)

DŮLEŽITÉ
  - Musí běžet přes HTTPS (kvůli PWA/offline). Hosting to obvykle má.
  - Na iPhonu: Safari → Sdílet → „Přidat na plochu" → appka jako ikona.
  - Cesty jsou relativní, takže funguje v jakékoli podsložce.

AKTUALIZACE
  Při doplnění modelů/dílů stačí nahrát změněné soubory a v sw.js zvednout číslo verze
  (CACHE="mercury-dily-vX"), aby se klientům načetla nová data.
