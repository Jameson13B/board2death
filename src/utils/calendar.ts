import ICAL from "ical.js"

export interface CalendarEvent {
  id: string
  title: string
  description: string
  location: string
  start: Date
  end: Date
  allDay: boolean
}

export async function getUpcomingEvents(
  url: string,
  limit = 5
): Promise<CalendarEvent[]> {
  // If the URL is relative (our proxy), don't replace protocol
  const fetchUrl = url.startsWith("/")
    ? url
    : url.replace(/^webcal:\/\//i, "https://")

  try {
    const response = await fetch(fetchUrl)
    if (!response.ok) {
      // If 404 or other error, return empty
      console.warn(
        `Failed to fetch calendar: ${response.status} ${response.statusText}`
      )
      return []
    }
    const icsData = await response.text()

    // Parse the ICS data
    const jcalData = ICAL.parse(icsData)
    const comp = new ICAL.Component(jcalData)
    const vevents = comp.getAllSubcomponents("vevent")

    const now = new Date()
    const futureLimit = new Date()
    futureLimit.setMonth(now.getMonth() + 3) // Look ahead 3 months

    const allEvents: CalendarEvent[] = []

    vevents.forEach((vevent) => {
      const event = new ICAL.Event(vevent)

      if (event.isRecurring()) {
        const iterator = event.iterator()

        let next: ICAL.Time
        // Iterate through recurring events
        // Note: iterator.next() returns the *start* time of the next occurrence
        while ((next = iterator.next())) {
          const jsDate = next.toJSDate()

          // Stop if we go beyond our future limit
          if (jsDate > futureLimit) break

          // Only add if it's in the future (or today)
          if (jsDate >= now) {
            const details = event.getOccurrenceDetails(next)
            allEvents.push({
              id: `${event.uid}_${next.toString()}`,
              title: event.summary,
              description: event.description,
              location: event.location,
              start: jsDate,
              end: details.endDate.toJSDate(),
              allDay: next.isDate,
            })
          }
        }
      } else {
        // Single event
        const start = event.startDate.toJSDate()
        if (start >= now) {
          allEvents.push({
            id: event.uid,
            title: event.summary,
            description: event.description,
            location: event.location,
            start: start,
            end: event.endDate.toJSDate(),
            allDay: event.startDate.isDate,
          })
        }
      }
    })

    // Sort by date ascending
    allEvents.sort((a, b) => a.start.getTime() - b.start.getTime())

    return allEvents.slice(0, limit)
  } catch (error) {
    console.error("Error processing calendar:", error)
    return []
  }
}
