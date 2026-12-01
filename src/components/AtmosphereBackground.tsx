import { useState } from 'react'
import type { CSSProperties } from 'react'

type AtmosphereStyle = CSSProperties & {
  '--light-x': string
  '--light-y': string
  '--mid-x': string
  '--mid-y': string
  '--dark-x': string
  '--dark-y': string
  '--light-size': string
  '--mid-size': string
  '--dark-size': string
  '--light-opacity': string
  '--mid-opacity': string
  '--dark-opacity': string
  '--haze-blur': string
  '--gradient-angle': string
}

const randomBetween = (min: number, max: number) =>
  min + Math.random() * (max - min)

const randomPercent = (min: number, max: number) =>
  `${randomBetween(min, max).toFixed(1)}%`

function createAtmosphere(): AtmosphereStyle {
  return {
    '--light-x': randomPercent(-8, 28),
    '--light-y': randomPercent(-8, 32),
    '--mid-x': randomPercent(22, 72),
    '--mid-y': randomPercent(18, 72),
    '--dark-x': randomPercent(65, 112),
    '--dark-y': randomPercent(58, 112),
    '--light-size': `${randomBetween(42, 70).toFixed(1)}vw`,
    '--mid-size': `${randomBetween(38, 64).toFixed(1)}vw`,
    '--dark-size': `${randomBetween(48, 82).toFixed(1)}vw`,
    '--light-opacity': randomBetween(0.16, 0.32).toFixed(2),
    '--mid-opacity': randomBetween(0.08, 0.19).toFixed(2),
    '--dark-opacity': randomBetween(0.24, 0.42).toFixed(2),
    '--haze-blur': `${randomBetween(62, 104).toFixed(0)}px`,
    '--gradient-angle': `${randomBetween(112, 148).toFixed(0)}deg`,
  }
}

export default function AtmosphereBackground() {
  // A fresh composition is generated whenever this component mounts.
  const [style] = useState<AtmosphereStyle>(createAtmosphere)

  return (
    <div className="atmosphere" style={style} aria-hidden="true">
      <div className="haze haze-light" />
      <div className="haze haze-mid" />
      <div className="haze haze-dark" />
      <div className="grain" />
    </div>
  )
}
