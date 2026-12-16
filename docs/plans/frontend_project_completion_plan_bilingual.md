# Auto Dealer System Frontend — план завершения / Completion Plan

Документ описывает завершение клиентской части после стабилизации backend-контракта. Приоритет проекта остаётся на работе с данными, поэтому frontend должен быть полным и удобным для демонстрации, но не требует отдельного масштабного редизайна.

This document describes completion of the client application after the backend contract is stable. Data handling remains the project priority, so the frontend must be complete and demo-friendly without requiring a separate large-scale redesign.

---

# Русская версия

## 1. Итоговая цель

Frontend считается завершённым, когда пользователь и сотрудник дилерского центра могут пройти основные сценарии без Swagger и ручного изменения данных, а интерфейс:

- использует сгенерированный OpenAPI-клиент;
- корректно обрабатывает загрузку, пустые данные, ошибки и повторные запросы;
- разделяет публичные, клиентские и служебные маршруты;
- поддерживает новые платежные, сервисные и складские операции;
- адаптивен и доступен с клавиатуры;
- покрыт component-, integration- и end-to-end-тестами;
- собирается и запускается через Docker.

## 2. Текущая точка

Уже реализованы React 19, Vite, React Router, TanStack Query, Axios, Zustand, React Hook Form, Zod, маршрутизация, JWT-аутентификация, защищённые маршруты, страницы каталога, моделей, дилерских центров, аккаунта, заказов, избранного, тест-драйвов, индивидуальных заказов, пользователей, служебных заказов и логов.

OpenAPI-клиент генерируется скриптом, но автоматическое покрытие пока ограничено несколькими тестами утилит и базового UI. Новые backend-контуры истории, платежей, сервиса и запчастей ещё не представлены полноценными пользовательскими сценариями.

## 3. Приоритеты

- **P0 — обязательное завершение:** синхронизация API, авторизация, существующие сценарии, обработка состояний, тесты и production build.
- **P1 — полноценная демонстрация:** история, платежи, сервис, рабочее место сотрудника и склад.
- **P2 — усиление проекта:** расширенные отчёты, оптимистические обновления и дополнительная визуализация.

## 4. План реализации

### FE-01. Зафиксировать frontend-контракт — P0

**Работы**

- генерировать клиент только из актуального backend OpenAPI;
- запретить ручное дублирование URL и типов для сгенерированных операций;
- сформировать слой feature-сервисов над generated client;
- нормализовать ошибки API в одном месте;
- определить query keys и правила инвалидации для каждого ресурса;
- добавить CI-проверку, что generated client не устарел.

**Готово, когда**

- `npm run generate:api` не создаёт неожиданный diff;
- frontend не вызывает несуществующие endpoints;
- несовместимое изменение backend обнаруживается до runtime.

### FE-02. Завершить каркас приложения и навигацию — P0

**Работы**

- проверить все публичные, клиентские и staff-маршруты;
- добавить пункты навигации для сервиса и новых staff-разделов;
- обеспечить корректные 401, 403, 404 и route error fallback;
- сохранять целевой URL при перенаправлении на вход;
- проверить lazy loading и error boundaries;
- убрать недоступные действия из интерфейса без подмены серверной проверки прав.

**Готово, когда**

- каждую страницу можно открыть прямой ссылкой и после перезагрузки;
- пользователь возвращается на исходный маршрут после входа;
- customer не видит и не открывает staff-функции.

### FE-03. Завершить публичный каталог — P0

**Работы**

- каталог автомобилей с фильтрами, сортировкой и пагинацией;
- карточка автомобиля с моделью, дилерским центром и медиа;
- страницы моделей и дилерских центров;
- синхронизация фильтров с URL;
- skeleton/loading, empty state и retry;
- защита от повторных запросов при быстром изменении фильтров.

**Готово, когда**

- фильтр можно отправить ссылкой другому пользователю;
- пагинация не загружает весь набор данных;
- ошибка одного запроса не ломает приложение целиком.

### FE-04. Завершить клиентский аккаунт — P0

