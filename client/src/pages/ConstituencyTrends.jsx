import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, Cell, ComposedChart, Area } from 'recharts'
import { TrendingUp, Award, ArrowUpDown } from 'lucide-react'
import { useConstituencyTrend, useElectionData } from '../hooks/useElectionData'
import { getPartyColor, partyNames } from '../utils/partyColors'

export default function ConstituencyTrends({ filters }) {
  const [selectedConstituency, setSelectedConstituency] = useState(filters.constituency || 'Varanasi')
  const { data: trend, loading } = useConstituencyTrend(selectedConstituency, filters)
  const { data: allElections } = useElectionData(filters)

  useEffect(() => {
    if (filters.constituency) {
      setSelectedConstituency(filters.constituency)
    }
  }, [filters.constituency])

  const constituencies = [...new Set(allElections.map(e => e.constituency))]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    )
  }

  const chartData = trend.map(e => ({
    year: e.year,
    voteShare: e.voteShare,
    margin: e.margin,
    turnout: e.voterTurnout,
    winningParty: e.winningParty,
    runnerUp: e.runnerUp,
    color: getPartyColor(e.winningParty)
  }))

  const partyChanges = trend.filter((e, i) => i > 0 && e.winningParty !== trend[i - 1].winningParty).length
  const avgMargin = trend.reduce((sum, e) => sum + e.margin, 0) / trend.length
  const avgTurnout = trend.reduce((sum, e) => sum + (e.voterTurnout || 0), 0) / trend.length

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 mb-4">
        {constituencies.map(c => (
          <button
            key={c}
            onClick={() => setSelectedConstituency(c)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedConstituency === c
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Party Changes</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{partyChanges}</p>
              <p className="text-xs text-gray-400 mt-1">Times ruling party changed</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <ArrowUpDown className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Avg. Margin</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{avgMargin.toFixed(1)}%</p>
              <p className="text-xs text-gray-400 mt-1">Average victory margin</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Avg. Turnout</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{avgTurnout.toFixed(1)}%</p>
              <p className="text-xs text-gray-400 mt-1">Average voter participation</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Winning Party Over Time - {selectedConstituency}
        </h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {chartData.map((d, i) => (
            <div
              key={d.year}
              className="flex flex-col items-center p-2 rounded-lg transition-transform hover:scale-105"
              style={{ backgroundColor: d.color + '20' }}
            >
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{d.year}</span>
              <span
                className="px-3 py-1 rounded-full text-white text-sm font-semibold"
                style={{ backgroundColor: d.color }}
              >
                {d.winningParty}
              </span>
              {i > 0 && d.winningParty !== chartData[i - 1].winningParty && (
                <span className="text-xs text-red-500 mt-1">Changed!</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Vote Share Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis domain={[30, 70]} unit="%" />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                        <p className="font-semibold text-gray-900 dark:text-white">{data.year}</p>
                        <p style={{ color: data.color }}>Winner: {data.winningParty}</p>
                        <p className="text-gray-600 dark:text-gray-300">Vote Share: {data.voteShare}%</p>
                        <p className="text-gray-600 dark:text-gray-300">Runner-up: {data.runnerUp}</p>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Area type="monotone" dataKey="voteShare" fill="#3B82F680" stroke="#3B82F6" />
              <Line type="monotone" dataKey="voteShare" stroke="#3B82F6" strokeWidth={2} dot={{ fill: '#3B82F6', strokeWidth: 2, r: 5 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Margin of Victory Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis unit="%" />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                        <p className="font-semibold text-gray-900 dark:text-white">{data.year}</p>
                        <p style={{ color: data.color }}>{data.winningParty}</p>
                        <p className="text-gray-600 dark:text-gray-300">Margin: {data.margin}%</p>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Bar dataKey="margin" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Voter Turnout Trend
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis domain={[40, 70]} unit="%" />
            <Tooltip formatter={(value) => [`${value}%`, 'Turnout']} />
            <Line type="monotone" dataKey="turnout" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981', strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Election History Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Year</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Winner</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Vote Share</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Runner-up</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Margin</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Turnout</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {trend.map((e, i) => (
                <tr key={e.id} className={i > 0 && e.winningParty !== trend[i - 1].winningParty ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''}>
                  <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{e.year}</td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-block px-2 py-1 rounded text-xs font-semibold text-white"
                      style={{ backgroundColor: getPartyColor(e.winningParty) }}
                    >
                      {e.winningParty}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{e.voteShare}%</td>
                  <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{e.runnerUp}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                    <span className={e.margin < 5 ? 'text-red-600 font-semibold' : ''}>
                      {e.margin}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{e.voterTurnout}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
