import { rename } from "node:fs/promises";
import { invalidInput, operationFailed } from "../utils/index.js";
import path from "node:path";
import { cwd } from "node:process";

export const rn = async (oldPath, newName) => {
  if (!oldPath || !newName) {
    invalidInput();
    return;
  }
  const fullOldPath = path.resolve(cwd(), oldPath);
  const dir = path.dirname(fullOldPath);
  const fullNewPath = path.join(dir, newName);

  try {
    await rename(fullOldPath, fullNewPath);
    console.log("File successfully renamed!");
  } catch (err) {
    operationFailed(err);
  }
};
