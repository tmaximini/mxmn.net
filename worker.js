export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Redirect /sitemap.xml to /sitemap-index.xml
    if (url.pathname === '/sitemap.xml') {
      return Response.redirect(`${url.origin}/sitemap-index.xml`, 301);
    }

    // Redirect legacy solutions pages to home
    if (url.pathname === '/soluciones' || url.pathname === '/soluciones/') {
      return Response.redirect(`${url.origin}/`, 301);
    }
    if (url.pathname === '/en/solutions' || url.pathname === '/en/solutions/') {
      return Response.redirect(`${url.origin}/en/`, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
