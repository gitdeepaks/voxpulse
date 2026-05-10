/** Payloads broadcast on a per-poll WebSocket channel. */
export type PollEvent =
  | { type: "poll:updated"; pollId: string }
  | { type: "response:created"; pollId: string; responseId: string }
