export const partyColors = {
  BJP: '#FF9933',
  INC: '#00BFFF',
  AAP: '#0066CC',
  SP: '#E91E63',
  BSP: '#2196F3',
  TMC: '#4CAF50',
  DMK: '#F44336',
  AIADMK: '#9C27B0',
  JDU: '#009688',
  OTHERS: '#9E9E9E'
}

export const getPartyColor = (party) => {
  return partyColors[party] || partyColors.OTHERS
}

export const partyNames = {
  BJP: 'Bharatiya Janata Party',
  INC: 'Indian National Congress',
  AAP: 'Aam Aadmi Party',
  SP: 'Samajwadi Party',
  BSP: 'Bahujan Samaj Party',
  TMC: 'Trinamool Congress',
  DMK: 'Dravida Munnetra Kazhagam',
  AIADMK: 'All India Anna Dravida Munnetra Kazhagam',
  JDU: 'Janata Dal (United)',
  OTHERS: 'Others'
}