**Работы**

- профиль клиента и управление адресами;
- список обычных и индивидуальных заказов;
- история статусов заказа;
- избранное;
- заявки на тест-драйв и их история;
- отмена только в разрешённых backend состояниях;
- единый формат дат, денег и статусов.

**Готово, когда**

- клиент видит только собственные данные;
- mutation инвалидирует нужные запросы без полной перезагрузки;
- неизвестный статус отображается безопасно, а не ломает страницу.

### FE-05. Добавить платежный сценарий — P1

**Работы**

- показать сумму заказа, оплачено и остаток;
- реализовать форму регистрации допустимого метода оплаты;
- передавать `Idempotency-Key` для создания платежа;
- блокировать повторную отправку формы во время mutation;
- показывать историю и статус платежей;
- не собирать и не хранить данные банковской карты.

**Готово, когда**

- повторный клик не создаёт второй платёж;
- обновлённые данные заказа появляются без ручного refresh;
- ошибки оплаты имеют понятное пользовательское сообщение.

### FE-06. Добавить сервисный сценарий клиента — P1

**Работы**

- каталог сервисных работ;
- выбор автомобиля и дилерского центра;
- форма даты, времени и комментария;
- список записей клиента и текущий статус;
- просмотр заказ-наряда и выполненных работ;
- отмена или изменение только при разрешённом статусе.

**Готово, когда**

- проходит сценарий `создать запись → увидеть подтверждение → открыть заказ-наряд`;
- дата и время валидируются на клиенте и сервере;
- повтор запроса безопасен.

### FE-07. Завершить рабочее место сотрудника — P1

**Разделы**

- пользователи и клиенты;
- обычные и индивидуальные заказы;
- тест-драйвы;
- сервисные записи и заказ-наряды;
- запчасти и остатки;
- дефицитные позиции;
- аудит и технические логи для разрешённых ролей.

**Работы**

- таблицы с серверной пагинацией и фильтрами;
- формы смены статуса с допустимыми действиями;
- назначение сотрудника на заказ-наряд;
- добавление работ и резервирование запчастей;
- подтверждение опасных действий;
- понятное отображение конфликтов 409 и ошибок валидации 422.

**Готово, когда**

- сотрудник выполняет основной демонстрационный процесс без SQL и Swagger;
- интерфейс обновляется после мутации;
- права проверяются и UI, и backend.

### FE-08. Унифицировать состояние данных — P0

**Работы**

- серверное состояние хранить в TanStack Query;
- Zustand использовать только для локального UI и сессии, где это оправдано;
- определить `staleTime`, retry и cache invalidation по типам данных;
- отменять устаревшие запросы;
- не дублировать один ресурс одновременно в Query cache и Zustand;
- централизовать toast и обработку ошибок.

**Готово, когда**

- после mutation нет устаревших списков;
- навигация не создаёт лишний шторм запросов;
- бизнес-данные имеют один источник истины.

### FE-09. Усилить формы и валидацию — P0

**Работы**

- React Hook Form + Zod для всех изменяющих операций;
- общие компоненты полей, ошибок и submit-состояний;
- отображение field-level ошибок backend;
- защита от двойной отправки;
- доступные labels, descriptions и focus на первой ошибке;
- предупреждение о несохранённых данных там, где потеря существенна.

**Готово, когда**

- неверные данные не отправляются;
- серверная ошибка привязывается к соответствующему полю;
- формы полностью управляются с клавиатуры.

### FE-10. Завершить адаптивность и доступность — P0

**Работы**

- проверить основные ширины mobile, tablet и desktop;
- обеспечить видимый focus;
- проверить контраст, labels, landmarks и порядок заголовков;
- добавить доступные названия иконкам и кнопкам;
- сделать таблицы staff-раздела пригодными для узких экранов;
- проверить модальные окна, focus trap и возврат фокуса.

**Готово, когда**

- критические сценарии работают на мобильной и desktop ширине;
- нет блокирующих accessibility-ошибок;
- клавиатурная навигация не теряет фокус.

