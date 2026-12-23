// Cloudflare Worker pro playio.cz:
// statické soubory obsluhuje Cloudflare přímo (hlavičky viz soubor _headers),
// sem dorazí jen adresy, které soubor nenajdou. Adresám končícím "/" vrátíme
// index.html, adresám bez lomítka (např. /modrydobrodruh) přidáme lomítko.

// Bezpečnostní hlavičky pro stránky, které vrací tento Worker.
// Drž je shodné se souborem _headers.
const SECURITY = {
  "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' data: blob:; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Strict-Transport-Security": "max-age=15552000",
  "Cross-Origin-Opener-Policy": "same-origin",
};

function secure(response) {
  const res = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY)) res.headers.set(name, value);
  return res;
}

export default {
  async fetch(request, env) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return secure(new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } }));
    }
    const url = new URL(request.url);
    if (url.pathname.endsWith("/")) {
      url.pathname += "index.html";
      return secure(await env.ASSETS.fetch(new Request(url, request)));
    }
    if (!url.pathname.split("/").pop().includes(".")) {
      url.pathname += "/";
      return secure(Response.redirect(url.toString(), 301));
    }
    return secure(await env.ASSETS.fetch(request));
  },
};
