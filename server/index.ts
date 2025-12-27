import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());

const CALENDAR_URL = "https://p175-caldav.icloud.com/published/2/MTczOTQ5NDQ5NDcxNzM5NGhpfQnMbqm-pufmcon4VddxDYJQ8TohHk3Rl1IhfiTXip-qg5bxVLzLzsiQ4o7oU15_S2JzeTjewmGn0nLDaXE";

app.get('/api/calendar', async (req, res) => {
  try {
    const response = await fetch(CALENDAR_URL);
    if (!response.ok) {
        res.status(response.status).send(`Error fetching calendar: ${response.statusText}`);
        return;
    }
    const data = await response.text();
    
    res.set('Content-Type', 'text/calendar; charset=utf-8');
    res.send(data);
  } catch (error) {
    console.error("Proxy error:", error);
    res.status(500).send(String(error));
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

