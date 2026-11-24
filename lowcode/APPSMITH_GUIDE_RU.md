# Low-code версия в Appsmith: пошаговая инструкция (~30–40 мин)

**Почему Appsmith:** у него бесплатное облако (app.appsmith.com), без карты. В нём есть визуальные виджеты, JS-выражения, публикация по ссылке, экспорт приложения в JSON и подключение к Git.
**Ничего не покупай.** Хватит бесплатного плана.

> ⏱ Засекай время отдельно: setup (регистрация и создание проекта), implementation, debugging, testing. Эти цифры нужны для матрицы сравнения.

## 1. Setup
1. Открой https://app.appsmith.com и зарегистрируйся (Google или e-mail).
2. Нажми **Create new → Application** и назови его `Smart Campus Room Checker (low-code)`.

## 2. Виджеты (вкладка UI, перетащи на холст)
Имя виджета меняется кликом по его названию в правой панели. **Имена должны совпадать точно.**

| Виджет | Имя | Настройки |
|---|---|---|
| Text | — | Текст: `Room Availability Checker — B-204 (fictional)` |
| Datepicker | `StartPicker` | Label `Start time`. Date format с временем, например `YYYY-MM-DD HH:mm`. Включи **Show time picker / Time precision: minute**. Default date — очисти |
| Input | `DurationInput` | Label `Duration (minutes, 1–120)`. Data type **Number**. Default value `60` |
| Switch | `BlockedSwitch` | Label `Room is blocked (maintenance)`. Default **off** |
| Button | `CheckButton` | Label `Check availability` |
| Text | `DecisionText` | Text: `{{appsmith.store.result?.decision ?? "—"}}`, крупный шрифт |
| Text | `MessageText` | Text: `{{appsmith.store.result?.message ?? "Pick a time and press Check"}}` |
| Text | `ReasonText` | Text: `{{appsmith.store.result ? "Reason code: " + appsmith.store.result.reason : ""}}` |
| Table | `BookingsTable` | Table data: `{{Checker.bookings}}`. Выключи **Allow adding/editing rows** (только чтение) |

**Не включай** HTML-режим у Text-виджетов: это защита от XSS.
Для цвета `DecisionText` (необязательно): Text color → `{{appsmith.store.result?.available ? "#1f8a4c" : "#c0392b"}}`.

## 3. Логика (JS Object)
1. Слева **Queries/JS → + New → JS Object**.
2. Переименуй его в `Checker`.
3. Удали шаблон и вставь целиком содержимое файла `appsmith/JSObject_Checker.js`.
4. У `CheckButton` → **onClick** → переключи на JS (`JS`) → `{{Checker.check()}}`.

## 4. Прогони 8 тестов (в режиме Preview или после Deploy)
| # | Start time | Duration | Blocked | Ожидается |
|---|---|---|---|---|
| T1 | 2026-12-01 13:30 | 60 | off | Available / AVAILABLE |
| T2 | 2026-12-01 09:30 | 30 | off | Unavailable / OVERLAP (BK-1) |
| T3 | 2026-12-01 13:30 | 60 | **on** | Unavailable / ROOM_BLOCKED |
| T4 | 2026-12-01 13:30 | 0 | off | Invalid input / INVALID_DURATION |
| T5 | 2026-12-01 13:30 | 121 | off | Invalid input / INVALID_DURATION |
| T6 | 2026-11-20 10:00 | 60 | off | Invalid input / START_IN_PAST |
| T7 | 2026-12-01 10:30 | 90 | off | Available / AVAILABLE |
| T8 | после T1–T7 посмотри таблицу | — | — | Всё те же 3 брони BK-1..BK-3 без изменений |

📸 На каждый тест сделай скриншот: видны поля ввода и результат.
Если Datepicker не пропускает прошлую дату (T6), поставь у него Min date пустым. Если всё равно не даёт выбрать, запиши это как наблюдение: «platform blocks past date in UI».

## 5. Публикация и экспорт
1. **Deploy** (справа вверху). Скопируй ссылку на опубликованное приложение.
2. Чтобы открыть по ссылке без логина: **Share → Make application public**. Включай только потому, что данные вымышленные. В security checklist отметь это как риск.
3. Экспорт: на главной странице Appsmith → **⋯ у приложения → Export**. Получишь `.json`. Положи его в репозиторий в `lowcode/appsmith/export/`.
   Перед коммитом открой JSON и проверь, что в нём нет ключей и токенов. Их там быть не должно: внешних подключений нет.

## 6. Что записать для отчёта
- Время по 4 этапам.
- Сколько тестов прошло из 8.
- Что платформа не смогла или что пришлось делать JS-кодом. Честно: вся логика сделана в JS Object, визуально только UI.
- Как в Appsmith делается версия: Git-подключение есть, но требует настройки, поэтому по умолчанию остаётся export JSON.
