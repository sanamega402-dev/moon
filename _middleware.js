export async function onRequest({ request }) {
  const ua = request.headers.get('User-Agent') || '';
  
  // Проверяем Twitter-бота
  if (/Twitterbot/i.test(ua)) {
    try {
      // Забираем HTML с moonshot.com
      const response = await fetch('https://moonshot.com');
      
      if (response.ok) {
        const html = await response.text();
        
        // Отдаем этот HTML с правильными заголовками
        return new Response(html, {
          headers: { 
            'Content-Type': 'text/html; charset=utf-8',
            // Важно: кэшируем ответ, чтобы бот видел стабильный контент
            'Cache-Control': 'public, max-age=3600' 
          }
        });
      }
    } catch (e) {
      console.error(e);
    }
  }

  // Если это не бот — отдаем обычный сайт
  return await next();
}
