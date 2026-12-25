export async function onRequest(context) {
  const { request, next } = context;
  const ua = request.headers.get('User-Agent') || '';

  // ловим и "Twitterbot/1.0", и "...compatible; Twitterbot/1.0..."
  if (/Twitterbot/i.test(ua) && request.method === 'GET') {
    return Response.redirect('https://moonshot.com/', 302);
  }

  return next();
}
