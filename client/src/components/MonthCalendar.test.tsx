import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { LeaveType } from "../api/types";
import type { Row } from "../lib/monthRows";
import { MonthCalendar } from "./MonthCalendar";

const holidays = { "2026-12-25": "Eerste Kerstdag", "2026-12-26": "Tweede Kerstdag" };

function renderDecember(rows: Row[] = []) {
  const onToggle = vi.fn();
  const onOpen = vi.fn();
  render(
    <MonthCalendar
      month="2026-12"
      today="2026-12-01"
      rowsByDate={new Map(rows.map((row) => [row.date, [row]]))}
      leaveTypeById={new Map([["ov", { id: "ov", name: "Ouderschapsverlof" } as LeaveType]])}
      holidays={holidays}
      isBookable={(date) => !(date in holidays) && date !== "2026-12-31"}
      onToggle={onToggle}
      onOpen={onOpen}
    />,
  );
  return { onToggle, onOpen };
}

afterEach(cleanup);

describe("MonthCalendar", () => {
  it("toont een feestdag met naam en laat er geen verlof op zetten", () => {
    const { onToggle } = renderDecember();
    const day = screen.getByRole("button", { name: "vrijdag 25 december 2026: Eerste Kerstdag, vrij" });
    expect((day as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(day);
    expect(onToggle).not.toHaveBeenCalled();
  });

  it("laat gewone dagen klikbaar en noemt een dag zonder contract", () => {
    const { onToggle } = renderDecember();
    fireEvent.click(screen.getByRole("button", { name: "donderdag 24 december 2026" }));
    expect(onToggle).toHaveBeenCalledWith("2026-12-24");
    screen.getByRole("button", { name: "donderdag 31 december 2026: geen contract" });
  });

  it("houdt verlof dat al op een feestdag stond bereikbaar", () => {
    const { onOpen } = renderDecember([{ date: "2026-12-25", childId: "c", leaveTypeId: "ov", hours: 8 }]);
    fireEvent.click(screen.getByRole("button", { name: "Uren op vrijdag 25 december 2026 aanpassen" }));
    expect(onOpen).toHaveBeenCalledWith("2026-12-25");
  });
});
