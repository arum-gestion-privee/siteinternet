// Point d'entrée Cloudflare Workers (déploiement « npx wrangler deploy », voir wrangler.jsonc).
// Reprend exactement le comportement des fonctions Cloudflare Pages du dossier functions/ :
// formulaires /api/*, redirection sans www → www, non-indexation des adresses provisoires.
import * as contact from "../functions/api/contact.js";
import * as candidature from "../functions/api/candidature.js";
import * as actualites from "../functions/api/actualites.js";

const API = { "/api/contact": contact, "/api/candidature": candidature, "/api/actualites": actualites };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "arumgestionprivee.com") {
      url.hostname = "www.arumgestionprivee.com";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    const api = API[url.pathname.replace(/\/$/, "")];
    if (api) {
      if (request.method !== "POST") return new Response("Méthode non autorisée", { status: 405, headers: { Allow: "POST" } });
      return api.onRequestPost({ request, env });
    }
    const res = await env.ASSETS.fetch(request);
    if (!/\.(workers|pages)\.dev$/.test(url.hostname)) return res;
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    return out;
  },
};
