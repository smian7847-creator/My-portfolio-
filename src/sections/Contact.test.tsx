import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import Contact from "./Contact"

describe("Contact", () => {
  it("submits the form and resets it after the confirmation", () => {
    vi.useFakeTimers()
    render(<Contact />)

    fireEvent.change(screen.getByPlaceholderText("John Doe"), {
      target: { value: "Mian" },
    })
    fireEvent.change(screen.getByPlaceholderText("john@example.com"), {
      target: { value: "mian@example.com" },
    })
    fireEvent.change(
      screen.getByPlaceholderText("Tell me about your project..."),
      {
        target: { value: "Let's build something." },
      },
    )
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }))

    expect(screen.getByText("Message Sent!")).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(screen.getByPlaceholderText("John Doe")).toHaveValue("")
    expect(screen.getByPlaceholderText("john@example.com")).toHaveValue("")
    expect(
      screen.getByPlaceholderText("Tell me about your project..."),
    ).toHaveValue("")
  })
})
