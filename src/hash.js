import path from "node:path";
import { cwd } from "node:process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { invalidInput } from "./utils/index.js";

export const hash = async (filePath) => {
  if (!filePath) {
    invalidInput();
    return;
  }

  const fullPath = path.resolve(cwd(), filePath);

  return new Promise((resolve, reject) => {
    const hash = createHash("sha256");
    const readStream = createReadStream(fullPath);

    readStream.on("data", (chunk) => {
      hash.update(chunk);
    });

    readStream.on("end", () => {
      console.log(hash.digest("hex"));
      resolve();
    });

    readStream.on("error", (error) => {
      reject(error);
    });
  });
};
