# Kanban Board Frontend

A modern, elegant Kanban project management board built with Next.js, React, and Tailwind CSS.

## Features

- 5 Fixed Columns (Backlog, To Do, In Progress, Review, Done)
- Drag and drop cards between columns
- Add new cards to any column
- Delete cards
- Rename columns
- Dummy data pre-loaded
- Responsive design with professional UI
- No persistence (in-memory only)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
npm run build
npm start
```

## Color Scheme

- Accent Yellow: `#ecad0a`
- Primary Blue: `#209dd7`
- Secondary Purple: `#753991`
- Dark Navy: `#032147`
- Gray Text: `#888888`

## Technical Stack

- Next.js 14+ with App Router
- React 18+
- TypeScript
- Tailwind CSS
- Native HTML5 Drag and Drop

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Board.tsx
│   ├── Column.tsx
│   └── Card.tsx
├── lib/
│   ├── types.ts
│   └── dummyData.ts
└── __tests__/
    └── dummyData.test.ts
```

## Notes

- No backend required for MVP
- State is managed locally with React hooks
- All data resets on page refresh
- Uses native HTML5 Drag and Drop API
