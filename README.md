# playio-web

Web playio.cz (Cloudflare Workers, statické soubory).

- `/` – titulní stránka Playio
- `/modrydobrodruh/` – rozcestník hry Modrý dobrodruh
  - `/modrydobrodruh/karty/` – výprava s kartami (verze 2.1)
  - `/modrydobrodruh/skakacka/` – akční skákačka (verze 4)

Nasazení: Cloudflare Workers Builds z větve `main` (`npx wrangler deploy`).
