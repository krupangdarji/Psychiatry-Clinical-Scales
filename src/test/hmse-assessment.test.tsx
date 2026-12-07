import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import App from "../App.jsx";

afterEach(cleanup);

it("reports HMSE lost points as deficits, not full-credit answers", () => {
  render(<App />);
  fireEvent.click(screen.getByText("HMSE-30", { exact: true }));
  const question = screen.getByText(/1\. अवस्थिति, भिज्ञता - समय/);
  const card = question.parentElement?.parentElement?.parentElement;
  if (!card) throw new Error("Orientation-to-time question card missing");
  fireEvent.click(within(card).getByRole("button", { name: /5 \/ 5 सही/ }));
  const note = screen.getByDisplayValue(/PSYCHIATRIC RATING SCALE ASSESSMENT/);
  if (!(note instanceof HTMLTextAreaElement)) throw new Error("EMR textarea missing");
  expect(note.value).toContain("No cognitive deficits noted on rated items.");
  fireEvent.click(within(card).getByRole("button", { name: /0 \/ 5 सही/ }));
  expect(note.value).toContain("Deficit / Impaired Cognitive Domains:");
  expect(note.value).toContain("Orientation to Time:");
});