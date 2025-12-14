# Indian Election Trends Dashboard

## Project Overview
A full-stack web application for visualizing Indian election trends from 1990-2025. Built with React + Vite frontend and Node.js + Express backend. Features include interactive charts, swing analysis, and multi-level filtering.

## Recent Changes
- December 14, 2025: Initial project setup with complete dashboard implementation

## Project Architecture

### Directory Structure
```
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Filters.jsx, IndiaMap.jsx
│   │   ├── pages/           # Overview, StateDashboard, ConstituencyTrends, SwingAnalysis
│   │   ├── hooks/           # useElectionData.js - data fetching hooks
│   │   ├── utils/           # partyColors.js - party color mappings
│   │   ├── App.jsx          # Main app with tabs and dark mode
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Tailwind CSS styles
│   ├── vite.config.js       # Vite config with proxy to backend
│   └── tailwind.config.js   # Tailwind configuration
├── server/
│   ├── data/
│   │   └── elections.js     # Mock data + swing calculation logic
│   └── index.js             # Express API server
└── package.json             # Root config with concurrently scripts
```

### Key Components

**Frontend Pages:**
- `Overview.jsx` - Dashboard with summary cards, bar/pie charts, turnout trends
- `StateDashboard.jsx` - State-level analysis with constituency table
- `ConstituencyTrends.jsx` - Historical trend view per constituency
- `SwingAnalysis.jsx` - Swing constituency/state detection and visualization

**Backend APIs:**
- `/api/elections` - Filtered election data
- `/api/overview` - Dashboard summary
- `/api/swing-constituencies` - Swing analysis results
- `/api/swing-states` - State volatility analysis

### Data Model
Elections follow this schema:
```javascript
{
  id, year, electionType, state, constituency,
  winningParty, voteShare, runnerUp, margin, voterTurnout
}
```

### Swing Logic (in server/data/elections.js)
- **Swing Constituency**: Party changed ≥2 times OR margin <5% in ≥2 elections
- **Swing State**: Different ruling party in consecutive elections

## Development Commands

```bash
npm run dev          # Start both frontend and backend
npm run server       # Start backend only (port 3001)
npm run client       # Start frontend only (port 5000)
npm run build        # Build frontend for production
```

## User Preferences
- Modern, clean UI with Tailwind CSS
- Dark mode support
- Mobile-responsive design
- Interactive charts with Recharts

## Configuration Notes
- Frontend runs on port 5000 (public-facing)
- Backend API runs on port 3001
- Vite proxies `/api/*` requests to backend
- Cache-Control headers disabled for development

## Tech Stack
- React 18, Vite 5, Tailwind CSS 3, Recharts
- Node.js, Express
- Concurrently for development
