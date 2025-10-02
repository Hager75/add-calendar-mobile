exports.handler = async (event) => {
  const params = event.queryStringParameters;

  const title = params.title || "Reminder";
  const description = params.description || "";
  const interval = params.interval || 2;
  const freqUnit = params.freqUnit || "WEEKS";

  const now = new Date();
  const start = new Date(now);
  const end = new Date(now.getTime() + 30 * 60 * 1000);

  function formatDateICS(date) {
    return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  const startStr = formatDateICS(start);
  const endStr = formatDateICS(end);
  const dtstamp = formatDateICS(now);
  const uid = `${Date.now()}@repatha.com`;

  let rrule = "";
  if (freqUnit === "WEEKS") {
    rrule = `RRULE:FREQ=WEEKLY;INTERVAL=${interval}`;
  } else if (freqUnit === "MONTHS") {
    rrule = `RRULE:FREQ=MONTHLY;INTERVAL=${interval}`;
  }

  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Repatha Reminder Generator//EN
BEGIN:VEVENT
UID:${uid}
DTSTAMP:${dtstamp}
DTSTART:${startStr}
DTEND:${endStr}
SUMMARY:${title}
DESCRIPTION:${description}
${rrule}
END:VEVENT
END:VCALENDAR`;

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${title.replace(/\s+/g, "_")}.ics"`,
    },
    body: icsContent,
  };
};
