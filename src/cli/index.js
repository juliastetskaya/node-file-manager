import { homedir } from "node:os";
import { createInterface } from "node:readline";
import { stdout, stdin, cwd, chdir } from "node:process";

chdir(homedir());

const [args] = process.argv.slice(2);
const [_, username] = args.split("=");

const rl = createInterface({
  input: stdin,
  output: stdout,
});

console.log(`Welcome to the File Manager, ${username}!`);
console.log(`You are currently in ${cwd()}`);

rl.on("line", async (input) => {
  if (input.trim() === ".exit") {
    rl.close();
    return;
  }

  console.log(`You are currently in ${cwd()}`);
});

rl.on("close", () =>
  console.log(`Thank you for using File Manager, ${username}, goodbye!`)
);
