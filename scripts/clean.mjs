import { rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, relative, resolve, isAbsolute } from "node:path";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

for (const name of [".next", "out", "dist", "tsconfig.tsbuildinfo"]) {
  const target = resolve(projectRoot, name);
  const relativeTarget = relative(projectRoot, target);
  if (!relativeTarget || relativeTarget.startsWith("..") || isAbsolute(relativeTarget)) {
    throw new Error(`Refusing to remove a path outside the project: ${target}`);
  }
  rmSync(target, { recursive: true, force: true });
}
