const parties = [
  { id: 'BJP', name: 'Bharatiya Janata Party', color: '#FF9933', shortName: 'BJP' },
  { id: 'INC', name: 'Indian National Congress', color: '#00BFFF', shortName: 'INC' },
  { id: 'AAP', name: 'Aam Aadmi Party', color: '#0066CC', shortName: 'AAP' },
  { id: 'SP', name: 'Samajwadi Party', color: '#E91E63', shortName: 'SP' },
  { id: 'BSP', name: 'Bahujan Samaj Party', color: '#2196F3', shortName: 'BSP' },
  { id: 'TMC', name: 'Trinamool Congress', color: '#4CAF50', shortName: 'TMC' },
  { id: 'DMK', name: 'Dravida Munnetra Kazhagam', color: '#F44336', shortName: 'DMK' },
  { id: 'AIADMK', name: 'All India Anna Dravida Munnetra Kazhagam', color: '#9C27B0', shortName: 'AIADMK' },
  { id: 'JDU', name: 'Janata Dal (United)', color: '#009688', shortName: 'JDU' },
  { id: 'OTHERS', name: 'Others', color: '#9E9E9E', shortName: 'OTH' }
];

const states = [
  { id: 'UP', name: 'Uttar Pradesh', totalSeats: 80, assemblySeats: 403 },
  { id: 'MH', name: 'Maharashtra', totalSeats: 48, assemblySeats: 288 }
];

const constituencies = [
  { id: 'VAR', name: 'Varanasi', state: 'UP', type: 'Lok Sabha' },
  { id: 'LKO', name: 'Lucknow', state: 'UP', type: 'Lok Sabha' },
  { id: 'AME', name: 'Amethi', state: 'UP', type: 'Lok Sabha' },
  { id: 'MUM-N', name: 'Mumbai North', state: 'MH', type: 'Lok Sabha' },
  { id: 'PUN', name: 'Pune', state: 'MH', type: 'Lok Sabha' }
];

