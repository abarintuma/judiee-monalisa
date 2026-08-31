import { useEffect, useState } from 'react'

// Counts down to the next occurrence of `month`/`day` (1-indexed month).
export function useCountdown(month, day) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(month, day))

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(month, day)), 1000)
    return () => clearInterval(id)
  }, [month, day])

  return timeLeft
}

function getTimeLeft(month, day) {
  const now = new Date()
  let target = new Date(now.getFullYear(), month - 1, day, 0, 0, 0)

  const isBirthdayToday =
    now.getMonth() === month - 1 && now.getDate() === day

  if (!isBirthdayToday && target.getTime() <= now.getTime()) {
    target = new Date(now.getFullYear() + 1, month - 1, day, 0, 0, 0)
  }

  const diff = Math.max(target.getTime() - now.getTime(), 0)

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return { days, hours, minutes, seconds, isBirthdayToday }
}
