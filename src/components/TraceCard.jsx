import { useLayoutEffect, useRef, useState } from 'react'

// "Bir tıklamanın yolu" kartı: katmanlar ve her katmanda kullandığım teknolojiler.
// Satır yükseklikleri içeriğe göre değiştiği için çizgi ve kayan nokta ölçülerek yerleştirilir;
// nokta her düğüme eşit sürede ulaşır ve düğüm o anda yanar.
const STEP = 0.9 // saniye: bir düğümden diğerine

const TraceCard = ({ title, trace }) => {
  const listRef = useRef(null)
  const dotRef = useRef(null)
  const [line, setLine] = useState({ top: 0, height: 0 })

  useLayoutEffect(() => {
    const list = listRef.current
    const dot = dotRef.current
    if (!list || !dot) return undefined
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let anims = []

    const setup = () => {
      anims.forEach((a) => a.cancel())
      anims = []
      const nodes = [...list.querySelectorAll('.trace-node')]
      if (nodes.length < 2) return
      const ys = nodes.map((n) => n.offsetParent.offsetTop + n.offsetTop + n.offsetHeight / 2)
      const first = ys[0]
      const last = ys[ys.length - 1]
      setLine({ top: first, height: last - first })
      if (reduce) return

      const count = ys.length
      const travel = STEP * (count - 1)
      const total = travel / 0.8 // nokta döngünün %5–%85 arasında yolda
      const at = (i) => 0.05 + (0.8 * i) / (count - 1)
      const ms = total * 1000

      const dotFrames = [
        { transform: `translateY(${first}px)`, opacity: 0, offset: 0 },
        { transform: `translateY(${first}px)`, opacity: 0, offset: 0.03 },
        ...ys.map((y, i) => ({ transform: `translateY(${y}px)`, opacity: 1, offset: at(i) })),
        { transform: `translateY(${last}px)`, opacity: 0, offset: 0.95 },
        { transform: `translateY(${last}px)`, opacity: 0, offset: 1 },
      ]
      anims.push(dot.animate(dotFrames, { duration: ms, iterations: Infinity, easing: 'linear' }))

      const glow = 0.45 / total // düğüm ~0,45 sn yanık kalır
      nodes.forEach((node, i) => {
        const on = at(i)
        const frames = [
          { offset: 0, borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-elev)' },
          { offset: Math.max(on - 0.01, 0.001), borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-elev)' },
          { offset: on, borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' },
          { offset: Math.min(on + glow, 0.98), borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' },
          { offset: Math.min(on + glow + 0.08, 0.99), borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-elev)' },
          { offset: 1, borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-elev)' },
        ]
        anims.push(node.animate(frames, { duration: ms, iterations: Infinity, easing: 'linear' }))
      })
    }

    setup()
    const ro = new ResizeObserver(() => setup())
    ro.observe(list)
    return () => {
      ro.disconnect()
      anims.forEach((a) => a.cancel())
    }
  }, [trace])

  return (
    <figure className="trace" aria-label={title}>
      <figcaption className="trace-head">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mono">{title}</span>
      </figcaption>
      <ol className="trace-list" ref={listRef}>
        <span className="trace-line" aria-hidden="true" style={{ top: line.top, height: line.height }} />
        <span className="trace-dot" aria-hidden="true" ref={dotRef} />
        {trace.map(([layer, tech]) => (
          <li key={layer}>
            <span className="trace-node" aria-hidden="true" />
            <span className="trace-layer">{layer}</span>
            <span className="trace-tech">
              {tech.split(' · ').map((x) => (
                <span key={x} className="mono">
                  {x}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
export default TraceCard
