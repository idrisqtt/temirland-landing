# Первая неделя: выполнение

Дата: 13 декабря 2026 года. Все четыре товарные категории имеют одинаковый приоритет.

## Прайс и ассортимент

Владелец подтвердил в чате актуальность цен, длин и состояния труб из прайса
за октябрь 2026 года. Источник `dist/price-data.js` сохранён; новая дата прайса
не выдумана, файл не переименован. Подтверждение владельца не является
независимой проверкой партии. Марки стали, ГОСТ и комплект документов по партиям
пока отдельно не подтверждены; на сайте они подлежат согласованию перед заказом.

## Проверки перед публикацией

- Сборка: `npm run build`.
- Техническая проверка: `python3 scripts/check-seo.py`.
- Результаты проверки URL, canonical, JSON-LD и внутренних ссылок:
  `reports/week-1-local.json`.
- Браузерная проверка главной и четырёх категорий на ширине 390 и 1440 px:
  `reports/week-1-browser-local.json`.

## Публикация

Изменения отправлены в `main`, коммит `3a11f22300778cae58b0dd64d15c2c39650c08d2`.
Vercel подтвердил успешное развёртывание 13 декабря 2026 года в 17:43 по Алматы.
Проверены все 11 страниц sitemap на рабочем домене: HTTP 200, один H1,
canonical, JSON-LD и полное совпадение HTML с локальной сборкой. Также проверены
robots.txt, sitemap.xml, CSS, скачивание прайса, перенаправления и ответ 404.
Результаты: `reports/week-1-production.json`.
Проверка главной и четырёх категорий на рабочем сайте при ширине 390 и 1440 px
также пройдена: `reports/week-1-browser-production.json`. Изображения загрузились,
ошибок JavaScript и выхода страницы за ширину экрана не обнаружено; раскрытие
ответов работает, каталог калькулятора загружен.

Пункт 1 выполнен. Пункт 2 ожидает выгрузку Search Console. В пункте 3 выполнена
проверка доступности и canonical; статус в индексе Google, приём карты и запрос
переобхода ожидают входа владельца. В пункте 4 подтверждена актуальность цен,
длин и состояния; комплект документов по партиям остаётся неподтверждённым.

## Search Console: нужен вход владельца

В этой сессии нет подключённой Search Console и авторизации Google для API.
Поэтому статистика, выбранный Google canonical, статус отправленного sitemap
и факт запроса переобхода не отмечаются как выполненные.

1. Открыть [эффективность](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fwww.truebusiness.online%2F).
   Выбрать «Веб», страну Казахстан и период 15 ноября — 12 декабря 2026 года
   (28 полных календарных дней, включая последние предварительные данные,
   если Search Console их показывает). Записать доступную конечную дату.
   Выгрузить весь отчёт ZIP/Excel с запросами и страницами. Сохранить выбранные
   фильтры. Если последние дни ещё отсутствуют, сдвинуть обе границы одинаково,
   сохранив 28 дней. Сравнивать впоследствии одинаковые периоды и фильтры.
2. Для исходного периода зафиксировать клики, показы, CTR и среднюю позицию.
   Пустые ячейки в `reports/search-console-baseline.csv` означают, что данных
   ещё нет в рабочем проекте; они не означают нулевые показатели.
3. Открыть [карты сайта](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fwww.truebusiness.online%2F), проверить статус
   `https://www.truebusiness.online/sitemap.xml`. Доступность файла HTTP 200
   не подтверждает принятие карты Google. Если карта уже успешно отправлена,
   повторная отправка не обязательна.
4. После публикации открыть по очереди четыре страницы ниже. Записать статус
   индексации, последнюю дату обхода, canonical владельца и canonical Google.
   Выполнить проверку опубликованного URL. Для каждого обновлённого URL один
   раз нажать «Запросить индексирование» и отметить дату. Повторные запросы
   не гарантируют ускорение обхода.

- [truby-elektrosvarnye-almaty](https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fwww.truebusiness.online%2F&id=https%3A%2F%2Fwww.truebusiness.online%2Ftruby-elektrosvarnye-almaty)
- [truby-besshovnye-almaty](https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fwww.truebusiness.online%2F&id=https%3A%2F%2Fwww.truebusiness.online%2Ftruby-besshovnye-almaty)
- [truby-ocinkovannye-almaty](https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fwww.truebusiness.online%2F&id=https%3A%2F%2Fwww.truebusiness.online%2Ftruby-ocinkovannye-almaty)
- [truby-bolshogo-diametra](https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fwww.truebusiness.online%2F&id=https%3A%2F%2Fwww.truebusiness.online%2Ftruby-bolshogo-diametra)

Если ссылки открывают недоступный ресурс, выбрать в Search Console имеющийся
ресурс `truebusiness.online` (доменный или с URL-префиксом) и вставить полный URL
страницы в верхнюю строку проверки вручную. Доступ требует прав владельца
или полного пользователя. Техническая доступность не равна присутствию в индексе.

## Что ещё требуется от владельца

- Экспорт Search Console с фильтрами и выбранным периодом.
- Результаты четырёх проверок URL и факт отправки запросов переобхода.
- Подтверждение комплекта документов по поставляемым партиям либо разрешённые
  к публикации образцы с удалёнными персональными данными.

Источник требований Google:
https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
