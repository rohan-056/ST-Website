import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Hero.css'
import Navbar from './Navbar'

const upsideDownFacts = [
  { icon: '🌑', title: 'A Mirror World', desc: 'The Upside Down is an exact shadow of Hawkins — same streets, same houses — but consumed by decay, darkness, and a hive-mind consciousness.' },
  { icon: '🕸️', title: 'The Vine Network', desc: 'Vast tendril-like vines spread across every surface, acting as the nervous system of the dimension — connecting every creature to the Mind Flayer.' },
  { icon: '⚡', title: 'Electrical Interference', desc: 'Entities from the Upside Down can manipulate electricity in our world — flickering lights are never just a coincidence in Hawkins.' },
  { icon: '🧠', title: 'The Mind Flayer', desc: 'An ancient shadow entity of immeasurable intelligence that seeks to possess, corrupt, and ultimately annihilate all life in the right-side-up world.' },
]

const Hero = () => {
  const heroRef = useRef(null)
  const revealRef = useRef(null)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const hero = heroRef.current
    const reveal = revealRef.current

    let mouseX = 0
    let mouseY = 0
    let x = 0
    let y = 0
    let visible = false

    const animate = () => {
      x += (mouseX - x) * 0.05
      y += (mouseY - y) * 0.05
      reveal.style.setProperty('--x', `${x}px`)
      reveal.style.setProperty('--y', `${y}px`)
      requestAnimationFrame(animate)
    }

    animate()

    const move = (e) => {
      const rect = hero.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
      if (!visible) { visible = true; reveal.classList.add('active') }
    }

    const leave = () => { visible = false; reveal.classList.remove('active') }

    hero.addEventListener('mousemove', move)
    hero.addEventListener('mouseleave', leave)
    return () => {
      hero.removeEventListener('mousemove', move)
      hero.removeEventListener('mouseleave', leave)
    }
  }, [])

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  }

  const item = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 70, damping: 12 } },
  }

  const navbarVariant = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 80, damping: 14 } },
  }

  return (
    <>
      <div className="hero" ref={heroRef}>
        <motion.div variants={navbarVariant} initial="hidden" animate="visible">
          <Navbar />
        </motion.div>

        <motion.div className="hero-content" variants={container} initial="hidden" animate="visible">
          <motion.div className="left" variants={item}>
            <h1 className="st-title">
              STRANGER<br />THINGS
            </h1>
            <motion.p className="st-desc" variants={item}>
              When the lights begin to flicker and reality bends,
              a hidden world awakens beneath Hawkins.
              Some doors, once opened, can never be closed.
            </motion.p>
            <motion.button
              className="st-btn"
              variants={item}
              onClick={() => setModalOpen(true)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Enter the Upside Down
            </motion.button>
          </motion.div>

          <motion.div className="right" variants={item}>
            <h1 className="st-title">The Mind Flayer</h1>
            <motion.p className="st-text" variants={item}>
              Shadows creep from another dimension, consuming everything in their path.
              Unravel the mystery and face the darkness head-on.
              Will you survive the terror of the Upside Down?
            </motion.p>
          </motion.div>
        </motion.div>

        <div className="fire-reveal" ref={revealRef}></div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="ud-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              className="ud-modal"
              initial={{ opacity: 0, scale: 0.88, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="ud-modal-flicker" />
              <button className="ud-modal-close" onClick={() => setModalOpen(false)}>✕</button>

              <div className="ud-modal-header">
                <span className="ud-modal-tag">// CLASSIFIED FILE — EYES ONLY</span>
                <h2 className="ud-modal-title">
                  <span className="flipped-word">THE</span> UPSIDE DOWN
                </h2>
                <p className="ud-modal-sub">
                  What lies beneath Hawkins is not empty. It is watching.
                </p>
              </div>

              <div className="ud-modal-grid">
                {upsideDownFacts.map((f, i) => (
                  <motion.div
                    className="ud-modal-card"
                    key={i}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                  >
                    <span className="ud-card-icon">{f.icon}</span>
                    <h4 className="ud-card-title">{f.title}</h4>
                    <p className="ud-card-desc">{f.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="ud-modal-footer">
                <div className="ud-footer-line" />
                <p className="ud-footer-text">"The gate is open. Hawkins will never be the same."</p>
                <div className="ud-footer-line" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Hero