const elections = [
  { id: 1, year: 1991, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 42.5, runnerUp: 'INC', margin: 8.2, voterTurnout: 52.3 },
  { id: 2, year: 1996, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 45.1, runnerUp: 'SP', margin: 12.4, voterTurnout: 54.1 },
  { id: 3, year: 1998, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 48.3, runnerUp: 'SP', margin: 15.6, voterTurnout: 55.2 },
  { id: 4, year: 1999, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 47.8, runnerUp: 'BSP', margin: 18.2, voterTurnout: 53.8 },
  { id: 5, year: 2004, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 43.2, runnerUp: 'SP', margin: 10.1, voterTurnout: 48.5 },
  { id: 6, year: 2009, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'INC', voteShare: 38.5, runnerUp: 'BJP', margin: 3.2, voterTurnout: 50.2 },
  { id: 7, year: 2014, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 56.4, runnerUp: 'AAP', margin: 32.1, voterTurnout: 58.3 },
  { id: 8, year: 2019, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 63.5, runnerUp: 'SP', margin: 42.8, voterTurnout: 61.2 },
  { id: 9, year: 2024, electionType: 'Lok Sabha', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 54.2, runnerUp: 'SP', margin: 15.2, voterTurnout: 59.8 },
  
  { id: 10, year: 1991, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'BJP', voteShare: 39.8, runnerUp: 'INC', margin: 5.1, voterTurnout: 48.2 },
  { id: 11, year: 1996, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'BJP', voteShare: 44.2, runnerUp: 'SP', margin: 10.3, voterTurnout: 51.5 },
  { id: 12, year: 1998, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'BJP', voteShare: 51.2, runnerUp: 'SP', margin: 18.5, voterTurnout: 52.3 },
  { id: 13, year: 1999, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'BJP', voteShare: 49.8, runnerUp: 'INC', margin: 16.2, voterTurnout: 50.8 },
  { id: 14, year: 2004, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'BJP', voteShare: 41.5, runnerUp: 'SP', margin: 4.8, voterTurnout: 44.2 },
  { id: 15, year: 2009, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'INC', voteShare: 36.2, runnerUp: 'BJP', margin: 2.1, voterTurnout: 46.5 },
  { id: 16, year: 2014, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'BJP', voteShare: 58.6, runnerUp: 'SP', margin: 35.2, voterTurnout: 55.8 },
  { id: 17, year: 2019, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'BJP', voteShare: 62.8, runnerUp: 'SP', margin: 41.5, voterTurnout: 58.2 },
  { id: 18, year: 2024, electionType: 'Lok Sabha', state: 'UP', constituency: 'Lucknow', winningParty: 'BJP', voteShare: 55.1, runnerUp: 'SP', margin: 18.3, voterTurnout: 56.5 },
  
  { id: 19, year: 1991, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'INC', voteShare: 51.2, runnerUp: 'BJP', margin: 22.5, voterTurnout: 54.8 },
  { id: 20, year: 1996, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'INC', voteShare: 48.5, runnerUp: 'BJP', margin: 18.2, voterTurnout: 52.1 },
  { id: 21, year: 1998, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'INC', voteShare: 45.8, runnerUp: 'SP', margin: 12.1, voterTurnout: 50.5 },
  { id: 22, year: 1999, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'INC', voteShare: 52.1, runnerUp: 'BJP', margin: 25.8, voterTurnout: 53.2 },
  { id: 23, year: 2004, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'INC', voteShare: 65.2, runnerUp: 'BJP', margin: 45.1, voterTurnout: 48.8 },
  { id: 24, year: 2009, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'INC', voteShare: 61.8, runnerUp: 'BJP', margin: 37.2, voterTurnout: 52.5 },
  { id: 25, year: 2014, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'INC', voteShare: 46.5, runnerUp: 'BJP', margin: 4.8, voterTurnout: 56.8 },
  { id: 26, year: 2019, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'BJP', voteShare: 49.2, runnerUp: 'INC', margin: 4.2, voterTurnout: 58.5 },
  { id: 27, year: 2024, electionType: 'Lok Sabha', state: 'UP', constituency: 'Amethi', winningParty: 'INC', voteShare: 46.8, runnerUp: 'BJP', margin: 3.5, voterTurnout: 55.2 },
  
  { id: 28, year: 1991, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 38.5, runnerUp: 'INC', margin: 4.2, voterTurnout: 48.5 },
  { id: 29, year: 1996, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 42.1, runnerUp: 'INC', margin: 8.5, voterTurnout: 45.2 },
  { id: 30, year: 1998, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 45.2, runnerUp: 'INC', margin: 12.8, voterTurnout: 48.8 },
  { id: 31, year: 1999, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 48.5, runnerUp: 'INC', margin: 18.2, voterTurnout: 46.5 },
  { id: 32, year: 2004, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'INC', voteShare: 41.2, runnerUp: 'BJP', margin: 3.5, voterTurnout: 44.2 },
  { id: 33, year: 2009, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'INC', voteShare: 39.8, runnerUp: 'BJP', margin: 2.8, voterTurnout: 42.5 },
  { id: 34, year: 2014, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 52.8, runnerUp: 'INC', margin: 22.5, voterTurnout: 52.8 },
  { id: 35, year: 2019, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 58.5, runnerUp: 'INC', margin: 32.1, voterTurnout: 55.2 },
  { id: 36, year: 2024, electionType: 'Lok Sabha', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 48.2, runnerUp: 'INC', margin: 8.5, voterTurnout: 53.8 },
  
  { id: 37, year: 1991, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'INC', voteShare: 42.5, runnerUp: 'BJP', margin: 5.8, voterTurnout: 55.2 },
  { id: 38, year: 1996, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'BJP', voteShare: 41.2, runnerUp: 'INC', margin: 3.5, voterTurnout: 52.8 },
  { id: 39, year: 1998, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'BJP', voteShare: 44.5, runnerUp: 'INC', margin: 8.2, voterTurnout: 54.5 },
  { id: 40, year: 1999, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'INC', voteShare: 40.8, runnerUp: 'BJP', margin: 2.1, voterTurnout: 52.1 },
  { id: 41, year: 2004, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'INC', voteShare: 45.2, runnerUp: 'BJP', margin: 8.5, voterTurnout: 50.5 },
  { id: 42, year: 2009, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'INC', voteShare: 42.8, runnerUp: 'BJP', margin: 4.2, voterTurnout: 48.2 },
  { id: 43, year: 2014, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'BJP', voteShare: 54.2, runnerUp: 'INC', margin: 25.8, voterTurnout: 56.5 },
  { id: 44, year: 2019, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'BJP', voteShare: 51.5, runnerUp: 'INC', margin: 18.2, voterTurnout: 55.8 },
  { id: 45, year: 2024, electionType: 'Lok Sabha', state: 'MH', constituency: 'Pune', winningParty: 'BJP', voteShare: 46.5, runnerUp: 'INC', margin: 6.2, voterTurnout: 54.2 },
  
  { id: 46, year: 1993, electionType: 'Assembly', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 38.5, runnerUp: 'SP', margin: 6.2, voterTurnout: 58.5 },
  { id: 47, year: 1996, electionType: 'Assembly', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 41.2, runnerUp: 'BSP', margin: 8.5, voterTurnout: 55.2 },
  { id: 48, year: 2002, electionType: 'Assembly', state: 'UP', constituency: 'Varanasi', winningParty: 'BSP', voteShare: 35.8, runnerUp: 'BJP', margin: 2.1, voterTurnout: 52.8 },
  { id: 49, year: 2007, electionType: 'Assembly', state: 'UP', constituency: 'Varanasi', winningParty: 'BSP', voteShare: 38.5, runnerUp: 'SP', margin: 5.8, voterTurnout: 48.5 },
  { id: 50, year: 2012, electionType: 'Assembly', state: 'UP', constituency: 'Varanasi', winningParty: 'SP', voteShare: 36.2, runnerUp: 'BSP', margin: 3.5, voterTurnout: 54.2 },
  { id: 51, year: 2017, electionType: 'Assembly', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 52.8, runnerUp: 'SP', margin: 28.5, voterTurnout: 60.5 },
  { id: 52, year: 2022, electionType: 'Assembly', state: 'UP', constituency: 'Varanasi', winningParty: 'BJP', voteShare: 48.5, runnerUp: 'SP', margin: 18.2, voterTurnout: 58.8 },
  
  { id: 53, year: 1995, electionType: 'Assembly', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 42.5, runnerUp: 'INC', margin: 8.5, voterTurnout: 52.5 },
  { id: 54, year: 1999, electionType: 'Assembly', state: 'MH', constituency: 'Mumbai North', winningParty: 'INC', voteShare: 38.2, runnerUp: 'BJP', margin: 3.2, voterTurnout: 48.8 },
  { id: 55, year: 2004, electionType: 'Assembly', state: 'MH', constituency: 'Mumbai North', winningParty: 'INC', voteShare: 41.5, runnerUp: 'BJP', margin: 6.5, voterTurnout: 45.2 },
  { id: 56, year: 2009, electionType: 'Assembly', state: 'MH', constituency: 'Mumbai North', winningParty: 'INC', voteShare: 39.8, runnerUp: 'BJP', margin: 4.2, voterTurnout: 44.5 },
  { id: 57, year: 2014, electionType: 'Assembly', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 48.5, runnerUp: 'INC', margin: 15.2, voterTurnout: 55.8 },
  { id: 58, year: 2019, electionType: 'Assembly', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 52.2, runnerUp: 'INC', margin: 22.8, voterTurnout: 58.2 },
  { id: 59, year: 2024, electionType: 'Assembly', state: 'MH', constituency: 'Mumbai North', winningParty: 'BJP', voteShare: 45.8, runnerUp: 'INC', margin: 8.5, voterTurnout: 55.5 }
];

