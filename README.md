# Punsh Studio

Лендинг клиента (собран самой студией: конверт, три сценария). Размещён на GitHub Pages без изменений.
Предыдущая версия (taste-skill, pinned-poster, конструктор цен) сохранена в истории git: коммит a9594dd.
Заявки: форма отправляет их в Worker lead-relay (ref LGKYQLXNPA) и дальше в Telegram-бот, клиент сама подключила в config.js (06.11.2026).

## SEO-версия (26.11.2026)
Репозиторий и github.io: копия закрыта от индексации (noindex, robots.txt Disallow). Канонический адрес: https://пунш-серия.пуншсерия.рф/ (на её хостинге REG.RU).
Сборка для хостинга: `node tools/build-prod.js` создаёт dist/ (noindex снят с главной, политики и согласия; боевые robots.txt и sitemap.xml). Готовый архив: release/punsh_seo_site.zip.
Метрика: впишите номер счётчика в YM_ID в cookie.js. Реквизиты оператора (ИНН): privacy.html и consent.html.