### FE-11. Расширить автоматические тесты — P0

**Component tests**

- формы и Zod-валидация;
- loading, empty, success и error states;
- protected/staff routes;
- таблицы, пагинация и фильтры;
- повторная отправка и disabled state.

**Integration tests**

- вход и восстановление сессии;
- каталог → автомобиль → избранное;
- заказ → история → платёж;
- запись в сервис;
- staff-изменение статуса;
- обработка 401, 403, 409, 422 и 500.

**End-to-end tests**

- регистрация и вход;
- поиск автомобиля и создание клиентской операции;
- полный сервисный сценарий;
- staff-сценарий заказа и склада;
- прямой переход и перезагрузка защищённого маршрута.

**Готово, когда**

- критические сценарии проверяются против тестового backend;
- тесты не зависят от порядка запуска;
- исправленная UI-ошибка получает регрессионный тест.

### FE-12. Подготовить production build и защиту — P0

**Работы**

- проверить production env и API base URL;
- собрать статические файлы Vite;
- проверить nginx fallback для client-side routing;
- добавить health-check контейнера;
- убрать console errors и предупреждения React;
- описать запуск и демонстрационные аккаунты без публикации паролей;
- подготовить сценарий защиты с клиентским и staff-потоком.

**Готово, когда**

- приложение работает из production Docker image;
- прямой URL SPA не возвращает 404 от nginx;
- в консоли нет необработанных ошибок;
- демонстрация повторяется на чистом стенде.

## 5. Зависимости от backend

| Frontend-функция | Backend-зависимость |
|---|---|
| Адреса клиента | API `customer_addresses` и RBAC владельца |
| История автомобиля | API price/status history с пагинацией |
| Платежи | API `order_payments` и идемпотентность |
| Сервис клиента | service catalog, appointments, service orders |
| Staff-сервис | переходы статусов и назначение сотрудника |
| Склад | parts inventory, row-locking и отчёт дефицита |
| Автообновление контрактов | актуальный `docs/openapi.json` |

Frontend-задача не считается заблокированной целиком, если backend endpoint ещё не готов: допускаются типизированные MSW/mock handlers для UI-разработки, но Definition of Done требует проверки с реальным backend.

## 6. Рекомендуемый порядок

`FE-01 → FE-02/FE-08 → FE-03/FE-04 → FE-09 → FE-11 → FE-05/FE-06/FE-07 → FE-10 → FE-12`

`FE-05`, `FE-06` и `FE-07` начинаются после стабилизации соответствующих OpenAPI-контрактов.

## 7. Команды итоговой проверки

```bash
npm ci
npm run generate:api
npm run format:check
npm run lint
npm run test
npm run build
docker build -t auto-dealer-frontend .
```

Дополнительно выполняются browser E2E-тесты против тестового backend и ручная визуальная проверка mobile/tablet/desktop. Успешная сборка не заменяет проверку реальных пользовательских сценариев.

## 8. Frontend Definition of Done

- [ ] Generated API client соответствует актуальному OpenAPI.
- [ ] Публичные, customer и staff-маршруты работают после прямого перехода и refresh.
- [ ] Каталог, аккаунт, заказы, платежи, тест-драйвы и сервис доступны через UI.
- [ ] Staff может управлять заказами, сервисом и складом без SQL/Swagger.
- [ ] Loading, empty, error и retry состояния реализованы для всех основных запросов.
- [ ] Формы валидируются и защищены от двойной отправки.
- [ ] Интерфейс адаптивен и доступен с клавиатуры.
- [ ] Component-, integration- и E2E-тесты критических сценариев проходят.
- [ ] `format:check`, lint, test и production build проходят.
- [ ] Docker image и nginx routing проверены на чистом стенде.
- [ ] Документация и сценарий защиты соответствуют реальному UI.

---

# English version

## 1. Final objective

The frontend is complete when customers and dealership staff can execute the core workflows without Swagger or manual data changes, and the application:

