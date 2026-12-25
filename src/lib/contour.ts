/** Closed, gently wobbling contour line around a peak, as an SVG path. */
export const contour = (cx: number, cy: number, r: number, seed: number): string => {
  const pts = Array.from({ length: 60 }, (_, i) => {
    const t = (i / 60) * Math.PI * 2
    const k = r * (1 + 0.13 * Math.sin(2 * t + seed) + 0.07 * Math.sin(3 * t + seed * 2.1) + 0.03 * Math.sin(5 * t + seed))
    return `${(cx + k * 1.15 * Math.cos(t)).toFixed(1)},${(cy + k * Math.sin(t)).toFixed(1)}`
  })
  return `M${pts.join('L')}Z`
}
