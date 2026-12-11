import { describe, expect, test } from "bun:test"
import { builtinModules } from "node:module"
import { join } from "node:path"

// The npm install only brings this package itself (host packages are optional
// peers), so every bare import left in the server bundles must be one the
// OpenCode host resolves for plugins. `@opencode/ai` is not one of them.
const HOST_MODULES = new Set(["@opencode/plugin", "@opencode/plugin/rpc"])

const root = join(import.meta.dir, "..", "..")

async function bareImports(entry: string): Promise<string[]> {
  const result = await Bun.build({
    entrypoints: [join(root, entry)],
    target: "bun",
    format: "esm",
    packages: "external",
    external: ["*"],
  })
  expect(result.success).toBe(true)
  const text = await result.outputs[0].text()
  const specifiers = new Set<string>()
  for (const match of text.matchAll(/^\s*import\s+(?:[^"']*?\s+from\s+)?["']([^"']+)["']/gm)) {
    specifiers.add(match[1])
  }
  const builtin = new Set([...builtinModules, ...builtinModules.map((name) => `node:${name}`)])
  return [...specifiers].filter((name) => !name.startsWith(".") && !builtin.has(name)).sort()
}

describe("server bundle imports", () => {
  for (const entry of ["src/server.ts", "src/rpc.ts"]) {
    test(`${entry} imports only modules the host provides`, async () => {
      const unexpected = (await bareImports(entry)).filter((name) => !HOST_MODULES.has(name))
      expect(unexpected).toEqual([])
    })
  }
})
