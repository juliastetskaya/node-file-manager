import { writeFile } from "node:fs/promises";
import { invalidInput, operationFailed } from "../utils/index.js";
import path from "node:path";
import { cwd } from "node:process";

export const add = async (name) => {
  if (!name) {
    invalidInput();
    return;
  }
  const fullPath = path.join(cwd(), name);
  try {
    await writeFile(fullPath, "", { flag: "wx" });
    console.log("File successfully created!");
  } catch (err) {
    operationFailed(err);
  }
};
