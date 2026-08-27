import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/components/3d/ParticleField", () => ({
  default: () => <div data-testid="particle-field" />,
}))

import Footer from "./components/Footer"
import About from "./sections/About"
import Experience from "./sections/Experience"
import Hero from "./sections/Hero"

describe("portfolio content", () => {
  it("renders the main static sections", () => {
    const { rerender } = render(<About />)
    expect(screen.getByText("Who I Am")).toBeInTheDocument()

    rerender(<Experience />)
    expect(screen.getByText("Python Developer")).toBeInTheDocument()
    expect(screen.getByText("Flutter Developer")).toBeInTheDocument()

    rerender(<Footer />)
    expect(screen.getByText("Quick Links")).toBeInTheDocument()
  })

  it("handles hero pointer movement and calls-to-action", () => {
    document.body.innerHTML =
      '<section id="projects"></section><section id="contact"></section>'
    render(<Hero />)

    fireEvent.mouseMove(window, { clientX: 800, clientY: 600 })
    fireEvent.click(screen.getByRole("button", { name: "View My Work" }))

    expect(screen.getByTestId("particle-field")).toBeInTheDocument()
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
    })
  })
})
