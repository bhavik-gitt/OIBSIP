# FornoStack

Oasis Infobyte · Web Development and Designing · Level 3, Task 1
**Pizza Delivery Full-Stack Application**

## Start locally on Windows

Extract the ZIP into an empty folder named WebDev-L3-FornoStack inside your OIBSIP checkout. Open that folder in VS Code. Use Node.js 24 and npm. Run these commands once from the project root.

```powershell
npm ci
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:5173. Expect React running, Express online and MongoDB setup optional. Ctrl+C stops both services. For later sessions run only `npm run dev`. Use `npm run api` or `npm run web` to run just one service.

| Directory | Responsibility |
| --- | --- |
| frontend/src | React pages, shared components, API calls and styles |
| backend/src | Express routes, HTTP controllers, services and database configuration |
| backend/tests | API tests with simulated database responses |
| docs | [Requirements](docs/requirements.md) and [architecture](docs/architecture.md) |
| screenshots | Demo evidence for the final submission |

## Enable MongoDB

Start MongoDB locally on port 27017 or prepare an Atlas development database. From the project folder, run `Copy-Item backend/.env.example backend/.env` once if the file is absent. For Atlas, replace MONGODB_URI in backend/.env with your development URI including the database name. Restart the API. Never commit credentials or put secrets in the client.

| Check | Expected result |
| --- | --- |
| GET /api/health | 200 when Express is running |
| GET /api/ready | 200 after a successful MongoDB ping, 503 if unconfigured or unavailable |

If the API is offline, check port 4000 and the API terminal. If only the database fails, check the URI, database service and Atlas network access. No payment or mail keys are needed in Phase 1.

## Git workflow

From the OIBSIP repository, commit the reviewed starter on main. Create develop from main and feature/auth from develop if they do not already exist. Open feature pull requests into develop and merge tested milestones into main. Start with customer registration and verification tests.
