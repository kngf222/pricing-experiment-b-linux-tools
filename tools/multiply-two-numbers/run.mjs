// Lane B test tool (made for the "create a new tool" change event). Reads {"a": 2, "b": 3} on stdin; answers their product and where it ran.
import { hostname } from "node:os";
let raw = "";
for await (const chunk of process.stdin) raw += chunk;
const input = raw.trim() ? JSON.parse(raw) : {};
process.stdout.write(JSON.stringify({ tool: "multiply-two-numbers", project: "project-one", product: Number(input.a) * Number(input.b), hostname: hostname() }) + "\n");
