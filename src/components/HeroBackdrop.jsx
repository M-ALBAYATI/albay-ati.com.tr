import { useEffect, useRef } from 'react'

// Hero arka planı: yavaşça kayan renk bulutları + birbirine bağlanan veri düğümleri.
// Düğümler arasında arada bir "paket" akar (ekran → API → veritabanı fikri).
const HeroBackdrop = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let dpr = 1
    let nodes = []
    let packets = []
    let raf = 0
    let visible = true
    let last = performance.now()

    const css = () => {
      const s = getComputedStyle(document.documentElement)
      return {
        a: s.getPropertyValue('--accent').trim() || '#d946ef',
        b: s.getPropertyValue('--accent-2').trim() || '#a855f7',
        dark: document.documentElement.dataset.theme === 'dark' ||
          (!document.documentElement.dataset.theme && window.matchMedia?.('(prefers-color-scheme: dark)').matches),
      }
    }
    let colors = css()

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, Math.max(24, (w * h) / 16000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.6 + 0.8,
      }))
      packets = []
    }

    const LINK = 140
    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h)
      const alphaBase = colors.dark ? 0.32 : 0.22
      // hareket
      for (const n of nodes) {
        n.x += n.vx * dt
        n.y += n.vy * dt
        if (n.x < -20) n.x = w + 20
        if (n.x > w + 20) n.x = -20
        if (n.y < -20) n.y = h + 20
        if (n.y > h + 20) n.y = -20
      }
      // bağlantılar
      ctx.lineWidth = 1
      const pairs = []
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            const t = 1 - d / LINK
            ctx.strokeStyle = colors.b
            ctx.globalAlpha = t * alphaBase
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
            pairs.push([a, b])
          }
        }
      }
      // düğümler
      for (const n of nodes) {
        ctx.globalAlpha = colors.dark ? 0.85 : 0.6
        ctx.fillStyle = colors.a
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
      // akan paketler
      if (pairs.length && packets.length < 10 && Math.random() < 0.06) {
        const [a, b] = pairs[(Math.random() * pairs.length) | 0]
        packets.push({ a, b, t: 0, speed: 0.0012 + Math.random() * 0.0012 })
      }
      packets = packets.filter((p) => p.t <= 1)
      for (const p of packets) {
        p.t += p.speed * dt
        const x = p.a.x + (p.b.x - p.a.x) * p.t
        const y = p.a.y + (p.b.y - p.a.y) * p.t
        ctx.globalAlpha = Math.sin(Math.PI * Math.min(p.t, 1))
        const g = ctx.createRadialGradient(x, y, 0, x, y, 7)
        g.addColorStop(0, '#ffffff')
        g.addColorStop(0.35, colors.a)
        g.addColorStop(1, 'transparent')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, 7, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const loop = (now) => {
      const dt = Math.min(48, now - last) / 16.67
      last = now
      if (visible) draw(dt)
      raf = requestAnimationFrame(loop)
    }

    resize()
    if (reduce) {
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
    }

    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(0)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(canvas)
    const mo = new MutationObserver(() => {
      colors = css()
      if (reduce) draw(0)
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="aurora a1" />
      <div className="aurora a2" />
      <div className="aurora a3" />
      <div className="hero-grid-lines" />
      <canvas ref={canvasRef} className="hero-net" />
    </div>
  )
}
export default HeroBackdrop
