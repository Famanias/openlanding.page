/** The time where the developer lives, as HH:MM, whatever the visitor's own zone. */
export function timeIn(timeZone: string, now: Date): string {
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone }).format(now);
}
