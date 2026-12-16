import { Card, CardBody } from '@/shared/ui/Card.jsx'
import { ROUTES } from '@/constants/routes.js'

export function Semester2DemoPanel() {
  const base = window.location.origin.replace(/\/$/, '')
  const rows = [
    {
      point: '1 — JWT, blacklist в Redis (3× неверный пароль, 10 мин)',
      urls: [`${base}${ROUTES.login}`],
      api: 'POST /api/v1/auth/signin; Redis: auth:attempts:*, auth:blacklist:*',
    },
    {
      point: '2–3 — кэш Redis (пользователи, справочники, сессии)',
      urls: [
        `${base}${ROUTES.staffUsers}`,
        `${base}${ROUTES.dealerships}`,
        `${base}${ROUTES.models}`,
      ],
      api: 'GET /users, /cities, /dealerships — кэш на бэкенде; см. docs/FRONTEND_API.md',
    },
    {
      point: '4–5 — MongoDB: логи, фильтры, агрегированные отчёты',
      urls: [`${base}${ROUTES.logs}`],
      api: 'GET /api/v1/logs, /logs/reports/*',
    },
    {
      point: '6 — сессии в Redis, pub/sub (инвалидация кэша)',
      urls: [`${base}${ROUTES.login}`],
      api: 'POST /auth/logout; сессия по jti в Redis',
    },
  ]

  return (
    <Card className="mb-8">
      <CardBody>
        <details>
          <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--color-text)' }}>
            Второй семестр — карта демонстрации (URL и API)
          </summary>
          <p
            style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}
          >
            Соответствие пунктов задания страницам приложения (база: <strong>{base}</strong>) и
            ключевым эндпоинтам бэкенда. Контракты —{' '}
            <code style={{ fontSize: '0.8rem' }}>docs/FRONTEND_API.md</code>.
          </p>
          <ul
            style={{
              margin: '1rem 0 0',
              paddingLeft: '1.25rem',
              fontSize: '0.875rem',
              lineHeight: 1.6,
            }}
          >
            {rows.map((r) => (
              <li key={r.point} style={{ marginBottom: '0.75rem' }}>
                <strong>{r.point}</strong>
                <div style={{ marginTop: '0.25rem' }}>
                  UI:{' '}
                  {r.urls.map((u) => (
                    <a key={u} href={u} style={{ display: 'inline-block', marginRight: '0.5rem' }}>
                      {u.replace(base, '') || '/'}
                    </a>
                  ))}
                </div>
                <div style={{ color: 'var(--color-text-muted)', marginTop: '0.15rem' }}>
                  {r.api}
                </div>
              </li>
            ))}
          </ul>
        </details>
      </CardBody>
    </Card>
  )
}
