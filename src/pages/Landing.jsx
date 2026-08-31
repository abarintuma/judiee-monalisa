import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { useCountdown } from '../hooks/useCountdown'
import { NAME, NICKNAME, TAGLINE, heroWords, highlightLinks, BIRTH_MONTH, BIRTH_DAY } from '../data/content'
import heroPortrait from '../assets/image2.png'
import './Landing.css'

const ICONS = {
  gallery: '🖼️',
  messages: '💌',
  finale: '🎂',
}

function Landing() {
  const [wordIndex, setWordIndex] = useState(0)
  const countdown = useCountdown(BIRTH_MONTH, BIRTH_DAY)

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % heroWords.length)
    }, 2200)
    return () => clearInterval(id)
  }, [])

  return (
    <PageTransition>
      <div className="landing">
        <section className="hero-section">
          <motion.span
            className="section-eyebrow hero-eyebrow"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            ✨ September&nbsp;1st Celebration ✨
          </motion.span>

          <motion.div
            className="hero-portrait-wrap"
            initial={{ opacity: 0, scale: 0.85, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-portrait-ring" aria-hidden="true" />
            <img
              src={heroPortrait}
              alt={`${NAME} smiling`}
              className="hero-portrait"
            />
            <span className="hero-portrait-sparkle hero-portrait-sparkle-1" aria-hidden="true">✨</span>
            <span className="hero-portrait-sparkle hero-portrait-sparkle-2" aria-hidden="true">🌸</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Happy Birthday
            <span className="hero-name script gradient-text">{NAME}</span>
          </motion.h1>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {TAGLINE}
          </motion.p>

          <div className="hero-word-swap" aria-live="polite">
            <span>{NICKNAME} is&nbsp;</span>
            <span className="hero-word-track">
              {heroWords.map((word, i) => (
                <span
                  key={word}
                  className={'hero-word' + (i === wordIndex ? ' is-active' : '')}
                >
                  {word}
                </span>
              ))}
            </span>
          </div>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            <Link to="/finale" className="btn btn-primary">
              🎁 Open Your Surprise
            </Link>
            <Link to="/gallery" className="btn btn-ghost">
              View Memories
            </Link>
          </motion.div>

          <motion.div
            className="countdown glass-panel"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            {countdown.isBirthdayToday ? (
              <p className="countdown-today">🎉 It's her birthday today! 🎉</p>
            ) : (
              <>
                <p className="countdown-label">Counting down to her big day</p>
                <div className="countdown-grid">
                  <CountdownUnit value={countdown.days} label="Days" />
                  <CountdownUnit value={countdown.hours} label="Hrs" />
                  <CountdownUnit value={countdown.minutes} label="Min" />
                  <CountdownUnit value={countdown.seconds} label="Sec" />
                </div>
              </>
            )}
          </motion.div>

          <div className="hero-orbit" aria-hidden="true">
            <span className="orbit-item orbit-1">🎀</span>
            <span className="orbit-item orbit-2">💐</span>
            <span className="orbit-item orbit-3">🌟</span>
            <span className="orbit-item orbit-4">🩷</span>
          </div>
        </section>

        <section className="highlights-section">
          <h2 className="highlights-title">Explore her celebration</h2>
          <div className="highlights-grid">
            {highlightLinks.map((item, i) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
              >
                <Link to={item.to} className="highlight-card">
                  <span className="highlight-icon">{ICONS[item.icon]}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="highlight-arrow">Explore →</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

function CountdownUnit({ value, label }) {
  return (
    <div className="countdown-unit">
      <span className="countdown-value">{String(value).padStart(2, '0')}</span>
      <span className="countdown-unit-label">{label}</span>
    </div>
  )
}

export default Landing