- consumes a generated OpenAPI client;
- handles loading, empty, error, and retry states consistently;
- separates public, customer, and staff routes;
- supports the new payment, service, and inventory operations;
- is responsive and keyboard accessible;
- is covered by component, integration, and end-to-end tests;
- builds and runs through Docker.

## 2. Current position

The project already uses React 19, Vite, React Router, TanStack Query, Axios, Zustand, React Hook Form, and Zod. It includes routing, JWT authentication, protected routes, and pages for catalog data, models, dealerships, account information, orders, favorites, test drives, custom orders, users, staff orders, and logs.

An OpenAPI client can be generated, but automated coverage is currently limited to a few utility and base UI tests. The new history, payment, service, and parts domains are not yet represented as complete user journeys.

## 3. Priorities

- **P0 — required completion:** API synchronization, authentication, existing journeys, state handling, tests, and production build.
- **P1 — complete demonstration:** histories, payments, service operations, staff workspace, and inventory.
- **P2 — project strengthening:** advanced reports, optimistic updates, and additional visualization.

## 4. Implementation plan

### FE-01. Freeze the frontend contract — P0

- Generate the client only from the current backend OpenAPI document.
- Avoid manual duplication of generated operation URLs and types.
- Keep feature services as a stable wrapper over the generated client.
- Normalize API errors centrally.
- Define query keys and invalidation rules per resource.
- Add a CI check for stale generated output.

**Done when:** `npm run generate:api` produces no unexpected diff, the frontend calls no missing endpoint, and breaking backend changes fail before runtime.

### FE-02. Complete the application shell and navigation — P0

- Verify public, customer, and staff routes.
- Add navigation for service and staff domains.
- Handle 401, 403, 404, and route-level failures.
- Preserve the requested location through login.
- Verify lazy loading and error boundaries.
- Hide unauthorized UI actions without replacing server-side authorization.

**Done when:** every page survives direct navigation and refresh, users return to the requested route after login, and customers cannot access staff functions.

### FE-03. Complete the public catalog — P0

- Add vehicle filters, sorting, and server-side pagination.
- Complete vehicle, model, and dealership details.
- Synchronize filters with the URL.
- Add loading skeletons, empty states, and retry.
- Cancel stale requests during rapid filter changes.

**Done when:** catalog URLs are shareable, pagination never loads the whole dataset, and one request failure does not crash the application.

### FE-04. Complete the customer account — P0

- Add profile and address management.
- Show standard and custom orders with status history.
- Complete favorites and test-drive journeys.
- Allow cancellation only in backend-approved states.
- Standardize date, money, and status formatting.

**Done when:** customers see only their own data, mutations invalidate the correct queries, and unknown status values fail safely.

### FE-05. Add the payment journey — P1

- Display total, paid amount, and outstanding balance.
- Add a form for supported payment methods.
- Send an `Idempotency-Key` with payment creation.
- Disable repeat submission during the mutation.
- Show payment history and status.
- Never collect or persist bank-card credentials.

**Done when:** repeated clicks do not create duplicate payments, order data refreshes automatically, and failures produce actionable messages.

### FE-06. Add the customer service journey — P1

- Display the service catalog.
- Let the customer choose a vehicle, dealership, date, and time.
- Show appointment status and related service-order details.
- Allow modification or cancellation only in valid states.
- Make retries safe.

**Done when:** the `create appointment → confirmation → service order` journey works end to end and validation is enforced on both client and server.

### FE-07. Complete the staff workspace — P1

- Cover users, customers, standard/custom orders, test drives, service appointments, service orders, parts, inventory, low-stock reporting, and authorized audit views.
- Use server-side filtering and pagination.
- Provide valid status actions, employee assignment, work items, and parts reservation.
- Confirm destructive actions.
- Render 409 conflicts and 422 validation errors clearly.

**Done when:** staff can complete the main demonstration workflow without SQL or Swagger, mutations refresh the UI, and both UI and backend enforce permissions.

### FE-08. Unify data state — P0

