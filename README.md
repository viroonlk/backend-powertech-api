# hybrid-powertech-api

Standalone Node.js + Express + MySQL backend for the Hybrid Powertech website.
Runs independently from the React (Vite) frontend.

## Folder structure

```
hybrid-powertech-api/
├── config/
│   └── db.js              # MySQL connection pool
├── controllers/
│   └── apiController.js   # Business logic
├── routes/
│   └── apiRoutes.js       # Route definitions
├── schema.sql             # Database + tables
├── server.js              # Express entry point
├── .env.example
└── package.json
```

## Setup

```bash
cd hybrid-powertech-api
npm install
# or explicitly:
# npm install express mysql2 cors dotenv
# npm install --save-dev nodemon

cp .env.example .env      # then edit DB credentials

# create database + tables
mysql -u root -p < schema.sql

# start server
node server.js
# or:  npm run dev
```

Server listens on `http://localhost:5000` and accepts CORS requests from
`http://localhost:5173` (Vite dev server).

## Endpoints

### `POST /api/leads`
```json
{
  "name": "สมชาย ใจดี",
  "phone": "0812345678",
  "line_id": "@somchai",
  "monthly_bill": 5000,
  "usage_time": "day"
}
```

### `POST /api/calculate`
```json
{ "monthly_bill": 6000 }
```
Returns:
```json
{
  "success": true,
  "data": {
    "monthly_bill": 6000,
    "recommended_system": "Size M (5kW)",
    "estimated_saving": 4200
  }
}
```

Sizing rules:
- `<= 4000` → **Size S (3kW)**
- `> 4000` and `<= 8000` → **Size M (5kW)**
- `> 8000` → **Size L (10kW)**
