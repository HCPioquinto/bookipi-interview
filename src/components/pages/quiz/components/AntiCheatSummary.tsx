import { type AntiCheatEvent } from '../hooks/useAPIs'

type Props = {
  events: AntiCheatEvent[]
}

type ParsedEvent = {
  type: string
  timestamp: string
  data?: any
}

function AntiCheatSummary({ events }: Props) {
  if (!events || events.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 p-5 rounded-lg mt-5">
        <h3 className="text-xl font-semibold text-green-800 mb-2">
          Anti-Cheat Summary
        </h3>
        <p className="text-green-700">
          ✓ No suspicious activity detected during this quiz attempt.
        </p>
      </div>
    )
  }

  // Parse the JSON event strings
  const parsedEvents: ParsedEvent[] = events.map((e) => {
    try {
      const parsed = JSON.parse(e.event)
      return {
        type: parsed.type || 'unknown',
        timestamp: e.timestamp,
        data: parsed,
      }
    } catch {
      return {
        type: 'unknown',
        timestamp: e.timestamp,
      }
    }
  })

  // Count occurrences by type
  const eventCounts: Record<string, number> = {}
  parsedEvents.forEach((e) => {
    eventCounts[e.type] = (eventCounts[e.type] || 0) + 1
  })

  // Map event types to descriptions
  const eventDescriptions: Record<string, string> = {
    copy: 'Text copied from quiz',
    paste: 'Text pasted into quiz',
    cut: 'Text cut from quiz',
    tab_switch_away: 'Switched to another tab/window',
    tab_switch_back: 'Returned to quiz tab',
    window_blur: 'Window lost focus',
    window_focus: 'Window regained focus',
  }

  // Calculate severity
  const suspiciousTypes = ['copy', 'paste', 'tab_switch_away', 'window_blur']
  const suspiciousCount = Object.entries(eventCounts)
    .filter(([type]) => suspiciousTypes.includes(type))
    .reduce((sum, [, count]) => sum + count, 0)

  const severity =
    suspiciousCount === 0 ? 'low' : suspiciousCount < 5 ? 'medium' : 'high'

  const severityColors = {
    low: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
    },
    medium: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
    },
    high: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800' },
  }

  const colors = severityColors[severity]

  return (
    <div className={`${colors.bg} border ${colors.border} p-5 rounded-lg mt-5`}>
      <h3 className={`text-xl font-semibold ${colors.text} mb-3`}>
        Anti-Cheat Summary
      </h3>

      {severity === 'low' && (
        <p className={`mb-3 ${colors.text}`}>
          ✓ Minimal suspicious activity detected.
        </p>
      )}
      {severity === 'medium' && (
        <p className={`mb-3 ${colors.text}`}>
          ⚠ Some suspicious activity detected. Please review below.
        </p>
      )}
      {severity === 'high' && (
        <p className={`mb-3 ${colors.text}`}>
          ⚠ Significant suspicious activity detected. This attempt may be
          flagged for review.
        </p>
      )}

      <div className="bg-white p-4 rounded border border-gray-200">
        <h4 className="font-semibold mb-2">Detected Events:</h4>
        <ul className="space-y-1">
          {Object.entries(eventCounts).map(([type, count]) => (
            <li key={type} className="text-sm">
              <span className="font-medium">
                {eventDescriptions[type] || type}:
              </span>{' '}
              <span
                className={
                  suspiciousTypes.includes(type)
                    ? 'text-red-600 font-semibold'
                    : 'text-gray-600'
                }
              >
                {count} time{count !== 1 ? 's' : ''}
              </span>
            </li>
          ))}
        </ul>

        <details className="mt-4">
          <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
            View detailed timeline ({parsedEvents.length} events)
          </summary>
          <div className="mt-2 max-h-60 overflow-y-auto">
            <table className="w-full text-xs">
              <thead className="bg-gray-100 sticky top-0">
                <tr>
                  <th className="text-left p-2">Time</th>
                  <th className="text-left p-2">Event</th>
                </tr>
              </thead>
              <tbody>
                {parsedEvents.map((e, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="p-2 text-gray-600">
                      {new Date(e.timestamp).toLocaleTimeString()}
                    </td>
                    <td className="p-2">
                      <span
                        className={
                          suspiciousTypes.includes(e.type) ? 'text-red-600' : ''
                        }
                      >
                        {eventDescriptions[e.type] || e.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  )
}

export default AntiCheatSummary
