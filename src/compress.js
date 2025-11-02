import path from "path";
import { cwd } from "node:process";
import { pipeline } from "node:stream/promises";
import { createBrotliCompress } from "node:zlib";
import { createReadStream, createWriteStream } from "node:fs";
import { invalidInput, operationFailed } from "./utils/index.js";

export const compress = async (sourcePath, destPath) => {
  if (!sourcePath || !destPath) {
    invalidInput();
    return;
  }

  const fullSourcePath = path.resolve(cwd(), sourcePath);
  const fullDestPath = path.resolve(cwd(), destPath);

  try {
    const readStream = createReadStream(fullSourcePath);
    const writeStream = createWriteStream(fullDestPath);
    const brotli = createBrotliCompress();

    await pipeline(readStream, brotli, writeStream);
    console.log("File compressed successfully!");
  } catch (err) {
    operationFailed(err);
  }
};
