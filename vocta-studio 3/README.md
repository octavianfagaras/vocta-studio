# VOCTA STUDIO — Site (Astro, self-hosted)

Site rapid, optimizat SEO pentru „studio foto București", fără abonamente.
Tot conținutul se editează din fișiere text simple.

## Pornire locală
```bash
npm install      # prima dată
npm run dev      # http://localhost:4321
npm run build    # generează site-ul în /dist
```

## Unde editezi conținutul (CMS-ul tău)
Totul e în `src/content/`:

- **Date studio** → `studio/info.json` — nume, slogan, intro, locație, email,
  telefon, Instagram și blocurile de **facilități** (blackout, parcare, lift, rampă).
- **Spațiile studioului** → `spaces/*.md` — un fișier per zonă (zona neagră, living 1,
  living 2, cyc wall, machiaj). Editezi titlu, descriere, `dimensions` și `cover`.
- **Servicii** → `services/*.md` — `video.md` și `fotografie.md`.
- **Portofoliu** → `portfolio/*.md` — un fișier per proiect. `category` trebuie să fie:
  Comercial | Evenimente | Portret | Produs. `featured: true` îl pune pe prima pagină.
- **Tarife** → `pricing/studio.json`, `pricing/video.json`, `pricing/foto.json`.
  Studio are prețuri reale. La video/foto înlocuiește „de la 0 €" cu prețurile tale.

## Imagini → public/images/
Înlocuiește `space-1.jpg … space-5.jpg` (zonele) și `project-1.jpg …` (portofoliu)
cu pozele tale reale. Recomandat: JPG/WebP comprimat.

## Înainte de publicare
În `astro.config.mjs` schimbă `site:` cu domeniul tău real (pentru SEO corect),
apoi actualizează linia `Sitemap:` din `public/robots.txt`.

## Publicare (self-hosted)
`npm run build` → folderul `/dist` conține HTML simplu. Îl urci pe serverul tău.

## SEO inclus
- Titlu/descriere per pagină, canonical, Open Graph + Twitter
- Date structurate ProfessionalService (schema.org)
- Sitemap automat + robots.txt
- Limbă `ro`, HTML static = încărcare rapidă

---

## Editare vizuală (ca Wix) — NOU
Site-ul are acum un editor vizual la `/admin`. Poți edita tot din browser,
fără fișiere și fără terminal. Vezi ghidul complet pas cu pas în **GHID-EDITOR.md**.

Pe scurt: încarci site-ul pe GitHub (gratuit) → îl conectezi la Netlify (gratuit) →
activezi Identity + Git Gateway → te loghezi la `/admin` și editezi. Setup unic ~30 min,
după care nu mai atingi terminalul.
