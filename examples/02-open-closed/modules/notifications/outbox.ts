// Stand-in for the real network: every provider "sends" by pushing here.
// Lets the tests (and the demo) see what went out, without real emails or texts.
export const outbox: { channel: string; to: string; text: string }[] = [];
