import { mkdir as makeDir } from "node:fs/promises";
import { invalidInput, operationFailed } from "../utils/index.js";
import path from "node:path";
import { cwd } from "node:process";

export const mkdir = async (dirName) => {
  if (!dirName) {
    invalidInput();
    return;
  }
  const fullPath = path.join(cwd(), dirName);
  try {
    await makeDir(fullPath);
    console.log("Directory successfully created!");
  } catch (err) {
    operationFailed(err);
  }
};
