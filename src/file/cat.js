import { invalidInput } from "../utils/index.js";
import { stdout } from "process";
import { createReadStream } from "node:fs";
import path from "node:path";
import { cwd } from "node:process";

export const cat = async (filePath) => {
  if (!filePath) {
    invalidInput();
    return;
  }

  const fullPath = path.resolve(cwd(), filePath);

  return new Promise((resolve, reject) => {
    const readStream = createReadStream(fullPath, { encoding: "utf8" });

    readStream.on("data", (chunk) => {
      stdout.write(chunk);
    });

    readStream.on("end", () => {
      console.log();
      resolve();
    });

    readStream.on("error", (error) => {
      reject(error);
    });
  });
};
