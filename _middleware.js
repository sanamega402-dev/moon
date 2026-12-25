export async function onRequest({ request, next }) {
  const ua = request.headers.get('User-Agent') || '';
  
  // Проверяем, является ли запрос от Twitter-бота
  if (/Twitterbot/i.test(ua)) {
    try {
      // Запрашиваем контент moonshot.com на стороне сервера
      const response = await fetch('https://moonshot.com');
      
      // Если ответ успешный, возвращаем HTML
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
      // Если moonshot недоступен — редирект
      return new Response(null, {
        status: 301,
        headers: { 'Location': 'https://moonshot.com' }
      });
    }
  }

  // Если это обычный пользователь — отдаем основной сайт
  return next();
}