- Keep server state in TanStack Query.
- Use Zustand only for justified session or local UI state.
- Define `staleTime`, retry, and invalidation by resource type.
- Cancel obsolete requests.
- Do not keep the same resource in both Query cache and Zustand.
- Centralize toasts and error handling.

**Done when:** mutations do not leave stale lists, navigation does not cause a request storm, and each business resource has one source of truth.

### FE-09. Strengthen forms and validation — P0

- Use React Hook Form and Zod for every mutation form.
- Share field, error, and submit-state components.
- Map backend field errors to the correct input.
- Prevent double submission.
- Add accessible labels, descriptions, and first-error focus.
- Warn about meaningful unsaved work.

**Done when:** invalid data is not sent, backend validation appears at field level, and forms work entirely from the keyboard.

### FE-10. Complete responsive and accessible behavior — P0

- Verify mobile, tablet, and desktop layouts.
- Keep focus visible and heading structure valid.
- Verify contrast, landmarks, labels, and accessible icon names.
- Make staff tables usable on narrow screens.
- Verify dialogs, focus trapping, and focus restoration.

**Done when:** critical flows work at mobile and desktop widths, no blocking accessibility issue remains, and keyboard navigation never loses focus.

### FE-11. Expand automated testing — P0

- Component-test forms, validation, states, routes, filters, pagination, and disabled submissions.
- Integration-test authentication, catalog/favorites, orders/payments, service booking, staff changes, and 401/403/409/422/500 handling.
- End-to-end test registration/login, catalog/customer operations, service flow, staff order/inventory work, and protected-route refresh.

**Done when:** critical flows run against a test backend, tests are order-independent, and corrected UI defects have regression coverage.

### FE-12. Prepare production build and defense — P0

- Verify production environment configuration and API base URL.
- Build Vite assets and verify nginx SPA fallback.
- Add a container health check.
- Remove console errors and React warnings.
- Document startup and demonstration accounts without publishing passwords.
- Prepare one customer and one staff defense scenario.

**Done when:** the production image works, direct SPA URLs do not return nginx 404, the console is clean, and the demo repeats on a clean environment.

## 5. Backend dependencies

| Frontend capability | Backend dependency |
|---|---|
| Customer addresses | `customer_addresses` API and owner RBAC |
| Vehicle history | Paginated price/status history API |
| Payments | `order_payments` API and idempotency |
| Customer service | Service catalog, appointments, and service orders |
| Staff service workspace | Status transitions and employee assignment |
| Inventory | Parts inventory, safe row locking, and low-stock report |
| Contract synchronization | Current `docs/openapi.json` |

A frontend task may use typed MSW/mock handlers while an endpoint is under development, but Definition of Done requires verification against the real backend.

## 6. Recommended order

`FE-01 → FE-02/FE-08 → FE-03/FE-04 → FE-09 → FE-11 → FE-05/FE-06/FE-07 → FE-10 → FE-12`

`FE-05`, `FE-06`, and `FE-07` begin after the corresponding OpenAPI contracts are stable.

## 7. Final verification commands

```bash
npm ci
npm run generate:api
npm run format:check
npm run lint
npm run test
npm run build
docker build -t auto-dealer-frontend .
```

Browser E2E tests against the test backend and manual mobile/tablet/desktop visual review are also required. A successful build does not replace real workflow verification.

## 8. Frontend Definition of Done

- [ ] The generated API client matches the current OpenAPI contract.
- [ ] Public, customer, and staff routes work after direct navigation and refresh.
- [ ] Catalog, account, orders, payments, test drives, and service flows are available in the UI.
- [ ] Staff can manage orders, service operations, and inventory without SQL or Swagger.
- [ ] Loading, empty, error, and retry states exist for every major request.
- [ ] Forms are validated and protected from duplicate submission.
- [ ] The UI is responsive and keyboard accessible.
- [ ] Critical component, integration, and E2E tests pass.
- [ ] Formatting, lint, tests, and production build pass.
- [ ] The Docker image and nginx routing work in a clean environment.
- [ ] Documentation and the defense script match the implemented UI.
