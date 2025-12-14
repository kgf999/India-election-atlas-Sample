const express = require('express');
const cors = require('cors');
const path = require('path');
const electionData = require('./data/elections.js');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

const { elections, states, constituencies, parties, calculateSwingConstituencies, calculateSwingStates } = electionData;

app.get('/api/elections', (req, res) => {
  const { electionType, state, constituency, startYear, endYear, party } = req.query;
  
  let filtered = [...elections];
  
  if (electionType) {
    filtered = filtered.filter(e => e.electionType === electionType);
  }
  if (state) {
    filtered = filtered.filter(e => e.state === state);
  }
  if (constituency) {
    filtered = filtered.filter(e => e.constituency === constituency);
  }
  if (startYear) {
    filtered = filtered.filter(e => e.year >= parseInt(startYear));
  }
  if (endYear) {
    filtered = filtered.filter(e => e.year <= parseInt(endYear));
  }
  if (party) {
    filtered = filtered.filter(e => e.winningParty === party);
  }
  
  res.json(filtered);
});

app.get('/api/states', (req, res) => {
  res.json(states);
});

app.get('/api/constituencies', (req, res) => {
  const { state } = req.query;
  if (state) {
    res.json(constituencies.filter(c => c.state === state));
  } else {
    res.json(constituencies);
  }
});

app.get('/api/parties', (req, res) => {
  res.json(parties);
});

app.get('/api/state-summary/:state', (req, res) => {
  const { state } = req.params;
  const { electionType, year } = req.query;
  
  let stateElections = elections.filter(e => e.state === state);
  
  if (electionType) {
    stateElections = stateElections.filter(e => e.electionType === electionType);
  }
  if (year) {
    stateElections = stateElections.filter(e => e.year === parseInt(year));
  }
  
  const partySeats = {};
  stateElections.forEach(e => {
    partySeats[e.winningParty] = (partySeats[e.winningParty] || 0) + 1;
  });
  
  const totalSeats = stateElections.length;
  const avgTurnout = stateElections.reduce((sum, e) => sum + (e.voterTurnout || 0), 0) / (stateElections.length || 1);
  
  const majorityParty = Object.entries(partySeats).sort((a, b) => b[1] - a[1])[0];
  
  res.json({
    state,
    totalSeats,
    partySeats,
    majorityParty: majorityParty ? majorityParty[0] : null,
    avgTurnout: avgTurnout.toFixed(2)
  });
});

app.get('/api/constituency-trend/:constituency', (req, res) => {
  const { constituency } = req.params;
  const { electionType } = req.query;
  
  let trend = elections.filter(e => e.constituency === constituency);
  
  if (electionType) {
    trend = trend.filter(e => e.electionType === electionType);
  }
  
  trend.sort((a, b) => a.year - b.year);
  
  res.json(trend);
});

app.get('/api/swing-constituencies', (req, res) => {
  const { electionType, marginThreshold } = req.query;
  const threshold = marginThreshold ? parseFloat(marginThreshold) : 5;
  const swingConstituencies = calculateSwingConstituencies(electionType, threshold);
  res.json(swingConstituencies);
});

app.get('/api/swing-states', (req, res) => {
  const { electionType } = req.query;
  const swingStates = calculateSwingStates(electionType);
  res.json(swingStates);
});

app.get('/api/overview', (req, res) => {
  const { electionType, year } = req.query;
  
  let filtered = [...elections];
  
  if (electionType) {
    filtered = filtered.filter(e => e.electionType === electionType);
  }
  if (year) {
    filtered = filtered.filter(e => e.year === parseInt(year));
  }
  
  const partySeats = {};
  const stateWise = {};
  
  filtered.forEach(e => {
    partySeats[e.winningParty] = (partySeats[e.winningParty] || 0) + 1;
    
    if (!stateWise[e.state]) {
      stateWise[e.state] = {};
    }
    stateWise[e.state][e.winningParty] = (stateWise[e.state][e.winningParty] || 0) + 1;
  });
  
  const stateDominance = {};
  Object.entries(stateWise).forEach(([state, parties]) => {
    const dominant = Object.entries(parties).sort((a, b) => b[1] - a[1])[0];
    stateDominance[state] = dominant ? dominant[0] : null;
  });
  
  const years = [...new Set(elections.map(e => e.year))].sort();
  
  res.json({
    totalSeats: filtered.length,
    partySeats,
    stateDominance,
    years,
    avgTurnout: (filtered.reduce((sum, e) => sum + (e.voterTurnout || 0), 0) / filtered.length).toFixed(2)
  });
});

app.get('/api/years', (req, res) => {
  const { electionType } = req.query;
  let filtered = elections;
  if (electionType) {
    filtered = filtered.filter(e => e.electionType === electionType);
  }
  const years = [...new Set(filtered.map(e => e.year))].sort();
  res.json(years);
});

app.use(express.static(path.join(__dirname, '../client/dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
