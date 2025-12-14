import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { TrendingUp, Users, MapPin, Award } from 'lucide-react'
import { useOverview, useElectionData } from '../hooks/useElectionData'
import { getPartyColor, partyNames } from '../utils/partyColors'
import IndiaMap from '../components/IndiaMap'

export default function Overview({ filters }) {
  const { data: overview, loading } = useOverview(filters)
  const { data: elections } = useElectionData(filters)

  if (loading || !overview) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    )
  }

  const partyData = Object.entries(overview.partySeats)
    .map(([party, seats]) => ({
      party,
      seats,
      color: getPartyColor(party),
      fullName: partyNames[party] || party
    }))
    .sort((a, b) => b.seats - a.seats)

  const years = [...new Set(elections.map(e => e.year))].sort()
  const yearlyData = years.map(year => {
    const yearElections = elections.filter(e => e.year === year)
    const partySeats = {}
    yearElections.forEach(e => {
      partySeats[e.winningParty] = (partySeats[e.winningParty] || 0) + 1
    })
    return { year, ...partySeats, turnout: yearElections.reduce((sum, e) => sum + (e.voterTurnout || 0), 0) / yearElections.length }
  })

  const uniqueParties = [...new Set(elections.map(e => e.winningParty))]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Seats</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{overview.totalSeats}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Leading Party</p>
              <p className="text-2xl font-bold" style={{ color: getPartyColor(partyData[0]?.party) }}>
                {partyData[0]?.party || 'N/A'}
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
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{overview.avgTurnout}%</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Election Type</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{filters.electionType}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Seats by Party</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={partyData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="party" type="category" width={60} />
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
              <Bar dataKey="seats" radius={[0, 4, 4, 0]}>
                {partyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Party Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={partyData}
                dataKey="seats"
                nameKey="party"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ party, percent }) => `${party} (${(percent * 100).toFixed(0)}%)`}
              >
                {partyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Party Performance Over Time</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={yearlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            {uniqueParties.map(party => (
              <Bar key={party} dataKey={party} stackId="a" fill={getPartyColor(party)} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Voter Turnout Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={yearlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis domain={[40, 70]} unit="%" />
            <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Turnout']} />
            <Line type="monotone" dataKey="turnout" stroke="#3B82F6" strokeWidth={2} dot={{ fill: '#3B82F6', strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">State-wise Dominance</h3>
        <IndiaMap stateDominance={overview.stateDominance} />
      </div>
    </div>
  )
}
