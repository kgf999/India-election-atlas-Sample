import { getPartyColor } from '../utils/partyColors'

const statePositions = {
  UP: { x: 220, y: 140, name: 'Uttar Pradesh' },
  MH: { x: 150, y: 220, name: 'Maharashtra' }
}

export default function IndiaMap({ stateDominance }) {
  return (
    <div className="relative">
      <div className="flex items-center justify-center min-h-[400px]">
        <svg viewBox="0 0 400 350" className="w-full max-w-lg">
          <defs>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="2" dy="2" stdDeviation="2" floodOpacity="0.3"/>
            </filter>
          </defs>
          
          <path
            d="M180 30 L200 25 L220 30 L240 40 L260 35 L280 45 L290 55 L300 70 L310 90 L320 110 L325 130 L330 150 L328 170 L320 190 L310 210 L300 230 L285 250 L270 265 L250 275 L230 285 L210 290 L190 292 L170 288 L150 280 L130 270 L115 255 L105 240 L95 220 L90 200 L85 180 L80 160 L78 140 L80 120 L85 100 L95 80 L110 65 L130 50 L150 40 L170 32 Z"
            fill="#f0f0f0"
            stroke="#ccc"
            strokeWidth="1"
            filter="url(#shadow)"
          />

          {Object.entries(statePositions).map(([stateId, pos]) => {
            const party = stateDominance?.[stateId]
            const color = party ? getPartyColor(party) : '#9E9E9E'
            
            return (
              <g key={stateId} className="cursor-pointer hover:opacity-80 transition-opacity">
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="35"
                  fill={color}
                  stroke="#fff"
                  strokeWidth="2"
                  filter="url(#shadow)"
                />
                <text
                  x={pos.x}
                  y={pos.y - 5}
                  textAnchor="middle"
                  fill="white"
                  fontSize="12"
                  fontWeight="bold"
                >
                  {stateId}
                </text>
                <text
                  x={pos.x}
                  y={pos.y + 10}
                  textAnchor="middle"
                  fill="white"
                  fontSize="10"
                >
                  {party || 'N/A'}
                </text>
              </g>
            )
          })}

          <text x="200" y="320" textAnchor="middle" fill="#666" fontSize="12" fontWeight="bold">
            INDIA - State Dominance Map
          </text>
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {Object.entries(stateDominance || {}).map(([state, party]) => (
          <div
            key={state}
            className="flex items-center space-x-2 px-3 py-2 rounded-lg"
            style={{ backgroundColor: getPartyColor(party) + '20' }}
          >
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: getPartyColor(party) }}
            ></div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {statePositions[state]?.name || state}: {party}
            </span>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
        Showing dominant party in each state based on seats won. 
        Click on a state in the State Dashboard tab for detailed analysis.
      </p>
    </div>
  )
}
