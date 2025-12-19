# Social Media Frontend

## Description
A **Next.js** based frontend for the Social Media application. It provides a responsive UI for user authentication, feed browsing, posting, commenting, and real‑time notifications. Built with React, TypeScript, and modern CSS, it follows a component‑driven architecture.

## Prerequisites
- **Node.js** (>= 18.x)
- **npm**, **yarn**, or **pnpm** for package management

## Installation
```bash
# Clone the repository
git clone <repo-url>
cd social-media-frontend

# Install dependencies
npm install
```

## Development
```bash
npm run dev
```
The development server starts at `http://localhost:3000`. The app supports hot‑reloading; edit files under the `app/` directory to see changes instantly.

## Building for Production
```bash
npm run build
npm start
```
The production build outputs static files to the `.next` directory and serves them with optimal performance.

## Linting & Formatting
```bash
npm run lint      # Run ESLint
npm run format    # Run Prettier
```

## Testing
```bash
npm run test      # Run Jest tests
npm run test:e2e  # End‑to‑end tests (if configured)
```

## Deployment
You can deploy the app to Vercel, Netlify, or any platform that supports Node.js. For Vercel:
```bash
vercel
```
Refer to the [Next.js Deployment Documentation](https://nextjs.org/docs/deployment) for other options.

## Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://reactjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## License
This project is licensed under the **MIT License** – see the `LICENSE` file for details.
