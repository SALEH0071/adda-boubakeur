# Boubakeur Adda — Portfolio

Cyberpunk-themed personal portfolio for **Boubakeur Adda**, a Web Application Penetration Tester with 8+ years of experience in cybersecurity. 82+ vulnerabilities responsibly disclosed across international platforms. Creator of the minimoch digital currency and its full-stack platform.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** [React 19](https://react.dev/) + [Tailwind CSS 4](https://tailwindcss.com/)
- **Language:** TypeScript
- **Fonts:** Anton (display), Roboto (body), JetBrains Mono (code)
- **Animations:** Custom Reveal components, Matrix rain effect

## Features

- Hero section with glitch/scanline cyberpunk aesthetics
- Matrix-style digital rain background
- Animated skill bars and stats counters
- Experience, Education, Arsenal (tools), Trophies and Projects sections
- Fully responsive layout
- SEO-optimized metadata

## Getting Started

```bash
# 1. Install dependencies
bun install
# or: npm install

# 2. Run the development server
bun run dev
# or: npm run dev

# 3. Open your browser
# http://localhost:3000
```

## Build for Production

```bash
bun run build
bun run start
# or: npm run build && npm run start
```

## Project Structure

```
portfolio/
├── public/               # Static assets (portrait, icons)
├── src/
│   ├── app/              # App Router pages, layout, global styles
│   └── components/       # UI components (Hero, About, Experience, ...)
├── next.config.ts
├── package.json
└── tsconfig.json
```

## License

MIT License — see [LICENSE](LICENSE).
