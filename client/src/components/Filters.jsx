import { useState, useEffect } from 'react'
import { Filter, X } from 'lucide-react'

const API_BASE = '/api'

export default function Filters({ filters, setFilters, activeTab }) {
  const [states, setStates] = useState([])
  const [constituencies, setConstituencies] = useState([])
  const [parties, setParties] = useState([])
  const [years, setYears] = useState([])
  const [showFilters, setShowFilters] = useState(true)

  useEffect(() => {
    fetch(`${API_BASE}/states`)
      .then(res => res.json())
      .then(data => setStates(data))
      .catch(console.error)

    fetch(`${API_BASE}/parties`)
      .then(res => res.json())
      .then(data => setParties(data))
      .catch(console.error)

    fetch(`${API_BASE}/years?electionType=${filters.electionType}`)
      .then(res => res.json())
      .then(data => setYears(data))
      .catch(console.error)
  }, [filters.electionType])

  useEffect(() => {
    if (filters.state) {
      fetch(`${API_BASE}/constituencies?state=${filters.state}`)
        .then(res => res.json())
        .then(data => setConstituencies(data))
        .catch(console.error)
    } else {
      fetch(`${API_BASE}/constituencies`)
        .then(res => res.json())
        .then(data => setConstituencies(data))
        .catch(console.error)
    }
  }, [filters.state])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      ...(key === 'state' ? { constituency: '' } : {})
    }))
  }

  const clearFilters = () => {
    setFilters({
      electionType: 'Lok Sabha',
      state: '',
      constituency: '',
      startYear: 1991,
      endYear: 2024,
      party: ''
    })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Filters</h3>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={clearFilters}
            className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 flex items-center space-x-1"
          >
            <X className="w-4 h-4" />
            <span>Clear</span>
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 md:hidden"
          >
            {showFilters ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 ${showFilters ? '' : 'hidden md:grid'}`}>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Election Type
          </label>
          <select
            value={filters.electionType}
            onChange={(e) => handleFilterChange('electionType', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Lok Sabha">Lok Sabha</option>
            <option value="Assembly">State Assembly</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            State
          </label>
          <select
            value={filters.state}
            onChange={(e) => handleFilterChange('state', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All States</option>
            {states.map(state => (
              <option key={state.id} value={state.id}>{state.name}</option>
            ))}
          </select>
        </div>

        {(activeTab === 'constituency' || activeTab === 'swing') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Constituency
            </label>
            <select
              value={filters.constituency}
              onChange={(e) => handleFilterChange('constituency', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Constituencies</option>
              {constituencies.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Start Year
          </label>
          <select
            value={filters.startYear}
            onChange={(e) => handleFilterChange('startYear', parseInt(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            End Year
          </label>
          <select
            value={filters.endYear}
            onChange={(e) => handleFilterChange('endYear', parseInt(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Party
          </label>
          <select
            value={filters.party}
            onChange={(e) => handleFilterChange('party', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Parties</option>
            {parties.map(party => (
              <option key={party.id} value={party.id}>{party.name}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
