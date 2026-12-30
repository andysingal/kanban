# Kanban MVP Setup Instructions

## Overview

The Kanban MVP is a modern Next.js application with a professional, gorgeous UI/UX. All source code is complete and ready to run. This guide explains how to get it running locally.

## Prerequisites

- **Node.js**: v18+ (preferably v20 LTS or higher)
- **npm**: v9+ or **yarn**: v1.22+
- **Git**: For version control

Install from: https://nodejs.org/ or https://formulae.brew.sh/formula/node

## Quick Start

### 1. Install Dependencies

Navigate to the frontend directory and install packages:

```bash
cd frontend
npm install
# or
yarn install
```

**Note**: If you experience network timeouts when installing, try these alternatives:
- Clear npm cache: `npm cache clean --force`
- Use npm with higher timeouts: `npm install --fetch-timeout=600000 --fetch-retry-mintimeout=30000`
- Try yarn: `yarn install`
- Use a different registry: `npm config set registry https://registry.npmjs.org/`

### 2. Start Development Server

```bash
npm run dev
# or
yarn dev
```

The application will start on **http://localhost:3000**

You should see output like:
```
> next dev

  ▲ Next.js 15.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

  ✓ Ready in 2.3s
```

### 3. Open in Browser

Navigate to http://localhost:3000 and you should see:
- A professional Kanban board with 5 columns
- Pre-populated dummy data with sample cards
- Full drag-and-drop functionality

## Features Implemented

✅ **5 Fixed Columns**: Backlog, To Do, In Progress, Review, Done (each can be renamed)
✅ **Card Management**: 
  - Add new cards to any column
  - Delete existing cards
  - View/hide card details
  - Drag cards between columns
✅ **Professional UI/UX**:
  - Custom color scheme (yellow accent, blue primary, purple secondary, dark navy headings)
  - Responsive Tailwind CSS styling
  - Smooth drag-and-drop with native HTML5 API
  - Polished animations and interactions
✅ **Dummy Data**: Pre-populated with realistic sample cards

## Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## Testing

### Unit Tests
```bash
npm test
```

### Integration Tests (Playwright)
```bash
npm run test:e2e
```

**Note**: Playwright tests require the dev server to be running in another terminal.

## Project Structure

```
frontend/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page (renders Board)
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Board.tsx            # Main board orchestrator
│   ├── Column.tsx           # Column component
│   └── Card.tsx             # Card component
├── lib/                     # Utilities
│   ├── types.ts             # TypeScript type definitions
│   └── dummyData.ts         # Dummy data generator
├── __tests__/               # Test files
├── public/                  # Static files
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.js       # Tailwind configuration
└── next.config.js           # Next.js configuration
```

## Color Scheme

The application uses the following custom color palette:

| Color Name | Hex Code | Usage |
|-----------|----------|-------|
| Accent Yellow | `#ecad0a` | Highlights, accent lines |
| Primary Blue | `#209dd7` | Links, key sections |
| Secondary Purple | `#753991` | Submit buttons, important actions |
| Dark Navy | `#032147` | Main headings |
| Gray Text | `#888888` | Supporting text, labels |

These are configured in `tailwind.config.js` and automatically available throughout the app.

## Troubleshooting

### "Cannot find module" errors
- Delete `node_modules/` and `.next/` directories
- Run `npm cache clean --force` 
- Run `npm install` again

### Port 3000 already in use
```bash
# Use a different port
PORT=3001 npm run dev
```

### Styling not showing correctly
- Ensure Tailwind CSS is properly installed: `npm install -D tailwindcss postcss autoprefixer`
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Restart dev server

### Drag-and-drop not working
- Ensure JavaScript is enabled in browser
- Clear browser cache and restart server
- Check browser console for errors (F12)

## Development Tips

### Hot Reload
Changes to React components automatically hot-reload in the browser during development.

### TypeScript
Full TypeScript support is enabled with strict mode. Type definitions are in `lib/types.ts`.

### Styling
Modify styles in `tailwind.config.js` or add component-specific CSS in component files.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Production Build

```bash
npm run build
npm start
```

This creates an optimized production build and starts the production server on http://localhost:3000

## Documentation

- [frontend/README.md](frontend/README.md) - Frontend-specific documentation
- [PLAN.md](PLAN.md) - Project plan and implementation phases
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Support

If you encounter any issues:
1. Check the browser console for error messages (F12)
2. Check the terminal where `npm run dev` is running
3. Ensure all dependencies are installed: `npm install`
4. Try restarting the dev server
5. Clear browser cache and hard refresh

## Next Steps

1. Run `npm install` to install dependencies
2. Run `npm run dev` to start the development server
3. Open http://localhost:3000 in your browser
4. Test all features:
   - Drag cards between columns
   - Create new cards
   - Delete cards
   - Rename columns
   - View/hide card details
5. Build for production when ready: `npm run build && npm start`

---

**MVP Status**: Complete - All features implemented and ready for testing
