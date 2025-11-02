import { homedir } from "node:os";
import { createInterface } from "node:readline";
import { stdout, stdin, chdir } from "node:process";

import { showCwd, invalidInput } from "../utils/index.js";

import { operations } from "./operations.js";

chdir(homedir());

const args = process.argv.slice(2);
let username = null;

for (const arg of args) {
  if (arg.startsWith("--username=")) {
    username = arg.split("=")[1];
  }
}

if (!username) {
  console.error("Please start the program with --username=your_username");
  process.exit(1);
}

const rl = createInterface({
  input: stdin,
  output: stdout,
  prompt: "> ",
});

console.log(`Welcome to the File Manager, ${username}!`);
showCwd();

rl.prompt();

rl.on("line", async (input) => {
  if (input.trim() === ".exit") {
    rl.close();
    return;
  }

  const [operation, ...args] = input.split(" ");
  const handler = operations[operation];

  try {
    await handler(...args, rl);
  } catch (error) {
    console.log("Error", error);
    if (error.message.startsWith("Operation failed")) {
      console.log(error.message);
    } else {
      invalidInput();
    }
  }

  showCwd();
  rl.prompt();
});

rl.on("close", () =>
  console.log(`Thank you for using File Manager, ${username}, goodbye!`)
);
