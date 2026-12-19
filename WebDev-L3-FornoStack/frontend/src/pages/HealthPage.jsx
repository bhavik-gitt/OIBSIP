import React, { useState, useEffect } from 'react'
import StatusRow from '../components/StatusRow.jsx'
import { readHealth } from '../services/health.js'

export default function HealthPage() {
  const [result, setResult] = useState(null)
  async function check() {
    setResult(null)
    try {
      const database = await readHealth()
      setResult(['Online', { connected: 'Connected', unconfigured: 'Setup optional', unavailable: 'Check connection' }[database] || 'Unknown'])
    } catch {
      setResult(['Start npm run api', 'Unknown'])
    }
  }
  useEffect(() => { check() }, [])
  return <>
    <header>FornoStack</header>
    <h1>Development checks</h1>
    <dl aria-live="polite">
      {['React client', 'Express API', 'MongoDB'].map((label, i) =>
        <StatusRow key={label} label={label} value={i === 0 ? 'Running' : result?.[i-1] || 'Checking…'} />)}
    </dl>
    <button disabled={!result} onClick={check}>Check again</button>
  </>
}
