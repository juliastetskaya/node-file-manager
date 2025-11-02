import path from "node:path";
import { cwd } from "node:process";
import { unlink } from "node:fs/promises";
import { invalidInput, operationFailed } from "../utils/index.js";

export const rm = async (filePath) => {
  if (!filePath) {
    invalidInput();
    return;
  }

  const fullPath = path.resolve(cwd(), filePath);

  try {
    await unlink(fullPath);
    console.log("File deleted successfully!");
  } catch (err) {
    operationFailed(err);
  }
};
