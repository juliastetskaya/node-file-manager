import { cwd } from "node:process";
import { isAbsolute, join } from "node:path";

export function showCwd() {
  console.log(`You are currently in ${cwd()}`);
}

export function invalidInput() {
  console.log("Invalid input");
}

export const getAbsolutePath = (pathToDir) =>
  isAbsolute(pathToDir) ? pathToDir : join(cwd(), pathToDir);
