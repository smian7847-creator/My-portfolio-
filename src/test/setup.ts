import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import React from "react"
import { afterEach, vi } from "vitest"

const motionProps = new Set([
  "animate",
  "exit",
  "initial",
  "layout",
  "layoutId",
  "transition",
  "viewport",
  "whileHover",
  "whileInView",
  "whileTap",
])

type MotionProps = {
  children?: React.ReactNode
  [key: string]: unknown
}

function createMotionComponent(tag: React.ElementType) {
  return function MotionComponent({ children, ...props }: MotionProps) {
    const domProps = Object.fromEntries(
      Object.entries(props).filter(([key]) => !motionProps.has(key)),
    )

    return React.createElement(tag, domProps, children)
  }
}

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  motion: {
    a: createMotionComponent("a"),
    button: createMotionComponent("button"),
    div: createMotionComponent("div"),
    h1: createMotionComponent("h1"),
    h2: createMotionComponent("h2"),
    h3: createMotionComponent("h3"),
    nav: createMotionComponent("nav"),
    p: createMotionComponent("p"),
    span: createMotionComponent("span"),
  },
  useInView: () => true,
}))

Object.defineProperty(window, "matchMedia", {
  configurable: true,
  value: vi.fn().mockImplementation((query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
  configurable: true,
  value: vi.fn(),
})

Object.defineProperty(document, "fonts", {
  configurable: true,
  value: {
    ready: Promise.resolve(),
  },
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})
