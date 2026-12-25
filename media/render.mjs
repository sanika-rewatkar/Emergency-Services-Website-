import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { incidents } from "../catalog.mjs";

const renderer = fileURLToPath(new URL("./render_scenes.py", import.meta.url));
const jobs = incidents.flatMap(({ symbol, title: incident, steps }) =>
  steps.filter(({ demo }) => demo.scene).map(({ id, title, demo }) => ({
    id, title, incident, symbol, scene: demo.scene, seconds: demo.seconds,
  })));
const result = spawnSync("python", ["-B", renderer], {
  input: JSON.stringify(jobs),
  stdio: ["pipe", "inherit", "inherit"],
  encoding: "utf8",
  env: { ...process.env, OPENCV_FFMPEG_LOGLEVEL: "16" },
});
if (result.error) {
  throw result.error;
}
if (result.status !== 0) {
  throw new Error(`Demo rendering failed (${result.status ?? result.signal}).`);
}
