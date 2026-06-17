# Cum activezi editorul vizual (ca Wix) — ghid pas cu pas

Site-ul tău are acum un editor vizual la adresa **`domeniul-tau.ro/admin`**.
Acolo te loghezi și editezi tot — texte, poze, prețuri — din formulare,
fără fișiere și fără terminal.

Ca să funcționeze, trebuie făcut **o singură dată** un setup. Durează ~30–45 min.
Toate conturile de mai jos sunt **gratuite, fără card, fără abonament**.

După ce termini setup-ul, nu mai atingi niciodată terminalul. Doar intri pe
`/admin`, te loghezi și editezi.

---

## De ce e nevoie de setup
Editorul (Decap CMS) salvează modificările într-un loc unde site-ul tău „trăiește".
Avem nevoie de două lucruri gratuite:
1. **GitHub** — păstrează fișierele site-ului (ca un Google Drive pentru cod).
2. **Netlify** — reconstruiește și publică site-ul automat când salvezi o modificare,
   și se ocupă de login-ul tău în editor.

---

## PASUL 1 — Cont GitHub și încărcarea site-ului
1. Intră pe **github.com** și fă-ți cont gratuit (Sign up).
2. Apasă butonul **+** (dreapta sus) → **New repository**.
3. La „Repository name" scrie: `vocta-studio`. Lasă-l **Public** sau **Private** (oricare).
   Apasă **Create repository**.
4. Pe pagina nouă vei vedea opțiunea **„uploading an existing file"** — apasă pe ea.
5. Trage **tot conținutul** folderului `vocta-studio` (fișierele și folderele dinăuntru)
   în fereastra de upload. Așteaptă să se încarce, apoi **Commit changes**.

> Sfat: nu încărca folderul `node_modules` dacă există — nu e nevoie de el.

---

## PASUL 2 — Cont Netlify și conectarea site-ului
1. Intră pe **netlify.com** → **Sign up** → alege **„Sign up with GitHub"**
   (cel mai simplu, leagă conturile automat).
2. Apasă **Add new site** → **Import an existing project** → **GitHub**.
3. Alege repository-ul `vocta-studio`.
4. La setări de build, completează:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Apasă **Deploy site**. În 1–2 minute site-ul tău e online la o adresă de tip
   `nume-aleatoriu.netlify.app`. (Domeniul tău real îl legi mai târziu — vezi PASUL 5.)

---

## PASUL 3 — Activează login-ul pentru editor (Identity + Git Gateway)
Asta permite editorului să te logheze și să salveze.
1. În Netlify, pe site-ul tău: **Site configuration** → **Identity** → **Enable Identity**.
2. Tot la **Identity** → **Registration**: setează pe **Invite only**
   (ca să nu se poată înregistra străini).
3. Coboară la **Services → Git Gateway** → **Enable Git Gateway**.
4. Mergi la tab-ul **Identity** (sus) → **Invite users** → scrie **emailul tău** → trimite.
5. Verifică-ți emailul, acceptă invitația și **setează-ți o parolă**.

---

## PASUL 4 — Intră în editor
1. Deschide **`adresa-ta.netlify.app/admin`** (sau `domeniul-tau.ro/admin` după PASUL 5).
2. Loghează-te cu emailul și parola setate la PASUL 3.
3. Gata — vezi toate secțiunile: Date studio, Spațiile studioului, Servicii,
   Portofoliu, Tarife. Editezi, apeși **Publish**, iar site-ul se actualizează singur
   în ~1 minut.

---

## PASUL 5 (opțional) — Pune domeniul tău real
1. În Netlify: **Domain management** → **Add a domain** → scrie `voctastudio.ro`.
2. Urmează instrucțiunile de a schimba DNS-ul la furnizorul domeniului
   (Netlify îți arată exact ce să pui).
3. **Important pentru SEO:** după ce domeniul e activ, deschide `astro.config.mjs`
   și schimbă linia `site:` în `https://voctastudio.ro`, apoi încarcă modificarea
   pe GitHub (sau editeaz-o direct pe github.com → fișierul → creion → Commit).

---

## Întrebări frecvente

**Trebuie să plătesc ceva?**
Nu. GitHub și Netlify au planuri gratuite generoase, suficiente pentru un site ca ăsta.
Fără card, fără abonament.

**Mai am nevoie de terminal după setup?**
Nu. Doar intri pe `/admin` și editezi din browser.

**Pozele?**
În editor, la câmpul „Imagine", apeși și încarci poza direct. Se salvează automat.

**E „self-hosted"?**
E găzduit gratuit pe Netlify, conectat la GitHub-ul tău. Tu deții tot codul și
conținutul; nu ești blocat într-o platformă închisă ca Wix — poți muta site-ul
oricând pe alt server.
