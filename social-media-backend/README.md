# Social Media Backend

## Description
A **NestJS** based backend for the Social Media application. It provides a RESTful API for user authentication, posts, comments, likes, and real‑time notifications. Built with TypeScript, it follows a modular architecture and includes comprehensive testing.

## Prerequisites
- **Node.js** (>= 18.x)
- **npm** (or **yarn** / **pnpm**) for package management
- **Docker** (optional, for running the database locally)
- A running instance of the database (PostgreSQL recommended) – see the `docker-compose.yml` for a quick start.

## Installation
```bash
# Clone the repository
git clone <repo-url>
cd social-media-backend

# Install dependencies
npm install
```

## Configuration
Create a `.env` file based on the provided `.env.example`:
```dotenv
# Server
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=social_media
```

## Running the Server
### Development
```bash
npm run start:dev
```
The server will start on `http://localhost:3000` with hot‑reloading.

### Production
```bash
npm run build
npm run start:prod
```

## Testing
```bash
# Unit tests
npm run test

# End‑to‑end tests
npm run test:e2e
```
Coverage reports are generated with `npm run test:cov`.

## Linting & Formatting
```bash
npm run lint      # Run ESLint
npm run format    # Run Prettier
```

## Deployment
The application can be containerised using Docker:
```bash
docker compose up --build
```
Or deployed to any Node.js compatible platform (e.g., Heroku, Vercel, AWS Elastic Beanstalk). See the [NestJS Deployment Guide](https://docs.nestjs.com/deployment) for details.

## Resources
- [NestJS Documentation](https://docs.nestjs.com)
- [API Reference](https://docs.nestjs.com/openapi)
- [Community Discord](https://discord.gg/G7Qnnhy)

## License
This project is licensed under the **MIT License** – see the `LICENSE` file for details.
