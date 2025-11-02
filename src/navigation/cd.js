import { chdir } from "node:process";

import { safeResolvePath } from "../utils/index.js";

export const cd = (pathToDir) => {
  try {
    chdir(safeResolvePath(pathToDir));
  } catch (error) {
    if (error.code === "ENOENT")
      throw new Error("Operation failed: no such directory!");
    throw error;
  }
};
