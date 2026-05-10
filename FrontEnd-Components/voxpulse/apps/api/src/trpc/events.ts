import { EventEmitter, on } from "node:events"
import type { PollEvent } from "@voxpulse/types"

class PollEventEmitter extends EventEmitter {}
export const pollEE = new PollEventEmitter()
pollEE.setMaxListeners(300)

export async function* onPollEvent(
  pollId: string,
  signal: AbortSignal,
): AsyncGenerator<PollEvent> {
  const ac = new AbortController()
  signal.addEventListener("abort", () => ac.abort(), { once: true })
  try {
    for await (const [event] of on(pollEE, pollId, { signal: ac.signal })) {
      yield event as PollEvent
    }
  } catch {
    // AbortError — clean exit
  }
}
