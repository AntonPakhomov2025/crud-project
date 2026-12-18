# CRUD: заметки (ra16-homeworks, lifecycle-http/crud)

## Запуск

1. Бэкенд (порт 7070):

```
cd backend
npm install
npm start
```

> Официальный бэкенд задания лежит в репозитории ra16-homeworks
> (lifecycle-http/crud/backend). Папка backend здесь — запасной вариант
> с тем же контрактом API. В работу сдаётся только фронтенд.

2. Фронтенд (во втором терминале):

```
cd notes-frontend
npm install
npm run dev
```

Открыть http://localhost:5173

## Что реализовано по условию

- Первоначальная загрузка списка — GET http://localhost:7070/notes в useEffect
- Добавление — POST с телом { id: 0, content: "..." } и заголовком Content-Type: application/json
- Удаление — DELETE http://localhost:7070/notes/{id}
- После каждой операции список перезапрашивается
- Кнопка «Обновить» (зелёные стрелочки) рядом с заголовком
