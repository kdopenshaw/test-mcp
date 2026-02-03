import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"; // packages created by anthropic
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({ // create a new instance of the class McpServer
  name: "hello",
  version: "1.0.0",
});

server.registerTool(
  "say_hello",
  {
    description: "Logs hello world",
  },
  async () => {
    console.error("hello world"); // used because console.log() is reserved for MCP messages in claude
    return {
      content: [{ type: "text", text: "Logged 'hello world' to stderr" }], // send data back to the client (whoever callded the funciton. it will be claude)
    };
  }
);

server.registerTool(
  "say_goodbye",
  {
    description: "Logs goodbye world",
  },
  async () => {
    console.error("goodbye world"); // used because console.log() is reserved for MCP messages in claude
    return {
      content: [{ type: "text", text: "Logged 'goodbye world' to stderr" }], // send data back to the client (whoever callded the funciton. it will be claude)
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Hello MCP Server running on stdio");
}

// run main function and catch any errors
main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
