# AgriVision AI Frontend

## Goal
Build the complete frontend-only agricultural decision-support prototype described in the uploaded brief. Keep all demo results clearly labeled, avoid implying real AI analysis, and make the service layer straightforward to connect to a separate FastAPI backend later.

## User-facing experience
- Create a branded landing page and a shared, responsive application shell with desktop sidebar and mobile navigation.
- Implement Dashboard, Scan Crop, dynamic Results, Detection History, Recommendations, Environment, and Farmer Profile pages with functional links and route-specific page metadata.
- Deliver the core scan flow: JPG/PNG selection or camera capture, drag-and-drop, validation, preview/removal, short analysis progress, demo result, and saving the scan to local prototype history.
- Make history searchable, filterable and sortable; make profile edits and settings interactive; include demo dashboard charts, simulated environment trends, risk alerts, recommendations, and clear safety notices.
- Provide loading, empty, error, and prototype/demo states where relevant; avoid pesticide dosage advice.

## Technical approach
- Use the existing TanStack Start, React, TypeScript, Tailwind v4, shadcn-compatible tokens, Lucide icons, and Recharts setup; do not change frameworks or add unnecessary dependencies.
- Add centralized domain types and an API service interface/configuration using `VITE_API_BASE_URL`, with a separate mock service for current demo behavior. Components call services, not mock fixtures directly.
- Keep scan history and profile in browser storage through the prototype service only; no backend, AI model, or real image upload is in scope.
- Use semantic design tokens for a polished agricultural-green and warm-neutral visual system, accessible controls, responsive layouts, and restrained motion.
- Record the service/storage architecture rule in `AGENTS.md`.

## Validation
- Verify route metadata and route links, the build log, and the main crop-scan-to-results-to-history journey; check desktop and mobile presentation where possible.
