import { NextResponse } from "next/server";
import {
  MCP_PROTOCOL_VERSION,
  MCP_SERVER_INFO,
  MCP_TOOLS,
  handleJsonRpcPayload,
} from "../../../lib/mcp/openlanding-mcp";

const MAX_MCP_BODY_BYTES = 64 * 1024;

const CORS_HEADERS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id",
};

async function readBoundedText(request: Request, maxBytes: number): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(part.value);
    }
    return Buffer.concat(chunks).toString("utf8");
  } finally {
    reader.releaseLock();
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function GET() {
  return NextResponse.json(
    {
      ...MCP_SERVER_INFO,
      protocolVersion: MCP_PROTOCOL_VERSION,
      endpoint: "/api/mcp",
      transport: "streamable-http",
      tools: MCP_TOOLS.map((t) => t.name),
    },
    {
      status: 200,
      headers: CORS_HEADERS,
    }
  );
}

export async function POST(request: Request) {
  const rawText = await readBoundedText(request, MAX_MCP_BODY_BYTES);
  if (rawText === null) {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Request body too large" },
      },
      {
        status: 413,
        headers: CORS_HEADERS,
      }
    );
  }

  const { status, body } = await handleJsonRpcPayload(rawText);

  if (body === null) {
    return new NextResponse(null, {
      status,
      headers: CORS_HEADERS,
    });
  }

  return NextResponse.json(body, {
    status,
    headers: CORS_HEADERS,
  });
}
