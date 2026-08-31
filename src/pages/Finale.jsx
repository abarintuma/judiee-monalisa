import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { NAME, NICKNAME, finaleMessage } from '../data/content'
import { fireConfettiBurst, fireConfettiSide, fireFinaleFireworks } from '../utils/confetti'
import './Finale.css'

const STAGE = {
  GIFT: 'gift',
  CAKE: 'cake',
  CELEBRATE: 'celebrate',
}

function Finale() {
  const [stage, setStage] = useState(STAGE.GIFT)
  const [giftOpening, setGiftOpening] = useState(false)
  const [candlesBlown, setCandlesBlown] = useState(false)

  const handleGiftClick = () => {
    if (giftOpening) return
    setGiftOpening(true)
    fireConfettiSide()
    setTimeout(() => {
      setStage(STAGE.CAKE)
    }, 900)
  }

  const handleBlowCandles = () => {
    if (candlesBlown) return
    setCandlesBlown(true)
    fireConfettiBurst(0.35)
    setTimeout(() => {
      setStage(STAGE.CELEBRATE)
      fireFinaleFireworks()
    }, 1000)
  }

  return (
    <PageTransition>
      <div className="finale-page">
        <AnimatePresence mode="wait">
          {stage === STAGE.GIFT && <GiftStage giftOpening={giftOpening} onOpen={handleGiftClick} />}
          {stage === STAGE.CAKE && (
            <CakeStage candlesBlown={candlesBlown} onBlow={handleBlowCandles} />
          )}
          {stage === STAGE.CELEBRATE && <CelebrateStage />}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}

function GiftStage({ giftOpening, onOpen }) {
  return (
    <motion.section
      key="gift"
      className="finale-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      <span className="section-eyebrow">One Last Surprise</span>
      <h1 className="finale-title">
        A gift for <span className="script gradient-text">{NICKNAME}</span>
      </h1>
      <p className="finale-sub">Go ahead — you know you want to open it 🎁</p>

      <button
        type="button"
        className={'gift-box' + (giftOpening ? ' is-opening' : '')}
        onClick={onOpen}
        aria-label="Open your birthday gift"
      >
        <span className="gift-bow">
          <span className="gift-bow-center" />
        </span>
        <span className="gift-lid" />
        <span className="gift-ribbon-h" />
        <span className="gift-base" />
        <span className="gift-glow" />
      </button>
      <p className="gift-hint">Tap the gift box</p>
    </motion.section>
  )
}

function CakeStage({ candlesBlown, onBlow }) {
  return (
    <motion.section
      key="cake"
      className="finale-stage"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="section-eyebrow">Make a Wish</span>
      <h1 className="finale-title">
        Happy Birthday, <span className="script gradient-text">{NICKNAME}</span>!
      </h1>
      <p className="finale-sub">
        {candlesBlown ? 'Wish granted... almost! ✨' : 'Tap the candles to blow them out 🕯️'}
      </p>

      <button type="button" className="cake-wrap" onClick={onBlow} aria-label="Blow out the candles">
        <span className="candles">
          <span className={'candle' + (candlesBlown ? ' is-out' : '')}>
            <span className="flame" />
            {candlesBlown && (
              <span className="smoke">
                <span className="smoke-puff" />
                <span className="smoke-puff" />
                <span className="smoke-puff" />
                <span className="smoke-puff" />
              </span>
            )}
          </span>
          <span className={'candle' + (candlesBlown ? ' is-out' : '')}>
            <span className="flame" />
            {candlesBlown && (
              <span className="smoke">
                <span className="smoke-puff" />
                <span className="smoke-puff" />
                <span className="smoke-puff" />
                <span className="smoke-puff" />
              </span>
            )}
          </span>
          <span className={'candle' + (candlesBlown ? ' is-out' : '')}>
            <span className="flame" />
            {candlesBlown && (
              <span className="smoke">
                <span className="smoke-puff" />
                <span className="smoke-puff" />
                <span className="smoke-puff" />
                <span className="smoke-puff" />
              </span>
            )}
          </span>
        </span>
        <span className="cake-top" />
        <span className="cake-drip" />
        <span className="cake-sprinkles" />
        <span className="cake-middle" />
        <span className="cake-bottom" />
        <span className="cake-plate" />
      </button>
      <p className="gift-hint">{candlesBlown ? 'So sweet 🎂' : 'Tap the candles'}</p>
    </motion.section>
  )
}

function CelebrateStage() {
  return (
    <motion.section
      key="celebrate"
      className="finale-stage celebrate-stage"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="celebrate-badge"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 12, delay: 0.15 }}
      >
        🎉
      </motion.div>

      <motion.div
        className="celebrate-portrait-wrap"
        initial={{ opacity: 0, scale: 0.85, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src='/image1.png'
          alt={`${NAME} celebrating her birthday`}
          className="celebrate-portrait"
        />
        <span className="celebrate-portrait-glow" aria-hidden="true" />
      </motion.div>

      <h1 className="finale-title celebrate-title">
        Happy Birthday
        <span className="script gradient-text big-name">{NAME}</span>
      </h1>
      <motion.p
        className="finale-message glass-panel"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        {finaleMessage}
      </motion.p>

      <motion.button
        type="button"
        className="btn btn-primary again-btn"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        onClick={() => fireFinaleFireworks()}
      >
        🎆 Celebrate Again
      </motion.button>

      <div className="celebrate-emojis" aria-hidden="true">
        <span>🎈</span><span>🎂</span><span>🌟</span><span>💖</span><span>🎁</span>
      </div>
    </motion.section>
  )
}

export default Finale
