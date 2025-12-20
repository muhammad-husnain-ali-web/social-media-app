# Social Media Application

## Overview
The **Social Media** application is a full‑stack project consisting of a NestJS backend (`social-media-backend`) and a Next.js frontend (`social-media-frontend`). The backend provides a RESTful API for user authentication, posts, comments, likes, and real‑time notifications. The frontend offers a responsive UI for interacting with these features.

## Repository Structure
```
/social media
├─ social-media-backend   # NestJS API server
├─ social-media-frontend  # Next.js client application
└─ README.md              # This file – top‑level overview
```

## Getting Started
### Prerequisites
- **Node.js** (>= 18.x)
- **npm**, **yarn**, or **pnpm**
- **Docker** (optional, for the database)


# Backend setup
cd social-media-backend
npm install
# copy .env.example → .env and adjust as needed

# Frontend setup
cd ../social-media-frontend
npm install
# copy .env.example → .env if needed
```

## Running the Application
### Backend (development)
```bash
cd social-media-backend
npm run start:dev
```
The API will be available at `http://localhost:3000`.

### Frontend (development)
```bash
cd social-media-frontend
npm run dev
```
Visit `http://localhost:3000` in your browser to view the UI (the frontend proxies API requests to the backend).

## Production Build & Deployment
1. **Backend** – build and start with `npm run build && npm run start:prod` or containerise via Docker (`docker compose up --build`).
2. **Frontend** – `npm run build && npm start` or deploy to Vercel/Netlify.
   See the individual `README.md` files in each sub‑project for detailed deployment instructions.

## Testing
- Backend unit & e2e tests: `npm run test` / `npm run test:e2e`
- Frontend tests (Jest): `npm run test`

## License
Both sub‑projects are licensed under the MIT License. See the `LICENSE` file in each directory for details.

## Resources
- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Project GitHub Repository](https://github.com/your-org/social-media)
