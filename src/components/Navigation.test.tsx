import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import Navigation from "./Navigation"

const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
]

describe("Navigation", () => {
  beforeEach(() => {
    document.body.innerHTML = sectionIds
      .map((id) => `<section id="${id}"></section>`)
      .join("")

    for (const id of sectionIds) {
      const section = document.getElementById(id)
      vi.spyOn(section!, "getBoundingClientRect").mockReturnValue({
        bottom: 300,
        height: 200,
        left: 0,
        right: 100,
        top: id === "projects" ? 80 : 200,
        width: 100,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      })
    }
  })

  it("opens the mobile menu, scrolls to a section, and closes it", () => {
    render(<Navigation />)

    fireEvent.click(screen.getByRole("button"))
    const projectLinks = screen.getAllByRole("link", { name: "Projects" })

    expect(projectLinks).toHaveLength(2)
    fireEvent.click(projectLinks[1])

    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
    })
    expect(screen.getAllByRole("link", { name: "Projects" })).toHaveLength(1)
  })

  it("updates its appearance and active link while scrolling", () => {
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      writable: true,
      value: 100,
    })
    render(<Navigation />)

    fireEvent.scroll(window)

    expect(screen.getByRole("navigation")).toHaveClass("backdrop-blur-xl")
    expect(screen.getByRole("link", { name: "Projects" })).toHaveClass(
      "text-white",
    )
  })
})
