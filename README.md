# REG MSU Demo

Angular frontend demo for a Mahasarakham University registration service page.

## Requirements

- Node.js LTS, or Docker Desktop
- npm is included with Node.js

## Run Locally

Install dependencies:

```bash
npm install
```

Start the Angular dev server:

```bash
npm start
```

Open:

```text
http://localhost:4200
```

## Run With Docker Compose

Use this option when you want the project to run the same way on another machine without worrying about Node versions.

Build and start:

```bash
docker compose up --build
```

Open:

```text
http://localhost:8080
```

Stop:

```bash
docker compose down
```

## Build

```bash
npm run build
```

The production build is generated in:

```text
dist/regmsudemo/browser
```

## Project Notes

- Main app shell: `src/app/app.*`
- Home page component: `src/app/components/home-page`
- Resource tabs component: `src/app/components/resource-tabs`
- Login page component: `src/app/components/login-page`
- Registration page component: `src/app/components/registration-page`
- Header banner: `public/assets/img/Screenshot 2026-06-04 153050.png`
