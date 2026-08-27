import { render, screen } from "@testing-library/react"
import type { ReactNode } from "react"
import { describe, expect, it, vi } from "vitest"

vi.mock("@react-three/fiber", () => ({
  Canvas: ({ children }: { children: ReactNode }) => (
    <div data-testid="canvas">{children}</div>
  ),
  useFrame: vi.fn(),
}))

import ParticleField from "./ParticleField"

describe("ParticleField", () => {
  it("builds the animated scene inside a canvas", () => {
    render(<ParticleField />)

    expect(screen.getByTestId("canvas")).toBeInTheDocument()
  })
})
