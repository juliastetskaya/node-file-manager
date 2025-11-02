import {
  invalidInput,
  safeResolvePath,
  showCwd,
  operationFailed,
} from "../utils/index.js";
import fsPromises from "node:fs/promises";
import { createReadStream } from "node:fs";

export const cat = async (target, rl) => {
  if (!target) {
    invalidInput();
    return;
  }

  const fullPath = safeResolvePath(target);
  try {
    const stat = await fsPromises.stat(fullPath);
    if (!stat.isFile()) {
      invalidInput();
      return;
    }
    const rs = createReadStream(fullPath, { encoding: "utf8" });
    rs.on("error", (err) => {
      operationFailed(err);
    });
    rs.on("end", () => {
      if (!process.stdout.isTTY) process.stdout.write("\n");
      showCwd();
      rl.prompt();
    });
    rs.pipe(process.stdout, { end: false });
  } catch (err) {
    operationFailed(err);
  }
};
