import { act, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("./components/Navigation", () => ({
  default: () => <nav>Navigation</nav>,
}))
vi.mock("./components/Footer", () => ({
  default: () => <footer>Footer</footer>,
}))
vi.mock("./sections/Hero", () => ({ default: () => <div>Hero</div> }))
vi.mock("./sections/About", () => ({ default: () => <div>About</div> }))
vi.mock("./sections/Skills", () => ({ default: () => <div>Skills</div> }))
vi.mock("./sections/Projects", () => ({ default: () => <div>Projects</div> }))
vi.mock("./sections/Experience", () => ({
  default: () => <div>Experience</div>,
}))
vi.mock("./sections/Contact", () => ({ default: () => <div>Contact</div> }))

import App from "./App"

describe("App", () => {
  it("removes the loading screen once resources and the timer are ready", async () => {
    vi.useFakeTimers()
    render(<App />)

    expect(screen.getByText("Loading Portfolio...")).toBeInTheDocument()
    expect(screen.getByText("Navigation")).toBeInTheDocument()

    await act(async () => {
      await Promise.resolve()
      vi.advanceTimersByTime(700)
    })

    expect(screen.queryByText("Loading Portfolio...")).not.toBeInTheDocument()
  })
})
