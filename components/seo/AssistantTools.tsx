"use client";

import { useEffect } from "react";

type ToolInfo = { name: string; title: string; description: string; inputSchema: object; annotations: object };
type ToolHost = { registerTool: (tool: ToolInfo & { execute: (args: unknown) => Promise<unknown> }) => unknown };

/** One JSON-RPC call to this site's own MCP endpoint. */
async function rpc(method: string, params: object) {
  const res = await fetch("/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const reply = await res.json();
  if (reply.error) throw new Error(reply.error.message);
  return reply.result;
}

/**
 * Offers the site's tools to an assistant built into the browser (WebMCP). The standard is young and its entry point has
 * moved twice, so each known place is tried. Browsers without it do nothing and download nothing.
 */
export function AssistantTools() {
  useEffect(() => {
    const host = [
      (window as unknown as { toolManager?: ToolHost }).toolManager,
      (document as unknown as { modelContext?: ToolHost }).modelContext,
      (navigator as unknown as { modelContext?: ToolHost }).modelContext,
    ].find((h) => typeof h?.registerTool === "function");
    if (!host) return;
    let gone = false;
    rpc("tools/list", {})
      .then(async ({ tools }: { tools: ToolInfo[] }) => {
        if (gone) return;
        for (const tool of tools) await host.registerTool({ ...tool, execute: (args) => rpc("tools/call", { name: tool.name, arguments: args ?? {} }) });
      })
      .catch(() => {}); // an extra for assistants: a visitor never notices when it fails
    return () => { gone = true; };
  }, []);
  return null;
}
