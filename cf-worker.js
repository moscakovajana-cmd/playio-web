// Cloudflare Worker pro playio.cz:
// statické soubory obsluhuje Cloudflare přímo, sem dorazí jen adresy,
// které soubor nenajdou. Adresám končícím "/" vrátíme index.html,
// adresám bez lomítka (např. /modrydobrodruh) přidáme lomítko.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.endsWith("/")) {
      url.pathname += "index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (!url.pathname.split("/").pop().includes(".")) {
      url.pathname += "/";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
