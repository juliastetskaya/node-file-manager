import { chdir } from "node:process";
import { safeResolvePath, operationFailed } from "../utils/index.js";

export const cd = (pathToDir) => {
  try {
    chdir(safeResolvePath(pathToDir));
  } catch (error) {
    if (error.code === "ENOENT")
      operationFailed({ message: "no such directory!" });
    throw error;
  }
};
