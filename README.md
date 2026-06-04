# REG MSU Demo

Angular frontend demo inspired by the REG MSU registration page reference.

## Run

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Run With Docker Compose

```bash
docker compose up --build
```

Open `http://localhost:8080`.

Stop the container:

```bash
docker compose down
```

## UX/UI direction

- Keep the original MSU registration identity: yellow registration accents, dark utility bar, official header, and Thai-first content.
- Reduce visual repetition by turning calendar links into scannable cards with badges and descriptions.
- Add quick actions for common student tasks.
- Add search and responsive navigation for mobile users.
- Keep UX review notes visible in the demo so stakeholders can discuss what to improve next.

## Assets

- Header banner used by the app: `public/assets/img/Screenshot 2026-06-04 153050.png`
- Previous generated PNG draft: `public/assets/img/reg-msu-banner.png`
- SVG fallback/source draft: `public/assets/img/reg-msu-banner.svg`
