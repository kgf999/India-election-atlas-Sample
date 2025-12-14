# Indian Election Trends Dashboard

A comprehensive web application for visualizing Indian election trends across Lok Sabha and State Assembly constituencies from 1990 to 2025.

## Features

### Core Functionality
- **Overview Dashboard**: Total seats, leading party, voter turnout, party distribution charts
- **State Dashboard**: State-wise election analysis with constituency breakdown
- **Constituency Trends**: Historical performance view for individual constituencies
- **Swing Analysis**: Detection and visualization of swing constituencies and states

### Data Visualizations
- Bar charts for seats by party
- Line charts for vote share and turnout trends
- Pie charts for party distribution
- Stacked area charts for year-wise performance
- Interactive tables with sortable columns
- State-wise dominance map

### Filters & Controls
- Election Type: Lok Sabha / State Assembly
- State selection
- Constituency selection
- Year range (1990-2025)
- Party filter

### Additional Features
- Dark mode toggle
- Mobile-responsive design
- Interactive charts with hover tooltips

## Swing Detection Logic

### Swing Constituency
A constituency is classified as a **swing constituency** if:
1. The winning party changed **2 or more times** across elections, OR
2. The margin of victory was **below 5%** in **2 or more elections**

### Swing State
A state is classified as a **swing state** if:
- Different ruling party in consecutive elections

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components (Filters, IndiaMap)
│   │   ├── pages/          # Page components (Overview, StateDashboard, etc.)
│   │   ├── hooks/          # Custom React hooks for data fetching
│   │   ├── utils/          # Utility functions (party colors)
│   │   └── App.jsx         # Main application component
│   └── package.json
├── server/                 # Node.js backend
│   ├── data/
│   │   └── elections.js    # Mock election data and swing calculations
│   └── index.js            # Express API server
└── package.json            # Root package configuration
```

## Adding Real Election Data

The application is designed to easily integrate real election data. To add real data:

### 1. Data Model Structure

Each election record should follow this schema:

```javascript
{
  id: Number,           // Unique identifier
  year: Number,         // Election year (e.g., 2019)
  electionType: String, // "Lok Sabha" or "Assembly"
  state: String,        // State code (e.g., "UP", "MH")
  constituency: String, // Constituency name
  winningParty: String, // Party code (e.g., "BJP", "INC")
  voteShare: Number,    // Winner's vote share percentage
  runnerUp: String,     // Runner-up party code
  margin: Number,       // Victory margin percentage
  voterTurnout: Number  // Voter turnout percentage
}
```

### 2. Update Data Files

1. Open `server/data/elections.js`
2. Add new states to the `states` array
3. Add new constituencies to the `constituencies` array
4. Add new parties to the `parties` array (with colors)
5. Add election records to the `elections` array

### 3. Data Sources

You can obtain real election data from:
- Election Commission of India (ECI): https://eci.gov.in
- Open election data repositories
- Lok Sabha/Vidhan Sabha official websites

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- Recharts for data visualizations
- Lucide React for icons

### Backend
- Node.js with Express
- RESTful API architecture
- In-memory data storage (easily extensible to PostgreSQL)

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/elections` | Get elections with filters |
| `GET /api/states` | Get all states |
| `GET /api/constituencies` | Get constituencies (optionally by state) |
| `GET /api/parties` | Get all parties |
| `GET /api/overview` | Get dashboard overview data |
| `GET /api/state-summary/:state` | Get state summary |
| `GET /api/constituency-trend/:constituency` | Get constituency historical trend |
| `GET /api/swing-constituencies` | Get swing constituencies |
| `GET /api/swing-states` | Get swing states |
| `GET /api/years` | Get available years |

## Development

### Prerequisites
- Node.js 18+ 
- npm

### Running Locally

```bash
# Install dependencies
npm install
cd client && npm install

# Start development servers
npm run dev
```

This starts:
- Backend API server on port 3001
- Frontend dev server on port 5000

### Building for Production

```bash
npm run build
npm start
```

## Current Mock Data

The application includes mock data for demonstration:

**States:**
- Uttar Pradesh (UP)
- Maharashtra (MH)

**Constituencies:**
- Varanasi, Lucknow, Amethi (UP)
- Mumbai North, Pune (MH)

**Election Years:**
- Lok Sabha: 1991, 1996, 1998, 1999, 2004, 2009, 2014, 2019, 2024
- Assembly: Various years from 1993-2024

## License

MIT License - Feel free to use and modify for your projects.
