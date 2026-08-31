import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { galleryItems, NICKNAME } from '../data/content'
import './Gallery.css'

const photoStrip = [
  { id: 'p1', src: '/image.png', caption: 'Effortlessly elegant', rotate: -4 },
  { id: 'p2', src: '/image1.png', caption: 'Dressed to celebrate', rotate: 3 },
  { id: 'p3', src: '/image2.png', caption: 'That golden glow', rotate: -3 },
  { id: 'p4', src: '/image3.png', caption: 'Simply Judiee', rotate: 4 },
]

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

        <div className="photo-strip">
          {photoStrip.map((photo, i) => (
            <motion.figure
              key={photo.id}
              className="polaroid"
              style={{ '--rotate': `${photo.rotate}deg` }}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
              whileHover={{ rotate: 0, scale: 1.05, y: -6 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={photo.src} alt={`${NICKNAME} — ${photo.caption}`} loading="lazy" />
              <figcaption className="script">{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </div>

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
