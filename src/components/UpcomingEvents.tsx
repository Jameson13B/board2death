import { useEffect, useState } from "react"
import { getUpcomingEvents, type CalendarEvent } from "../utils/calendar"
import styles from "./UpcomingEvents.module.css"

interface UpcomingEventsProps {
  calendarUrl: string
}

export function UpcomingEvents({ calendarUrl }: UpcomingEventsProps) {
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    async function loadEvents() {
      try {
        const data = await getUpcomingEvents(calendarUrl)
        if (mounted) {
          setEvents(data)
        }
      } catch (err) {
        if (mounted) {
          console.error("ERROR: ", err)
          setError("Could not load events.")
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }
    loadEvents()
    return () => {
      mounted = false
    }
  }, [calendarUrl])

  if (loading)
    return <div className={styles.loading}>Loading upcoming games...</div>
  if (error) return null
  if (events.length === 0) return null

  const getMonth = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", { month: "short" }).format(date)
  }

  const getDay = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", { day: "numeric" }).format(date)
  }

  const getTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Upcoming Events</h2>
      <ul className={styles.list}>
        {events.map((event) => (
          <li key={event.id} className={styles.event}>
            <div className={styles.dateBlock}>
              <span className={styles.dateMonth}>{getMonth(event.start)}</span>
              <span className={styles.dateDay}>{getDay(event.start)}</span>
              {!event.allDay && (
                <span className={styles.dateTime}>{getTime(event.start)}</span>
              )}
            </div>
            <div className={styles.details}>
              <h3 className={styles.title}>{event.title}</h3>
              {event.description && (
                <p className={styles.description}>
                  {event.description.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      <br />
                    </span>
                  ))}
                </p>
              )}
              {event.location && (
                <p className={styles.location}>{event.location}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
