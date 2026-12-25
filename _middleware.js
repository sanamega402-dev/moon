export async function onRequest({ request, next }) {
  const ua = request.headers.get('User-Agent') || '';
  
  // Если это Twitter-бот
  if (/Twitterbot/i.test(ua)) {
    try {
      // Серверный запрос к moonshot.com
      const response = await fetch('https://moonshot.com');
      
      if (response.ok) {
        const html = await response.text();
        return new Response(html, {
          headers: { 
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=3600'
          }
        });
      }
    } catch (e) {
      return new Response(null, {
        status: 301,
        headers: { 'Location': 'https://moonshot.com' }
      });
    }
  }

  // Для остальных — отдаем файлы из папки public
  return next();
}
