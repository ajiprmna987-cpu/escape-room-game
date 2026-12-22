// The Clockmaker's Study — escape room entry for make.fun
// Run with Node 22.18+:  node main.ts   (copies game/ to out/ for serving)
import { cpSync, existsSync } from "node:fs";
if (!existsSync("game/index.html")) throw new Error("game/index.html missing");
cpSync("game", "out", { recursive: true });
console.log("Built out/index.html — open it in a desktop browser to play.");
