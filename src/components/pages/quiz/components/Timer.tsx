import { useState, useEffect } from 'react'

type Props = {
  timeLimitSeconds: number
  onExpire?: () => void
}

function useLogic({ timeLimitSeconds, onExpire }: Props) {
  const [timeRemaining, setTimeRemaining] = useState(timeLimitSeconds)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (timeRemaining === 0) {
      onExpire?.()
    }
  }, [timeRemaining === 0])

  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60

  return {
    minutes,
    seconds,
  }
}
export function Timer(props: Props) {
  const logic = useLogic(props)
  return (
    <div className="text-right">
      <p className="text-sm text-gray-500">Time Remaining</p>
      <p className="text-2xl font-mono font-bold text-blue-600">
        {String(logic.minutes).padStart(2, '0')}:
        {String(logic.seconds).padStart(2, '0')}
      </p>
    </div>
  )
}
