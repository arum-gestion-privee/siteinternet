// Sur l'adresse provisoire de Cloudflare (….pages.dev), le site ne doit pas être indexé par les moteurs de
// recherche : seul le domaine officiel arumgestionprivee.com le sera, une fois branché.
export async function onRequest({ request, next }) {
  const res = await next();
  if (!new URL(request.url).hostname.endsWith(".pages.dev")) return res;
  const out = new Response(res.body, res);
  out.headers.set("X-Robots-Tag", "noindex, nofollow");
  return out;
}
