import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { galleryItems, NICKNAME } from '../data/content'
import './Gallery.css'

function Gallery() {
  const [flipped, setFlipped] = useState(() => new Set())

  const toggleCard = (id) => {
    setFlipped((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <PageTransition>
      <div className="gallery-page">
        <header className="gallery-header">
          <span className="section-eyebrow">Memory Lane</span>
          <h1 className="gallery-title">
            Moments with <span className="script gradient-text">{NICKNAME}</span>
          </h1>
          <p className="gallery-sub">Tap any card to flip it and reveal the memory ✨</p>
        </header>

        <div className="gallery-grid">
          {galleryItems.map((item, i) => {
            const isFlipped = flipped.has(item.id)
            return (
              <motion.div
                key={item.id}
                className="flip-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onClick={() => toggleCard(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleCard(item.id)
                  }
                }}
                aria-pressed={isFlipped}
                aria-label={`Memory card: ${item.title}. Press to flip.`}
              >
                <div className={'flip-card-inner' + (isFlipped ? ' is-flipped' : '')}>
                  <div
                    className="flip-card-front"
                    style={{ background: item.gradient }}
                  >
                    <span className="flip-icon">{item.icon}</span>
                    <h3>{item.title}</h3>
                    <span className="flip-hint">Tap to reveal</span>
                  </div>
                  <div className="flip-card-back">
                    <span className="flip-date">{item.date}</span>
                    <p>{item.caption}</p>
                    <span className="flip-icon-small">{item.icon}</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </PageTransition>
  )
}

export default Gallery
