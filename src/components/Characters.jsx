import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Characters.css'

const characters = [
  {
    name: 'Eleven',
    role: 'The Psychokinetic',
    number: '011',
    desc: 'Escaped from Hawkins Lab, she carries the weight of a stolen childhood — and powers that bend reality itself.',
    color: '#b30000',
  },
  {
    name: 'Mike Wheeler',
    role: 'The Heart',
    number: '002',
    desc: 'Unshakeable loyalty is his superpower. Where others see danger, Mike sees a reason to fight harder.',
    color: '#cc5500',
  },
  {
    name: 'Will Byers',
    role: 'The Survivor',
    number: '003',
    desc: 'Taken by the darkness, brought back scarred. The Upside Down left a piece of itself inside him.',
    color: '#7a00cc',
  },
  {
    name: 'Jim Hopper',
    role: 'The Chief',
    number: '004',
    desc: 'Gruff, haunted, unstoppable. A man who lost everything — and found something worth protecting again.',
    color: '#003366',
  },
  {
    name: 'Dustin Henderson',
    role: 'The Strategist',
    number: '005',
    desc: 'Brains wrapped in bravado. His scientific curiosity has a dangerous habit of attracting monsters.',
    color: '#005533',
  },
  {
    name: 'Max Mayfield',
    role: 'The Rebel',
    number: '006',
    desc: 'Fearless on a skateboard, fiercer in a fight. Her courage burns bright enough to cut through the dark.',
    color: '#884400',
  },
]

const Characters = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="characters-section" id="characters" ref={ref}>
      <div className="characters-noise" />

      <motion.div
        className="characters-header"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">// HAWKINS FILES</span>
        <h2 className="characters-title">Characters</h2>
        <p className="characters-subtitle">
          Every legend needs its players. These are the souls caught between worlds.
        </p>
      </motion.div>

      <div className="characters-grid">
        {characters.map((c, i) => (
          <motion.div
            key={c.name}
            className="char-card"
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            style={{ '--accent': c.color }}
          >
            <div className="char-number">{c.number}</div>
            <div className="char-glow" />
            <div className="char-body">
              <p className="char-role">{c.role}</p>
              <h3 className="char-name">{c.name}</h3>
              <p className="char-desc">{c.desc}</p>
            </div>
            <div className="char-bar" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Characters
