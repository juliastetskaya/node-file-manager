import { cwd } from "node:process";

export function showCwd() {
  console.log(`You are currently in ${cwd()}`);
}

export function invalidInput() {
  console.log("Invalid input");
}
