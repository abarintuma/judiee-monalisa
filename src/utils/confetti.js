import confetti from 'canvas-confetti'

// Judiee's signature palette used across every confetti burst in the app.
const PALETTE = ['#ff8fb1', '#ff5c8a', '#f7cd6e', '#b98cff', '#ffd6e8', '#ffffff']

export function fireConfettiBurst(originY = 0.6) {
  confetti({
    particleCount: 90,
    spread: 75,
    startVelocity: 38,
    scalar: 1,
    colors: PALETTE,
    origin: { x: 0.5, y: originY },
    zIndex: 4000,
  })
}

export function fireConfettiSide() {
  const end = Date.now() + 700
  ;(function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.8 },
      colors: PALETTE,
      zIndex: 4000,
    })
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.8 },
      colors: PALETTE,
      zIndex: 4000,
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
}

export function fireFinaleFireworks() {
  const duration = 2600
  const end = Date.now() + duration

  ;(function frame() {
    confetti({
      particleCount: 6,
      angle: randomInRange(55, 125),
      spread: randomInRange(50, 90),
      origin: { x: randomInRange(0.15, 0.85), y: Math.random() - 0.1 },
      colors: PALETTE,
      startVelocity: 45,
      scalar: randomInRange(0.8, 1.3),
      zIndex: 4000,
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()

  // Big central burst for the grand finale moment
  setTimeout(() => {
    confetti({
      particleCount: 160,
      spread: 100,
      startVelocity: 50,
      origin: { x: 0.5, y: 0.5 },
      colors: PALETTE,
      zIndex: 4000,
    })
  }, 200)
}

function randomInRange(min, max) {
  return Math.random() * (max - min) + min
}
