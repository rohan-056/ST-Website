import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './Episodes.css'

const seasons = [
  {
    season: 'S01',
    title: 'A Boy in the Dark',
    year: '1983',
    episodes: [
      { ep: 'E01', title: 'The Vanishing of Will Byers', runtime: '47m', synopsis: 'On his way home from a friend\'s house, Will Byers encounters a terrifying presence in the woods.' },
      { ep: 'E02', title: 'The Weirdo on Maple Street', runtime: '55m', synopsis: 'A strange girl with a shaved head helps the boys unravel the mystery of Will\'s disappearance.' },
      { ep: 'E03', title: 'Holly, Jolly', runtime: '51m', synopsis: 'Joyce makes a frightening discovery; the boys\' search for Will leads to a devastating revelation.' },
      { ep: 'E04', title: 'The Body', runtime: '50m', synopsis: 'Authorities discover what they believe is Will\'s body — but Joyce refuses to accept the truth.' },
    ],
  },
  {
    season: 'S02',
    title: 'The Mind Flayer Rises',
    year: '1984',
    episodes: [
      { ep: 'E01', title: 'MADMAX', runtime: '48m', synopsis: 'A new girl at school shakes up the group\'s dynamic as Will continues to be haunted by the Upside Down.' },
      { ep: 'E02', title: 'Trick or Treat, Freak', runtime: '56m', synopsis: 'Halloween brings new terrors as Will\'s visions grow darker and Eleven explores her past.' },
      { ep: 'E03', title: 'The Pollywog', runtime: '52m', synopsis: 'A strange new creature found by Dustin sets off a chain of alarming events.' },
      { ep: 'E04', title: 'Will the Wise', runtime: '46m', synopsis: 'Will\'s connection to the shadow entity deepens, and the Mind Flayer reveals its true power.' },
    ],
  },
  {
    season: 'S04',
    title: 'Vecna\'s Curse',
    year: '1986',
    episodes: [
      { ep: 'E01', title: 'The Hellfire Club', runtime: '77m', synopsis: 'A new threat emerges in Hawkins as El struggles in California and Hopper survives in a Russian prison.' },
      { ep: 'E02', title: 'Vecna\'s Curse', runtime: '75m', synopsis: 'The new villain reveals himself — an ancient evil born from the very fabric of the Upside Down.' },
      { ep: 'E03', title: 'The Monster and the Superhero', runtime: '64m', synopsis: 'Eleven fights to reclaim her powers as the gang pieces together the truth about Hawkins\' curse.' },
      { ep: 'E04', title: 'Dear Billy', runtime: '78m', synopsis: 'Max faces the terror of Vecna in one of the series\' most devastating episodes.' },
    ],
  },
]

const Episodes = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [activeSeason, setActiveSeason] = useState(0)
  const [hoveredEp, setHoveredEp] = useState(null)

  return (
    <section className="episodes-section" id="episodes" ref={ref}>
      <div className="ep-scanlines" />

      <motion.div
        className="ep-header"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">// TRANSMISSION LOG</span>
        <h2 className="ep-title">Episodes</h2>
        <p className="ep-subtitle">Chapters of chaos from the darkest corners of Hawkins.</p>
      </motion.div>

      <motion.div
        className="season-tabs"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
      >
        {seasons.map((s, i) => (
          <button
            key={s.season}
            className={`season-tab ${activeSeason === i ? 'active' : ''}`}
            onClick={() => setActiveSeason(i)}
          >
            <span className="tab-season">{s.season}</span>
            <span className="tab-year">{s.year}</span>
          </button>
        ))}
      </motion.div>

      <motion.div
        className="season-info"
        key={activeSeason}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h3 className="season-title">{seasons[activeSeason].title}</h3>
      </motion.div>

      <div className="ep-list">
        {seasons[activeSeason].episodes.map((ep, i) => (
          <motion.div
            key={ep.ep}
            className={`ep-row ${hoveredEp === i ? 'hovered' : ''}`}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
            onMouseEnter={() => setHoveredEp(i)}
            onMouseLeave={() => setHoveredEp(null)}
          >
            <span className="ep-code">{seasons[activeSeason].season}{ep.ep}</span>
            <div className="ep-info">
              <span className="ep-name">{ep.title}</span>
              <span className="ep-synopsis">{ep.synopsis}</span>
            </div>
            <span className="ep-runtime">{ep.runtime}</span>
            <div className="ep-arrow">→</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Episodes
