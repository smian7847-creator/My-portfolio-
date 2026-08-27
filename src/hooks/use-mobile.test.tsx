import { act, renderHook } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { useIsMobile } from "./use-mobile"

describe("useIsMobile", () => {
  let changeListener: EventListener | undefined
  const removeEventListener = vi.fn()

  beforeEach(() => {
    changeListener = undefined
    removeEventListener.mockClear()
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 500,
    })
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockImplementation((query: string): MediaQueryList => ({
        matches: true,
        media: query,
        onchange: null,
        addEventListener: vi.fn(
          (_type: string, listener: EventListenerOrEventListenerObject) => {
            changeListener =
              typeof listener === "function"
                ? listener
                : listener.handleEvent.bind(listener)
          },
        ),
        removeEventListener,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  })

  it("tracks viewport changes and removes its listener", () => {
    const { result, unmount } = renderHook(() => useIsMobile())

    expect(result.current).toBe(true)

    act(() => {
      window.innerWidth = 1024
      changeListener?.(new Event("change"))
    })

    expect(result.current).toBe(false)

    unmount()
    expect(removeEventListener).toHaveBeenCalledWith(
      "change",
      expect.any(Function),
    )
  })
})
