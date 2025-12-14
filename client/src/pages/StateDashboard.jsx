import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts'
import { MapPin, TrendingUp, Users, Award } from 'lucide-react'
import { useStateSummary, useElectionData } from '../hooks/useElectionData'
import { getPartyColor, partyNames } from '../utils/partyColors'

export default function StateDashboard({ filters }) {
  const [selectedState, setSelectedState] = useState(filters.state || 'UP')
  const { data: summary, loading } = useStateSummary(selectedState, filters)
  const { data: elections } = useElectionData({ ...filters, state: selectedState })

  useEffect(() => {
    if (filters.state) {
      setSelectedState(filters.state)
    }
  }, [filters.state])

  const states = [
    { id: 'UP', name: 'Uttar Pradesh' },
    { id: 'MH', name: 'Maharashtra' }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    )
  }

  const partyData = summary?.partySeats
    ? Object.entries(summary.partySeats)
        .map(([party, seats]) => ({
          party,
          seats,
          color: getPartyColor(party),
          fullName: partyNames[party] || party
        }))
        .sort((a, b) => b.seats - a.seats)
    : []

  const years = [...new Set(elections.map(e => e.year))].sort()
  const yearlyData = years.map(year => {
    const yearElections = elections.filter(e => e.year === year)
    const partySeats = {}
    yearElections.forEach(e => {
      partySeats[e.winningParty] = (partySeats[e.winningParty] || 0) + 1
    })
    return {
      year,
      ...partySeats,
      turnout: yearElections.reduce((sum, e) => sum + (e.voterTurnout || 0), 0) / yearElections.length,
      avgMargin: yearElections.reduce((sum, e) => sum + e.margin, 0) / yearElections.length
    }
  })

  const uniqueParties = [...new Set(elections.map(e => e.winningParty))]

  const constituencyData = elections.reduce((acc, e) => {
    if (!acc[e.constituency]) {
      acc[e.constituency] = []
    }
    acc[e.constituency].push(e)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 mb-4">
        {states.map(state => (
          <button
            key={state.id}
            onClick={() => setSelectedState(state.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedState === state.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {state.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Seats</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{summary?.totalSeats || 0}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Majority Party</p>
              <p className="text-2xl font-bold" style={{ color: getPartyColor(summary?.majorityParty) }}>
                {summary?.majorityParty || 'N/A'}
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Award className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Avg. Turnout</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{summary?.avgTurnout || 0}%</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Constituencies</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{Object.keys(constituencyData).length}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Party-wise Seat Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={partyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="party" />
              <YAxis />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                        <p className="font-semibold" style={{ color: data.color }}>{data.fullName}</p>
                        <p className="text-gray-600 dark:text-gray-300">Seats: {data.seats}</p>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Bar dataKey="seats" radius={[4, 4, 0, 0]}>
                {partyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Year-wise Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              {uniqueParties.map(party => (
                <Area
                  key={party}
                  type="monotone"
                  dataKey={party}
                  stackId="1"
                  stroke={getPartyColor(party)}
                  fill={getPartyColor(party)}
                  fillOpacity={0.6}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Voter Turnout Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis domain={[40, 70]} unit="%" />
              <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Turnout']} />
              <Line
                type="monotone"
                dataKey="turnout"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: '#10B981', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Average Margin Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis unit="%" />
              <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Avg Margin']} />
              <Line
                type="monotone"
                dataKey="avgMargin"
                stroke="#8B5CF6"
                strokeWidth={2}
                dot={{ fill: '#8B5CF6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Constituency Results History
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Constituency
                </th>
                {years.map(year => (
                  <th key={year} className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {Object.entries(constituencyData).map(([constituency, elections]) => (
                <tr key={constituency}>
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {constituency}
                  </td>
                  {years.map(year => {
                    const election = elections.find(e => e.year === year)
                    return (
                      <td key={year} className="px-4 py-3 whitespace-nowrap text-center">
                        {election ? (
                          <span
                            className="inline-block px-2 py-1 rounded text-xs font-semibold text-white"
                            style={{ backgroundColor: getPartyColor(election.winningParty) }}
                          >
                            {election.winningParty}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

import { Cell } from 'recharts'
