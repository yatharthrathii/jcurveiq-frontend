import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SummaryCard from "../components/SummaryCard";

test("renders summary text and highlights", () => {
  const summary = "Efficiency improved by 12%";
  const highlights = ["Point 1", "Point 2"];
  render(<SummaryCard summary={summary} highlights={highlights} />);
  expect(screen.getByText(summary)).toBeInTheDocument();
  expect(screen.getByText("Point 1")).toBeInTheDocument();
});
