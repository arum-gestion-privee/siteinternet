// arumgestionprivee.com (sans www) → https://www.arumgestionprivee.com, adresse officielle (301, chemin conservé).
// Sur l'adresse provisoire de Cloudflare (….pages.dev), le site ne doit pas être indexé par les moteurs de
// recherche : seul le domaine officiel arumgestionprivee.com le sera, une fois branché.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === "arumgestionprivee.com") {
    url.hostname = "www.arumgestionprivee.com";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  const res = await next();
  if (!url.hostname.endsWith(".pages.dev")) return res;
  const out = new Response(res.body, res);
  out.headers.set("X-Robots-Tag", "noindex, nofollow");
  return out;
}
