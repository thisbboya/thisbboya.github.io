// Special days. The site checks today's date in Ghana (GMT) and, if it matches,
// shows that day's theme. Visitors never see a switch: it only happens on the day.

export type Occasion = {
  id: string;
  name: string;
  headline: string;
  note: string;
  verse?: { text: string; ref: string };
};

// Ghana uses GMT all year, so UTC date = Ghana date.
export function ghanaToday(now = new Date()) {
  return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1, day: now.getUTCDate() };
}

// Western Easter Sunday (Anonymous Gregorian algorithm).
export function easterSunday(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

function addDays(year: number, month: number, day: number, delta: number) {
  const d = new Date(Date.UTC(year, month - 1, day + delta));
  return { month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

// First Friday of December (National Farmers' Day).
function farmersDay(year: number) {
  for (let day = 1; day <= 7; day++) {
    if (new Date(Date.UTC(year, 11, day)).getUTCDay() === 5) return { month: 12, day };
  }
  return { month: 12, day: 1 };
}

// Moon-based dates. Estimated automatically from the Umm al-Qura Islamic calendar;
// if Ghana's official announcement differs, add the correct date here and it wins.
const MOON_OVERRIDES: Record<number, { eidFitr?: [number, number]; eidAdha?: [number, number] }> = {};

function islamicDate(date: Date) {
  try {
    const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", timeZone: "UTC" }).formatToParts(date);
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
    return { month: get("month"), day: get("day") };
  } catch {
    return null;
  }
}

function moonDates(year: number) {
  const found: { eidFitr?: [number, number]; eidAdha?: [number, number] } = {};
  for (let d = new Date(Date.UTC(year, 0, 1)); d.getUTCFullYear() === year; d = new Date(d.getTime() + 86400000)) {
    const h = islamicDate(d);
    if (!h) break;
    if (h.month === 10 && h.day === 1) found.eidFitr = [d.getUTCMonth() + 1, d.getUTCDate()];
    if (h.month === 12 && h.day === 10) found.eidAdha = [d.getUTCMonth() + 1, d.getUTCDate()];
  }
  return { ...found, ...MOON_OVERRIDES[year] };
}

export const GHANA_INDEPENDENCE_YEAR = 1957;

export function getOccasion(birthday: { month: number; day: number } | null, now = new Date()): Occasion | null {
  const { year, month, day } = ghanaToday(now);
  const is = (m: number, d: number) => month === m && day === d;
  const ghanaAge = year - GHANA_INDEPENDENCE_YEAR;
  const easter = easterSunday(year);
  const goodFriday = addDays(year, easter.month, easter.day, -2);
  const easterMonday = addDays(year, easter.month, easter.day, 1);
  const moon = moonDates(year);

  if (birthday && is(birthday.month, birthday.day)) {
    return { id: "birthday", name: "My birthday", headline: "IT'S MY BIRTHDAY", note: "[Your birthday thank-you to visitors.]" };
  }
  if (is(12, 25)) {
    return {
      id: "christmas",
      name: "Christmas",
      headline: "MERRY CHRISTMAS FROM GHANA",
      note: "[Your Christmas thank-you for the year.]",
      verse: { text: "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.", ref: "Luke 2:11 (KJV)" },
    };
  }
  if (is(3, 6)) {
    return { id: "independence", name: "Independence Day", headline: `GHANA @ ${ghanaAge}`, note: "[Your note: proud to build from Ghana.]" };
  }
  if (is(1, 1)) return { id: "newyear", name: "New Year", headline: `HAPPY ${year}`, note: "[Your new-year note.]" };
  if (is(goodFriday.month, goodFriday.day) || is(easter.month, easter.day) || is(easterMonday.month, easterMonday.day)) {
    return {
      id: "easter",
      name: "Easter",
      headline: "HE IS RISEN",
      note: "[Your Easter note.]",
      verse: { text: "He is not here: for he is risen, as he said.", ref: "Matthew 28:6 (KJV)" },
    };
  }
  if (moon.eidFitr && is(moon.eidFitr[0], moon.eidFitr[1])) return { id: "eid", name: "Eid al-Fitr", headline: "EID MUBARAK", note: "[Your Eid greeting.]" };
  if (moon.eidAdha && is(moon.eidAdha[0], moon.eidAdha[1])) return { id: "eid", name: "Eid al-Adha", headline: "EID MUBARAK", note: "[Your Eid greeting.]" };
  if (is(9, 21)) return { id: "founders", name: "Founders' Day", headline: "FOUNDERS' DAY", note: "[Your note.]" };
  const fd = farmersDay(year);
  if (is(fd.month, fd.day)) return { id: "farmers", name: "Farmers' Day", headline: "TO EVERY FARMER: THANK YOU", note: "Moresumbo exists because of you." };
  return null;
}
