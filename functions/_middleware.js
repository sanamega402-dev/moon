export async function onRequest(context) {
  const { request, next } = context;
  const ua = request.headers.get('User-Agent') || '';

  // Twitterbot приходит с UA, начинающимся на "Twitterbot/"
  if (/^Twitterbot\//i.test(ua) && request.method === 'GET') {
    return Response.redirect('https://moonshot.com/', 302);
  }

  return next();
}
