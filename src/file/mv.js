import path from "node:path";
import { unlink } from "node:fs/promises";
import { cwd } from "node:process";
import { cp } from "./cp.js";
import { operationFailed } from "../utils/index.js";

export const mv = async (sourcePath, destPath) => {
  if (!sourcePath || !destPath) {
    invalidInput();
    return;
  }

  try {
    await cp(sourcePath, destPath);

    const fullSourcePath = path.resolve(cwd(), sourcePath);
    await unlink(fullSourcePath);
    console.log("File moved successfully!");
  } catch (err) {
    operationFailed(err);
  }
};
