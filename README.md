# Native App

MVP-ul web pentru [Native](https://andreicret.github.io/Native/): privești o conversație scurtă, exersezi, apoi o porți chiar tu.

Deciziile de produs și justificările pentru Milestone 7 sunt în [docs/M7.md](docs/M7.md).

## Pornire

```bash
pnpm install
pnpm dev
```

`pnpm test` verifică logica și conținutul lecțiilor, iar `pnpm build` generează site-ul static în `dist/`.

## Structură

- `src/content/`: lecțiile, câte un fișier pe limbă. O lecție nouă înseamnă un obiect nou în listă; testele îi verifică automat conținutul.
- `src/components/`: playerul, exercițiile, conversația și raportul.
- `src/lib/`: progresul (localStorage), verificarea răspunsurilor, vocea și evenimentele.
- `src/pages/`: ecranele.

## Publicare

`.github/workflows/pages.yml` testează și construiește fiecare push și publică branch-ul `mvp` pe GitHub Pages. O singură dată: **Settings → Pages → Source: GitHub Actions**. Dacă `mvp` nu este branch-ul implicit, permite-l și în **Settings → Environments → github-pages**.

## Date

Nu există conturi sau server. Progresul rămâne în browser. Versiunea publicată trimite date în proiectul PostHog al landing page-ului, configurat în `.env.production`; `pnpm dev` nu trimite nimic. Evenimentele aplicației au `app = native-app`:

- evenimentele de utilizare pleacă doar cu acordul persoanei;
- formularul de păreri se trimite doar la apăsarea butonului;
- numele și răspunsurile din conversație nu se trimit niciodată.
