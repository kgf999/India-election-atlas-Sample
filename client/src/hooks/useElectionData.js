import { useState, useEffect } from 'react'

const API_BASE = '/api'

export function useElectionData(filters) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.electionType) params.append('electionType', filters.electionType)
    if (filters.state) params.append('state', filters.state)
    if (filters.constituency) params.append('constituency', filters.constituency)
    if (filters.startYear) params.append('startYear', filters.startYear)
    if (filters.endYear) params.append('endYear', filters.endYear)
    if (filters.party) params.append('party', filters.party)

    setLoading(true)
    fetch(`${API_BASE}/elections?${params}`)
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err)
        setLoading(false)
      })
  }, [filters])

  return { data, loading, error }
}

export function useOverview(filters) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.electionType) params.append('electionType', filters.electionType)

    fetch(`${API_BASE}/overview?${params}`)
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(console.error)
  }, [filters.electionType])

  return { data, loading }
}

export function useStateSummary(state, filters) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!state) {
      setData(null)
      setLoading(false)
      return
    }

    const params = new URLSearchParams()
    if (filters.electionType) params.append('electionType', filters.electionType)

    fetch(`${API_BASE}/state-summary/${state}?${params}`)
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(console.error)
  }, [state, filters.electionType])

  return { data, loading }
}

export function useConstituencyTrend(constituency, filters) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!constituency) {
      setData([])
      setLoading(false)
      return
    }

    const params = new URLSearchParams()
    if (filters.electionType) params.append('electionType', filters.electionType)

    fetch(`${API_BASE}/constituency-trend/${constituency}?${params}`)
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(console.error)
  }, [constituency, filters.electionType])

  return { data, loading }
}

export function useSwingConstituencies(filters) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.electionType) params.append('electionType', filters.electionType)
    params.append('marginThreshold', '5')

    fetch(`${API_BASE}/swing-constituencies?${params}`)
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(console.error)
  }, [filters.electionType])

  return { data, loading }
}

export function useSwingStates(filters) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.electionType) params.append('electionType', filters.electionType)

    fetch(`${API_BASE}/swing-states?${params}`)
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(console.error)
  }, [filters.electionType])

  return { data, loading }
}
