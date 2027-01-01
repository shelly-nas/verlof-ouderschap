import Holidays from "date-holidays";
import type { DateOnly } from "./dates";

const dutchHolidays = new Holidays("NL");
const namesByYear = new Map<number, Map<DateOnly, string>>();

function holidaysOf(year: number): Map<DateOnly, string> {
  let names = namesByYear.get(year);
  if (!names) {
    names = new Map(
      dutchHolidays
        .getHolidays(year, "nl")
        // Alleen landelijke vrije dagen. Goede Vrijdag en Bevrijdingsdag zijn dat
        // niet voor iedereen; date-holidays geeft die daarom het type "school".
        .filter((holiday) => holiday.type === "public")
        .map((holiday) => [holiday.date.slice(0, 10), holiday.name]),
    );
    namesByYear.set(year, names);
  }
  return names;
}

/** De naam van de feestdag op deze datum, of null. Op een feestdag ben je al vrij. */
export function holidayName(date: DateOnly): string | null {
  return holidaysOf(Number(date.slice(0, 4))).get(date) ?? null;
}
