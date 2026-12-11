import { describe, expect, test } from "bun:test"
import { contextMessage } from "../../src/discussion/context-messages"

describe("context hook messages", () => {
  test("wraps a user line as one text part", () => {
    expect(contextMessage("user", "Hello")).toEqual({
      role: "user",
      content: [{ type: "text", text: "Hello" }],
    })
  })

  test("keeps the assistant and system roles", () => {
    expect(contextMessage("assistant", "Answer")).toEqual({
      role: "assistant",
      content: [{ type: "text", text: "Answer" }],
    })
    expect(contextMessage("system", "Rules")).toEqual({
      role: "system",
      content: [{ type: "text", text: "Rules" }],
    })
  })
})
