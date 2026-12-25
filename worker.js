export default {
  async fetch(request, env, ctx) {
    const ua = request.headers.get('User-Agent') || '';
    
    // Проверяем, является ли запрос от Twitter-бота
    const isTwitterBot = /Twitterbot/i.test(ua);
    
    if (isTwitterBot) {
      // Вариант 1: Редирект на moonshot.com
      return new Response(null, {
        status: 301,
        headers: { 
          'Location': 'https://moonshot.com',
          'Cache-Control': 'no-cache'
        }
      });
      
      // Вариант 2 (если нужен контент, а не редирект):
      /*
      try {
        const response = await fetch('https://moonshot.com');
        const html = await response.text();
        return new Response(html, {
          headers: { 
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=3600'
          }
        });
      } catch (e) {
        return new Response('Error', { status: 500 });
      }
      */
    }
    
    // Для обычных пользователей — отдаём оригинальный сайт
    return fetch(request);
  }
}