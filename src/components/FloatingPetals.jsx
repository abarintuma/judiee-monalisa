import './FloatingPetals.css'

const SYMBOLS = ['🌸', '✨', '💗', '🌷', '💫']
const PETAL_COUNT = 14

// Precomputed once at module load (not during render) so it stays pure
// per React's rules-of-hooks purity requirements.
const PETALS = Array.from({ length: PETAL_COUNT }, (_, i) => ({
  id: i,
  symbol: SYMBOLS[i % SYMBOLS.length],
  left: Math.random() * 100,
  delay: Math.random() * 12,
  duration: 14 + Math.random() * 10,
  size: 0.9 + Math.random() * 1.3,
  drift: Math.random() * 60 - 30,
}))

// Ambient, decorative floating petals/sparkles that drift behind every page.
// Purely aesthetic — aria-hidden so screen readers skip it.
function FloatingPetals() {
  return (
    <div className="petals-layer" aria-hidden="true">
      {PETALS.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`,
            '--drift': `${p.drift}px`,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  )
}

export default FloatingPetals

