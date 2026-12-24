import { useEffect } from "react"

/** Keeps the screen on while mounted, where the browser allows it. */
export function useWakeLock() {
  useEffect(() => {
    if (!("wakeLock" in navigator)) return
    let lock: WakeLockSentinel | undefined
    let done = false

    async function acquire() {
      if (document.visibilityState !== "visible") return
      try {
        const next = await navigator.wakeLock.request("screen")
        if (done) void next.release()
        else lock = next
      } catch {
        // Refused, for example in low power mode. The screen just dims as usual.
      }
    }

    // Browsers drop the lock when the page is hidden, so ask again on return.
    void acquire()
    document.addEventListener("visibilitychange", acquire)
    return () => {
      done = true
      document.removeEventListener("visibilitychange", acquire)
      void lock?.release()
    }
  }, [])
}
