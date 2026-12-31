// Shared settings for the 3D films. REMOTION_GL picks the graphics backend: "angle" uses the PC's graphics card (fast),
// "angle-egl" is for Linux with Mesa (cloud; `apt-get install -y libegl1 libgl1-mesa-dri libegl-mesa0`), "swangle" works everywhere but is slower.
import { existsSync } from "node:fs";
import { browserExecutable } from "./lib.mjs";
const mesa = ["/usr/lib/x86_64-linux-gnu/libEGL_mesa.so.0", "/usr/lib/aarch64-linux-gnu/libEGL_mesa.so.0"].some(existsSync);
export const gl = process.env.REMOTION_GL || (process.platform === "linux" ? (mesa ? "angle-egl" : "swangle") : "angle");
export const common = { browserExecutable: browserExecutable(), chromiumOptions: { gl }, timeoutInMilliseconds: 180000 };
