import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Projects from "./Projects"

describe("Projects", () => {
  it("filters projects by category", () => {
    render(<Projects />)

    fireEvent.click(screen.getByRole("button", { name: "Python" }))

    expect(
      screen.getByRole("button", {
        name: "View details for Marketing Email Bot",
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "View details for Web Scraper" }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "View details for PMNH Guide" }),
    ).not.toBeInTheDocument()
  })

  it("opens and closes project details with the keyboard", () => {
    render(<Projects />)
    const project = screen.getByRole("button", {
      name: "View details for Meeting Mind",
    })

    fireEvent.keyDown(project, { key: "Enter" })

    expect(
      screen.getByRole("dialog", { name: "Meeting Mind details" }),
    ).toBeInTheDocument()
    expect(document.body.style.overflow).toBe("hidden")

    fireEvent.keyDown(window, { key: "Escape" })

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe("")
  })
})
