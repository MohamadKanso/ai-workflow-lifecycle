# AI Workflow Lifecycle

An open-source visual demo for teaching non-technical business teams how AI workflows actually work.

This project turns the AI workflow lifecycle into an interactive, animated product surface: business intake, context retrieval, model reasoning, tool execution, human review, and measurement. It is designed for client education, recruiter review, and portfolio storytelling around AI engineering.

![AI Workflow Lifecycle concept](public/ai-workflow-concept.png)

## Live Demo

GitHub Pages is configured through the included workflow. After the first deployment finishes:

```text
https://mohamadkanso.github.io/ai-workflow-lifecycle/
```

## Why This Exists

Most AI demos show a chat box. Real business AI workflows are larger than that:

- They start with a business request.
- They retrieve company context before asking a model to respond.
- They use structured prompts and schemas so outputs are useful.
- They call approved tools and APIs when action is needed.
- They keep humans in the loop for judgment-heavy moments.
- They measure results so the workflow improves over time.

This project makes that lifecycle visible for clients, operators, and business stakeholders.

## Features

- Animated AI workflow map with clickable lifecycle nodes
- Stage-specific business explanations, risks, tools, and outputs
- Code lens that maps each visual stage to orchestration logic
- Business translation section for common AI engineering terms
- Outcome cards that explain the value in business language
- Generated visual concept asset included for design provenance
- Responsive layout with reduced-motion support
- GitHub Pages deployment workflow

## Tech Stack

- React
- TypeScript
- Vite
- CSS animations
- SVG workflow visualization
- GitHub Actions for Pages deployment

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```text
src/App.tsx        Interactive workflow data and UI
src/App.css        Visual system, layout, animation, responsiveness
public/            Favicon and generated visual concept asset
.github/workflows  GitHub Pages deployment
```

## Open Source

Released under the MIT License. Use it, fork it, remix it, and adapt it for AI workflow education.
