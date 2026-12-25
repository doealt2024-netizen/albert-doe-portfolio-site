import { useEffect, useRef } from 'react'

export default function Globe() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const n = innerWidth < 760 ? 110 : 240
    const pts = Array.from({ length: n }, (_, i) => {
      const y = 1 - (2 * (i + .5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996
      return [Math.cos(a) * r, y, Math.sin(a) * r]
    })
    const links = pts.flatMap((p, i) => pts.map((q, j) => j > i && Math.hypot(p[0]-q[0], p[1]-q[1], p[2]-q[2]) < (n > 150 ? .24 : .36) ? [i, j] : null).filter(Boolean))
    let w, h, id, spin = 0, mx = 0, my = 0, seen = true
    const draw = () => {
      spin += still ? 0 : .0025
      g.clearRect(0, 0, w, h)
      const R = Math.min(w, h) * .4, a = spin + mx, b = .35 + my
      const P = pts.map(([x, y, z]) => {
        const x1 = x*Math.cos(a) - z*Math.sin(a), z1 = x*Math.sin(a) + z*Math.cos(a)
        const y1 = y*Math.cos(b) - z1*Math.sin(b), z2 = y*Math.sin(b) + z1*Math.cos(b)
        const s = 3 / (3 - z2)
        return [w/2 + x1*R*s, h/2 + y1*R*s, (z2 + 1) / 2]
      })
      links.forEach(([i, j]) => { g.strokeStyle = `rgba(70,150,255,${.05 + P[i][2]*.35})`; g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[j][0], P[j][1]); g.stroke() })
      P.forEach(([x, y, d], i) => { g.fillStyle = i % 9 ? `rgba(34,230,255,${.2 + d*.8})` : `rgba(180,100,255,${.3 + d*.7})`; g.beginPath(); g.arc(x, y, .6 + d*(i % 9 ? 1.4 : 3), 0, 7); g.fill() })
      if (!still && seen) id = requestAnimationFrame(draw)
    }
    const size = () => { const d = Math.min(devicePixelRatio, 2); w = c.clientWidth; h = c.clientHeight; c.width = w*d; c.height = h*d; g.setTransform(d, 0, 0, d, 0, 0); cancelAnimationFrame(id); draw() }
    const move = e => { if (!still) { mx = (e.clientX / innerWidth - .5) * .8; my = (e.clientY / innerHeight - .5) * .4 } }
    const io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; cancelAnimationFrame(id); if (seen) draw() })
    size(); io.observe(c)
    addEventListener('resize', size); addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(id); io.disconnect(); removeEventListener('resize', size); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} className="globe" aria-hidden="true"/>
}
