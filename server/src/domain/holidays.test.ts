import { describe, expect, it } from "../test/expect";
import { holidayName } from "./holidays";

function holidaysIn(year: number): string {
  const dates: string[] = [];
  for (let time = Date.UTC(year, 0, 1); time < Date.UTC(year + 1, 0, 1); time += 86_400_000) {
    const date = new Date(time).toISOString().slice(0, 10);
    if (holidayName(date)) dates.push(date.slice(5));
  }
  return dates.join(" ");
}

describe("holidayName", () => {
  // De lijst op rijksoverheid.nl, zonder Goede Vrijdag en Bevrijdingsdag.
  it("volgt de feestdagen van de Rijksoverheid", () => {
    expect(holidaysIn(2027)).toBe("01-01 03-28 03-29 04-27 05-06 05-16 05-17 12-25 12-26");
    expect(holidaysIn(2028)).toBe("01-01 04-16 04-17 04-27 05-25 06-04 06-05 12-25 12-26");
  });

  it("geeft de Nederlandse naam", () => {
    expect(holidayName("2027-03-29")).toBe("Tweede paasdag");
    expect(holidayName("2026-10-07")).toBeNull();
  });

  it("viert Koningsdag op zaterdag als 27 april een zondag is", () => {
    expect(holidayName("2025-04-26")).toBe("Koningsdag");
    expect(holidayName("2025-04-27")).toBeNull();
  });

  it("laat Goede Vrijdag en Bevrijdingsdag boekbaar", () => {
    expect(holidayName("2027-03-26")).toBeNull();
    expect(holidayName("2027-05-05")).toBeNull();
    expect(holidayName("2030-05-05")).toBeNull();
  });
});
