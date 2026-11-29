import { useEffect, useRef, useState } from 'react'
import './Stopwatch.css'

export default function Stopwatch() {
  const [elapsedMs, setElapsedMs] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const startedAtRef = useRef<number | null>(null)

  useEffect(() => {
    if (!isRunning) return

    const intervalId = window.setInterval(() => {
      if (startedAtRef.current !== null) {
        setElapsedMs(Date.now() - startedAtRef.current)
      }
    }, 100)

    return () => window.clearInterval(intervalId)
  }, [isRunning])

  const start = () => {
    if (isRunning) return
    startedAtRef.current = Date.now() - elapsedMs
    setIsRunning(true)
  }

  const stop = () => {
    if (!isRunning || startedAtRef.current === null) return
    setElapsedMs(Date.now() - startedAtRef.current)
    startedAtRef.current = null
    setIsRunning(false)
  }

  const reset = () => {
    startedAtRef.current = null
    setElapsedMs(0)
    setIsRunning(false)
  }

  const totalSeconds = Math.floor(elapsedMs / 1000)
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')

  return (
    <main className="stopwatch-page">
      <section className="stopwatch-card" aria-label="Stopwatch">
        <p className="stopwatch-label">STOPWATCH</p>
        <output
          className="stopwatch-time"
          role="timer"
          aria-label={`${minutes} minutes ${seconds} seconds`}
          aria-live="off"
        >
          {minutes}:{seconds}
        </output>
        <p className="stopwatch-status" aria-live="polite">
          {isRunning ? 'RUNNING' : elapsedMs > 0 ? 'PAUSED' : 'READY'}
        </p>
        <div className="stopwatch-actions">
          <button type="button" onClick={start} disabled={isRunning}>
            Start
          </button>
          <button type="button" onClick={stop} disabled={!isRunning}>
            Stop
          </button>
          <button
            type="button"
            className="stopwatch-reset"
            onClick={reset}
            disabled={!isRunning && elapsedMs === 0}
          >
            Reset
          </button>
        </div>
      </section>
    </main>
  )
}
