import { cwd } from "node:process";
import path from "node:path";

export function showCwd() {
  console.log(`You are currently in ${cwd()}`);
}

export function invalidInput() {
  console.log("Invalid input");
}

export function operationFailed(err) {
  throw new Error(`Operation failed: ${err?.message}`);
}

export const safeResolvePath = (pathToDir) => path.resolve(cwd(), pathToDir);
