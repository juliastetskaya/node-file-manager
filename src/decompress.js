import path from "path";
import { cwd } from "node:process";
import { pipeline } from "node:stream/promises";
import { createBrotliDecompress } from "node:zlib";
import { createReadStream, createWriteStream } from "node:fs";
import { invalidInput, operationFailed } from "./utils/index.js";

export const decompress = async (sourcePath, destPath) => {
  if (!sourcePath || !destPath) {
    invalidInput();
    return;
  }

  const fullSourcePath = path.resolve(cwd(), sourcePath);
  const fullDestPath = path.resolve(cwd(), destPath);

  try {
    const readStream = createReadStream(fullSourcePath);
    const writeStream = createWriteStream(fullDestPath);
    const brotli = createBrotliDecompress();

    await pipeline(readStream, brotli, writeStream);
  } catch (err) {
    operationFailed(err);
  }
};
