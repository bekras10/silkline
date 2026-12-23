import { useEffect, useState } from 'react'
import './Stoplight.css'

type Color = 'red' | 'yellow' | 'green'

// Top-to-bottom order of the lights
const LIGHTS: Color[] = ['red', 'yellow', 'green']

// Order the lights turn on, and for how long
const SEQUENCE: { color: Color; durationMs: number }[] = [
  { color: 'green', durationMs: 5000 },
  { color: 'yellow', durationMs: 1000 },
  { color: 'red', durationMs: 2000 },
]

function Stoplight() {
  const [step, setStep] = useState(0)
  const activeColor = SEQUENCE[step].color

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((step + 1) % SEQUENCE.length)
    }, SEQUENCE[step].durationMs)

    return () => clearTimeout(timer)
  }, [step])

  return (
    <div className="stoplight">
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
