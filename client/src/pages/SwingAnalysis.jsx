import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Shuffle, AlertTriangle, TrendingUp, MapPin } from 'lucide-react'
import { useSwingConstituencies, useSwingStates } from '../hooks/useElectionData'
import { getPartyColor } from '../utils/partyColors'

export default function SwingAnalysis({ filters }) {
  const [marginThreshold, setMarginThreshold] = useState(5)
  const { data: swingConstituencies, loading: loadingConstituencies } = useSwingConstituencies(filters)
  const { data: swingStates, loading: loadingStates } = useSwingStates(filters)

  if (loadingConstituencies || loadingStates) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Swing Analysis</h2>
        <p className="opacity-90">
          Identify volatile constituencies and states where election outcomes are uncertain and competitive.
        </p>
        <div className="mt-4 p-4 bg-white/10 rounded-lg">
          <h3 className="font-semibold mb-2">Swing Detection Logic:</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>A constituency is a <strong>swing constituency</strong> if:</li>
            <li className="ml-4">- The winning party changed 2 or more times, OR</li>
            <li className="ml-4">- The margin of victory was below {marginThreshold}% in 2 or more elections</li>
            <li className="mt-2">A state is a <strong>swing state</strong> if:</li>
            <li className="ml-4">- Different ruling party in consecutive elections</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Swing Constituencies</p>
              <p className="text-3xl font-bold text-purple-600">{swingConstituencies.length}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <Shuffle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Swing States</p>
              <p className="text-3xl font-bold text-blue-600">{swingStates.filter(s => s.isSwing).length}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Margin Threshold</p>
              <p className="text-3xl font-bold text-orange-600">{marginThreshold}%</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Swing Constituencies
        </h3>
        {swingConstituencies.length > 0 ? (
          <div className="space-y-4">
            {swingConstituencies.map((sc, index) => (
              <div
                key={sc.constituency}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-lg">
                      {sc.constituency}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{sc.state}</p>
                  </div>
                  <div className="flex items-center space-x-2 mt-2 md:mt-0">
                    <span className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-full text-sm font-medium">
                      {sc.reason}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Party Changes: <strong>{sc.partyChanges}</strong>
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Low Margin Elections: <strong>{sc.lowMarginCount}</strong>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {sc.uniqueParties.map(party => (
                    <span
                      key={party}
                      className="px-2 py-1 rounded text-xs font-semibold text-white"
                      style={{ backgroundColor: getPartyColor(party) }}
                    >
                      {party}
                    </span>
                  ))}
                </div>

                <div className="overflow-x-auto">
                  <div className="flex space-x-2 min-w-max">
                    {sc.elections.map((e, i) => (
                      <div
                        key={e.year}
                        className={`flex flex-col items-center p-2 rounded-lg min-w-[80px] ${
                          i > 0 && e.winningParty !== sc.elections[i - 1].winningParty
                            ? 'ring-2 ring-red-500'
                            : ''
                        }`}
                        style={{ backgroundColor: getPartyColor(e.winningParty) + '20' }}
                      >
                        <span className="text-xs text-gray-600 dark:text-gray-300">{e.year}</span>
                        <span
                          className="px-2 py-0.5 rounded text-xs font-semibold text-white"
                          style={{ backgroundColor: getPartyColor(e.winningParty) }}
                        >
                          {e.winningParty}
                        </span>
                        <span className={`text-xs mt-1 ${e.margin < 5 ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                          {e.margin}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No swing constituencies found with current filters.
          </p>
        )}
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          State Volatility Analysis
        </h3>
        {swingStates.length > 0 ? (
          <div className="space-y-4">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={swingStates}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="state" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="partyChanges" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Party Changes" />
              </BarChart>
            </ResponsiveContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {swingStates.map(state => (
                <div
                  key={state.state}
                  className={`border rounded-lg p-4 ${
                    state.isSwing
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {state.state}
                    </h4>
                    {state.isSwing && (
                      <span className="px-2 py-1 bg-purple-600 text-white rounded-full text-xs font-medium">
                        Swing State
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    Party changed <strong>{state.partyChanges}</strong> time(s)
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {state.dominantParties.map((dp, i) => (
                      <div
                        key={dp.year}
                        className="flex flex-col items-center p-2 rounded"
                        style={{ backgroundColor: getPartyColor(dp.party) + '20' }}
                      >
                        <span className="text-xs text-gray-500">{dp.year}</span>
                        <span
                          className="px-2 py-0.5 rounded text-xs font-semibold text-white"
                          style={{ backgroundColor: getPartyColor(dp.party) }}
                        >
                          {dp.party}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No swing states found with current filters.
          </p>
        )}
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Understanding Swing Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
              Swing Constituency
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              A constituency where election outcomes are uncertain. These seats change hands frequently
              between parties or see very close contests with margins below {marginThreshold}%.
              Political parties often focus their resources on these competitive seats.
            </p>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
              Swing State
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              A state where the ruling party changes in consecutive elections. These states
              don't have a dominant political force and are considered battleground territories
              where the overall election outcome can be influenced.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
