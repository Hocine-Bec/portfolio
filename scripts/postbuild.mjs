// After the build: Vercel serves build/client/404.html for unknown paths, so the pre-rendered /404 page is copied there.
import { copyFileSync, existsSync } from "node:fs";

const from = "build/client/404/index.html";
if (!existsSync(from)) throw new Error(`${from} is missing: is "/404" in react-router.config.ts prerender?`);
copyFileSync(from, "build/client/404.html");
console.log("postbuild: 404.html written");
