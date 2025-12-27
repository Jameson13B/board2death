import styles from "./App.module.css"
import { UpcomingEvents } from "./components/UpcomingEvents"

// Use the local Netlify function proxy
const CALENDAR_URL = "/api/calendar"

function App() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>
        Board<span className={styles.titleAccent}>2</span>Death
      </h1>
      <div className={styles.content}>
        <p className={styles.description}>
          The best reoccuring game night experience. All about{" "}
          <span className={styles.highlight}>board games</span>,{" "}
          <span className={styles.highlight}>card games</span>,{" "}
          <span className={styles.highlight}>drinks</span>,{" "}
          <span className={styles.highlight}>food</span>, and more. We meet 1-2
          times a month typically on Wednesday nights. We play a mix of board
          games and card games with our favorites being{" "}
          <a
            href="https://en.wikipedia.org/wiki/Eurogame"
            target="_blank"
            rel="noopener noreferrer"
          >
            Euro-style games
          </a>
          .
        </p>
        <UpcomingEvents calendarUrl={CALENDAR_URL} />
        <p className={styles.description}>
          While our evenings are 100% meant for fun and enjoyment, we take game
          night seriously. Come prepared to strategize, stay engaged, and have a
          good time.
        </p>
        <p className={styles.description}>
          Subscribe to our <CalendarLink /> to add events to your calendar
          automatically. You will also get notifications for upcoming events.
        </p>
      </div>
      <footer className={styles.footer}>
        &copy; {new Date().getFullYear()} Neon Fiction Games
      </footer>
    </main>
  )
}

const CalendarLink = () => {
  return (
    <a
      className={styles.calendarLink}
      href="webcal://p175-caldav.icloud.com/published/2/MTczOTQ5NDQ5NDcxNzM5NGhpfQnMbqm-pufmcon4VddxDYJQ8TohHk3Rl1IhfiTXip-qg5bxVLzLzsiQ4o7oU15_S2JzeTjewmGn0nLDaXE"
    >
      Calendar
    </a>
  )
}
export default App
