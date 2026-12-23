import { mkdir, writeFile } from "node:fs/promises";
import { standalone, teamFile } from "./team.js";
await mkdir("dist", { recursive: true });
await writeFile("dist/" + teamFile, await standalone());
console.log("Created dist/" + teamFile);
