# CareerConnect

CareerConnect tracks job applications and career appointments with a React frontend and an Express/MongoDB API.

## Run locally

1. Install dependencies from the repository root and backend:

   ```sh
   npm install
   npm --prefix backend install
   ```

2. Copy `backend/.env.example` to `backend/.env`, then set `MONGO_URI` and a long random `JWT_SECRET`. Keep the JWT secret stable between restarts so existing login tokens remain valid.

3. Start the frontend and API together:

   ```sh
   npm run dev
   ```

   Open the Vite URL shown in the terminal. The frontend proxies `/api` requests to the local API on port 5000. Use `npm run dev:web` or `npm run dev:api` to start only one service.

## Render deployment

The included `render.yaml` deploys the frontend and API together as one web service. Create a Render Blueprint from this repository and select the `frontend-react` branch after the pull request is merged. Provide a MongoDB Atlas connection string for `MONGO_URI`; Render generates `JWT_SECRET` for the first deployment. Do not rotate that secret unless you intend to invalidate existing login tokens.

The service builds the frontend into `docs`, serves it from Express, and uses `/api` on the same origin. Render uses `/` as the frontend base path and checks `/api/health` before marking the service healthy. `CLIENT_ORIGIN` permits the existing GitHub Pages origin for cross-origin requests.

## Separate frontend/API hosting

`VITE_API_URL` is a build-time frontend setting. Its default is `/api` for the combined Render service. When building a separate frontend such as GitHub Pages, set it to the API URL including `/api` (for example, `https://your-render-service.onrender.com/api`) and set the API's `CLIENT_ORIGIN` to the frontend's origin. For GitHub Pages, keep the default `VITE_BASE_PATH` of `/COMP229-Group-Project/`; use `/` for a root-domain host.

## Checks

```sh
npm run lint
npm --prefix backend test
npm run build
```