function calculateSwingConstituencies(electionType, marginThreshold = 5) {
  const constituencyGroups = {};
  
  elections
    .filter(e => !electionType || e.electionType === electionType)
    .forEach(e => {
      if (!constituencyGroups[e.constituency]) {
        constituencyGroups[e.constituency] = [];
      }
      constituencyGroups[e.constituency].push(e);
    });
  
  const swingConstituencies = [];
  
  Object.entries(constituencyGroups).forEach(([constituency, electionsList]) => {
    electionsList.sort((a, b) => a.year - b.year);
    
    let partyChanges = 0;
    let lowMarginCount = 0;
    const parties = [];
    
    for (let i = 0; i < electionsList.length; i++) {
      const e = electionsList[i];
      parties.push(e.winningParty);
      
      if (i > 0 && e.winningParty !== electionsList[i - 1].winningParty) {
        partyChanges++;
      }
      
      if (e.margin < marginThreshold) {
        lowMarginCount++;
      }
    }
    
    const isSwing = partyChanges >= 2 || lowMarginCount >= 2;
    
    if (isSwing) {
      const stateInfo = elections.find(e => e.constituency === constituency);
      swingConstituencies.push({
        constituency,
        state: stateInfo?.state,
        partyChanges,
        lowMarginCount,
        reason: partyChanges >= 2 
          ? `Party changed ${partyChanges} times`
          : `Margin below ${marginThreshold}% in ${lowMarginCount} elections`,
        elections: electionsList,
        uniqueParties: [...new Set(parties)]
      });
    }
  });
  
  return swingConstituencies;
}

function calculateSwingStates(electionType) {
  const stateGroups = {};
  
  elections
    .filter(e => !electionType || e.electionType === electionType)
    .forEach(e => {
      const key = `${e.state}-${e.year}`;
      if (!stateGroups[e.state]) {
        stateGroups[e.state] = {};
      }
      if (!stateGroups[e.state][e.year]) {
        stateGroups[e.state][e.year] = {};
      }
      stateGroups[e.state][e.year][e.winningParty] = 
        (stateGroups[e.state][e.year][e.winningParty] || 0) + 1;
    });
  
  const swingStates = [];
  
  Object.entries(stateGroups).forEach(([state, yearData]) => {
    const years = Object.keys(yearData).sort();
    const dominantParties = [];
    
    years.forEach(year => {
      const parties = yearData[year];
      const dominant = Object.entries(parties).sort((a, b) => b[1] - a[1])[0];
      dominantParties.push({ year: parseInt(year), party: dominant[0], seats: dominant[1] });
    });
    
    let changes = 0;
    for (let i = 1; i < dominantParties.length; i++) {
      if (dominantParties[i].party !== dominantParties[i - 1].party) {
        changes++;
      }
    }
    
    if (changes >= 1) {
      swingStates.push({
        state,
        partyChanges: changes,
        dominantParties,
        isSwing: changes >= 2
      });
    }
  });
  
  return swingStates.sort((a, b) => b.partyChanges - a.partyChanges);
}

module.exports = {
  elections,
  states,
  constituencies,
  parties,
  calculateSwingConstituencies,
  calculateSwingStates
};
