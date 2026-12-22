# Ruslan Construction

Публичный сайт — https://ruslan-construction.vercel.app и https://ruslandevkz.github.io/Ruslan-Construction/

Исходники React находятся в папке `source`. Выполните в ней `npm ci` и `npm run build -- --base ./`. Перенесите файлы из `source/dist` в корень сайта, сохранив относительные пути. Корневая статическая сборка обслуживается GitHub Pages и Vercel.

Формы обратного звонка и записи на встречу отправляют JSON на POST /api/leads существующей CRM. Подключение к базе и лимиты запросов обслуживает только сервер CRM. Оба опубликованных адреса отправляют реальные заявки.
