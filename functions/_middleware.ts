/* ==========================================================================
   Chacabana Barber Shop — Pages middleware
   Canonical host: https://chacabanabarbershop.com
   Redirects www.chacabanabarbershop.com → apex with a 301 so search engines
   only index one hostname. Everything else (local dev, pages.dev, API) passes
   through untouched.
   ========================================================================== */

export async function onRequest(context: any) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.chacabanabarbershop.com") {
    url.hostname = "chacabanabarbershop.com";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
