// Public credentials. The dot is outside the normal signup alphabet.
export const demoUsername = "demo.scout";
export const demoPassword = "ScoutDemo2026!";
export const demoEnd = Date.parse("2027-01-01T00:00:00+05:00");
export function demoAvailable() {
  return Date.now() < demoEnd;
}
