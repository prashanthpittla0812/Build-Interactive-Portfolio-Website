# Prashanth Pittla: Portfolio

A static portfolio site built with React, Vite, Three.js (React Three Fiber), GSAP and Lenis. It needs no server, database or API key, and it can be hosted free on GitHub Pages or any static host.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Edit the content

- Text, dates, links and skills: `frontend/src/app/content.ts`
- Chat topics and keywords: `frontend/src/app/assistant.ts`
- Resume: replace `frontend/src/imports/prashanth-pittla-resume.pdf`, keeping the filename
- Photo: replace `frontend/src/imports/profile.jpg` (portrait, 4:5)
- Page sections: `frontend/src/app/sections/`
- 3D scene: `frontend/src/app/components/HeroScene.tsx`
- Colours, fonts and spacing: `frontend/src/styles/portfolio.css`

The chat matches keywords and answers from `content.ts` in the visitor's browser. It does not use an AI model.

## Contact form

By default the form opens the visitor's email app with the message filled in, so it works on static hosting. To store messages in the FastAPI backend instead, build with `VITE_API_URL=https://your-backend`.

## Other pages

`/login` and `/admin` are earlier pages that are not linked from the site. They need an authentication API that the current backend does not provide.

## Publish on GitHub Pages

1. In the GitHub repository, open Settings > Pages and set Source to **GitHub Actions**.
2. Push to `main`. `.github/workflows/deploy.yml` builds and publishes the site.

## Backend (optional, not used by the site)

`backend/` has a FastAPI service with chat (through a local Ollama model) and contact endpoints. `backend/legacy/` holds older voice, login and RAG code that is not connected.

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # macOS/Linux: source venv/bin/activate
pip install fastapi uvicorn httpx pydantic-settings sqlalchemy psycopg2-binary
uvicorn main:app --reload --port 8001
```
