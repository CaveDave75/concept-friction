# Concept Friction

Interactive 3D tool that reveals **harmonies, frictions and surprising connections** between any two concepts.

Enter two seemingly unrelated ideas and explore the hidden bridges between them in a 3D force graph.

## Status: Work in Progress

This is an early prototype. Currently the data is **hardcoded** (demo: "Künstliche Intelligenz" x "Dachdecker"). No live API calls are made yet.

**What works:**
- 3D force graph with color-coded nodes and edges
- Click on nodes/edges for detailed explanations with sources
- Text view with all connections listed
- Export as Markdown or JSON

**What's next:**
- [ ] AI API integration (Claude/Gemini) for live concept analysis with any two terms
- [ ] Web search integration for verified, up-to-date sources
- [ ] Editable input fields
- [ ] More visual polish and interactions

## Run Locally

```bash
npm install
npm run dev
```

## Tech Stack

- React + TypeScript
- 3D Force Graph (Three.js)
- Tailwind CSS
- Vite

## Color Coding

| Color | Meaning |
|-------|---------|
| Blue | Concept A |
| Orange | Concept B |
| Green | Harmony / Synergy |
| Red | Friction / Conflict |
| Yellow | Surprising connection |
