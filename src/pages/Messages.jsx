import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { messages, NICKNAME } from '../data/content'
import { fireConfettiBurst } from '../utils/confetti'
import './Messages.css'

function Messages() {
  const [openedIds, setOpenedIds] = useState(() => new Set())

  const handleOpen = (id, event) => {
    if (openedIds.has(id)) return
    setOpenedIds((prev) => new Set(prev).add(id))

    const rect = event.currentTarget.getBoundingClientRect()
    const originY = rect.top / window.innerHeight
    fireConfettiBurst(Math.max(originY, 0.15))
  }

  const openedCount = openedIds.size

  return (
    <PageTransition>
      <div className="messages-page">
        <header className="messages-header">
          <span className="section-eyebrow">Love Notes</span>
          <h1 className="messages-title">
            Letters for <span className="script gradient-text">{NICKNAME}</span>
          </h1>
          <p className="messages-sub">
            Tap each envelope to open a heartfelt birthday message 💌
          </p>
          <div className="messages-progress">
            <span>{openedCount} / {messages.length} opened</span>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(openedCount / messages.length) * 100}%` }}
              />
            </div>
          </div>
        </header>

        <div className="envelope-grid">
          {messages.map((msg, i) => {
            const isOpen = openedIds.has(msg.id)
            return (
              <motion.div
                key={msg.id}
                className="envelope-slot"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <button
                  type="button"
                  className={'envelope' + (isOpen ? ' is-open' : '')}
                  onClick={(e) => handleOpen(msg.id, e)}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? `Message from ${msg.from}` : `Open message from ${msg.from}`}
                >
                  <span className="envelope-flap" />
                  <span className="envelope-body">
                    <span className="envelope-emoji">{msg.emoji}</span>
                    <span className="envelope-from">{msg.from}</span>
                  </span>
                  <span className="envelope-seal">{isOpen ? '💗' : '✉️'}</span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className="message-card glass-panel"
                      initial={{ opacity: 0, y: -12, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="message-text">“{msg.text}”</p>
                      <span className="message-from">— {msg.from} {msg.emoji}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </PageTransition>
  )
}

export default Messages
