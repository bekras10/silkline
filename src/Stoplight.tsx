import { useEffect, useState } from 'react'
import './Stoplight.css'

// The only colors a light can be
type Color = 'red' | 'yellow' | 'green'

// Top-to-bottom order of the lights
const LIGHTS: Color[] = ['red', 'yellow', 'green']

// Order the lights turn on, and for how long
const SEQUENCE: { color: Color; durationMs: number }[] = [
  { color: 'green', durationMs: 5000 },
  { color: 'yellow', durationMs: 1000 },
  { color: 'red', durationMs: 2000 },
]

// Shows the stoplight and cycles through SEQUENCE forever
function Stoplight() {
  // Current position in SEQUENCE (starts at 0, green)
  const [step, setStep] = useState(0)

  // The light that is on, worked out from step so only one can be on at a time
  const activeColor = SEQUENCE[step].color

  // Runs on first render and again every time step changes
  useEffect(() => {
    // Wait for the current light's duration, then move to the next step
    const timer = setTimeout(() => {
      // % wraps back to 0 after the last step, which repeats the sequence
      setStep((step + 1) % SEQUENCE.length)
    }, SEQUENCE[step].durationMs)

    // Cancel the old timer before the next one starts, or on unmount
    return () => clearTimeout(timer)
  }, [step])

  return (
    <div className="stoplight">
      {/* Draw one circle per light; the active one gets the "on" class (full brightness) */}
      {LIGHTS.map((color) => (
        <div
          key={color}
          className={`light ${color} ${color === activeColor ? 'on' : ''}`}
        />
      ))}
    </div>
  )
}

export default Stoplight
