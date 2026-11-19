# Campus Sport – Frontend (React + Vite)

## Pornire locală

Pornește mai întâi backend-ul (vezi README-ul din `5_minute_craft_backend`), apoi:

```bash
npm install
npm run dev
```

Deschide http://localhost:5173.

- Cont admin (creat automat de backend): `admin@admin.ro` / `admin123`
- Sau creează un cont nou din tab-ul „Înregistrare”.

Frontend-ul vorbește cu backend-ul pe `http://localhost:8000`. Pentru altă adresă, creează un fișier
`.env.local` cu `VITE_API_URL=https://adresa-backend`.

## Ce face fiecare pagină

| Pagină | Ce face | Apeluri către backend |
|---|---|---|
| `/login` | logare și înregistrare | `POST /auth/login`, `POST /auth/register`, `GET /auth/profile` |
| `/booking` | creează sau modifică o rezervare | `GET /facilities`, `POST /reservations`, `PUT /reservations/{id}` |
| `/dashboard` | lista rezervărilor; adminul le vede pe toate și le aprobă/respinge | `GET /reservations`, `PUT /reservations/{id}/status`, `DELETE /reservations/{id}` |

Toate apelurile sunt în `src/services/api.js`; sesiunea (token-ul) e în `src/context/AuthContext.jsx`.

## Stil de cod

Frontend-ul respectă [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript) și
[Airbnb React/JSX Style Guide](https://github.com/airbnb/javascript/tree/master/react), verificate automat cu ESLint
(regulile sunt în `eslint.config.js`).

```bash
npm run lint          # verifică stilul
npx eslint . --fix    # corectează automat formatarea
```
