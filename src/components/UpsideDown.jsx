import React, { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import './UpsideDown.css'

const facts = [
  {
    id: '//001',
    label: 'The Hive Mind',
    body: 'The Upside Down operates as a singular consciousness — every creature, every vine, every spore serves the will of one being. Individuality does not exist here.',
  },
  {
    id: '//002',
    label: 'Frozen in Time',
    body: 'Time stands still in November 1983. The Upside Down holds a perfect, decaying mirror of Hawkins — streets, buildings, and memories all rot in amber.',
  },
  {
    id: '//003',
    label: 'The Gates',
    body: 'Psychic trauma tears holes between worlds. Each gate bleeds darkness into Hawkins, spreading the infection one tendril at a time.',
  },
  {
    id: '//004',
    label: 'The Spore Network',
    body: 'Invisible mycelia connect every corner of the dimension. To breathe here is to join the network — to become part of something ancient and hungry.',
  },
]

const UpsideDown = () => {
  const ref = useRef(null)
  const canvasRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.4 - 0.1,
      alpha: Math.random(),
    }))

    let frame
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(120, 0, 180, ${p.alpha * 0.6})`
        ctx.fill()
        p.x += p.vx
        p.y += p.vy
        p.alpha -= 0.002
        if (p.y < 0 || p.alpha <= 0) {
          p.x = Math.random() * canvas.width
          p.y = canvas.height + 5
          p.alpha = Math.random() * 0.6 + 0.2
        }
      })
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section className="ud-section" id="upside-down" ref={ref}>
      <canvas className="ud-canvas" ref={canvasRef} />
      <div className="ud-vignette" />

      <motion.div
        className="ud-header"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">// CLASSIFIED DIMENSION</span>
        <h2 className="ud-title">
          <span className="ud-title-flipped">Upside</span>
          <span className="ud-title-normal">Down</span>
        </h2>
        <p className="ud-subtitle">
          A shadow dimension. A perfect inversion. A nightmare that breathes.
        </p>
      </motion.div>

      <div className="ud-facts">
        {facts.map((f, i) => (
          <motion.div
            key={f.id}
            className="ud-fact"
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
          >
            <span className="fact-id">{f.id}</span>
            <div className="fact-content">
              <h4 className="fact-label">{f.label}</h4>
              <p className="fact-body">{f.body}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="ud-quote"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.9, duration: 1 }}
      >
        <div className="quote-line" />
        <p className="quote-text">
          "The gate is open. The darkness is alive. And it is hungry."
        </p>
        <div className="quote-line" />
      </motion.div>
    </section>
  )
}

export default UpsideDown
