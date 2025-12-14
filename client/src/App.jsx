import { useState, useEffect } from 'react'
import { Sun, Moon, BarChart3, MapPin, TrendingUp, Shuffle, Download } from 'lucide-react'
import Overview from './pages/Overview'
import StateDashboard from './pages/StateDashboard'
import ConstituencyTrends from './pages/ConstituencyTrends'
import SwingAnalysis from './pages/SwingAnalysis'
import Filters from './components/Filters'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [filters, setFilters] = useState({
    electionType: 'Lok Sabha',
    state: '',
    constituency: '',
    startYear: 1991,
    endYear: 2024,
    party: ''
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'state', label: 'State Dashboard', icon: MapPin },
    { id: 'constituency', label: 'Constituency Trends', icon: TrendingUp },
    { id: 'swing', label: 'Swing Analysis', icon: Shuffle }
  ]

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview filters={filters} />
      case 'state':
        return <StateDashboard filters={filters} />
      case 'constituency':
        return <ConstituencyTrends filters={filters} />
      case 'swing':
        return <SwingAnalysis filters={filters} />
      default:
        return <Overview filters={filters} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 via-white to-green-600 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-blue-800"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  Indian Election Trends
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">1990 - 2025</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-0 sm:space-x-4 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 sm:px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Filters filters={filters} setFilters={setFilters} activeTab={activeTab} />
        <div className="mt-6">
          {renderTab()}
        </div>
      </main>

      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>Indian Election Trends Dashboard - Data from 1990 to 2025</p>
          <p className="mt-1">Mock data for demonstration. Replace with real ECI datasets for production use.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
