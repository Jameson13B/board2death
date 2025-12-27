import { Handler } from "@netlify/functions";

const handler: Handler = async (event, context) => {
  // Use a hardcoded URL for testing
  const CALENDAR_URL = "https://p175-caldav.icloud.com/published/2/MTczOTQ5NDQ5NDcxNzM5NGhpfQnMbqm-pufmcon4VddxDYJQ8TohHk3Rl1IhfiTXip-qg5bxVLzLzsiQ4o7oU15_S2JzeTjewmGn0nLDaXE";

  try {
    const response = await fetch(CALENDAR_URL);
    if (!response.ok) {
      return {
        statusCode: response.status,
        body: `Error fetching calendar: ${response.statusText}`,
      };
    }
    const data = await response.text();

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*", // Allow from anywhere
        "Content-Type": "text/calendar; charset=utf-8",
      },
      body: data,
    };
  } catch (error) {
    console.error("Proxy error:", error);
    return {
      statusCode: 500,
      body: String(error),
    };
  }
};

export { handler };
