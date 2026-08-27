import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Skills from "./Skills"

describe("Skills", () => {
  it("switches the visible skill category", () => {
    render(<Skills />)

    expect(screen.getByText("Python")).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole("button", { name: "Mobile Development" }),
    )

    expect(screen.getByText("Flutter")).toBeInTheDocument()
    expect(screen.getByText("Firebase")).toBeInTheDocument()
    expect(screen.queryByText("C++")).not.toBeInTheDocument()
  })
})
