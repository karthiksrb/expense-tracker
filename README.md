# Expense Tracker Pro — PHP + React

Track income and expenses, categories, and monthly spending.

## Stack
- React 18 + Vite
- PHP 8 REST API with PDO prepared statements
- MySQL
- Axios

## Requirements
PHP 8.1+ (PDO MySQL enabled), MySQL 8+, Node.js 18+.

## Run locally
1. Import `backend/database/schema.sql` into MySQL.
2. Start the PHP API from the `backend` folder. In PowerShell:

```powershell
$env:DB_HOST="127.0.0.1"
$env:DB_NAME="expense_tracker"
$env:DB_USER="root"
$env:DB_PASS=""
php -S localhost:8000 -t public
```

3. In another terminal:

```bash
cd frontend
npm install
npm run dev
```

4. Open http://localhost:5173.

## API
- `GET /` — list records
- `GET /?id=1` — get one record
- `POST /` — create
- `PUT /?id=1` — update
- `DELETE /?id=1` — delete

This is a working CRUD portfolio MVP. For production, add authentication and authorization, stricter validation, configurable CORS, rate limiting, logging, and secure deployment settings. Never commit real credentials.
