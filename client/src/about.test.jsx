// @vitest-environment jsdom
import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import About from "./about";
afterEach(() => {
  cleanup();
});
describe("About Component", () => {
  it("renders the About Me heading", () => {
    render(<About />);
    expect(screen.getByText("About Me")).toBeInTheDocument();
  });

  it("renders Healthcare Technology", () => {
    render(<About />);
    expect(screen.getByText("Healthcare Technology")).toBeInTheDocument();
  });

  it("renders Web Development", () => {
    render(<About />);
    expect(screen.getByText("Web Development")).toBeInTheDocument();
  });

  it("renders Software and Database Development", () => {
    render(<About />);
    expect(
      screen.getByText("Software and Database Development")
    ).toBeInTheDocument();
  });
});