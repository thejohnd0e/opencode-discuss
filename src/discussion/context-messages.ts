export type ContextRole = "system" | "user" | "assistant"

export type ContextMessage = {
  role: ContextRole
  content: { type: "text"; text: string }[]
}

export function contextMessage(role: ContextRole, text: string): ContextMessage {
  return { role, content: [{ type: "text", text }] }
}
