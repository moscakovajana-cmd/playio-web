# playio-web

Web playio.cz (Cloudflare Workers, statické soubory).

- `/` – titulní stránka Playio
- `/modrydobrodruh/` – rozcestník hry Modrý dobrodruh
  - `/modrydobrodruh/karty/` – výprava s kartami (verze 2.1)
  - `/modrydobrodruh/skakacka/` – akční skákačka (verze 4)
    - `hra.js` – ovládání, fyzika, menu a prvních 6 úrovní
    - `svety.js` – 64 biomů: barvy, skládání tratí (`PLAY`, `SECT`), dekorace, počasí
- `/assets/` – knihovna three.js r128 a písma (hostované u nás, nic z cizích serverů)

Bezpečnostní hlavičky jsou na dvou místech a mají zůstat stejné: `_headers` (soubory)
a `cf-worker.js` (stránky). CSP povoluje skripty jen z vlastní domény, takže
JavaScript patří do souborů `.js`, ne přímo do HTML.

Nasazení: Cloudflare Workers Builds z větve `main` (`npx wrangler deploy`).
