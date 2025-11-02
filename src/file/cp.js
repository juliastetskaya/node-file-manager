import { invalidInput, operationFailed } from "../utils/index.js";
import path from "node:path";
import { cwd } from "node:process";
import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { stat } from "node:fs/promises";

export const cp = async (sourcePath, destPath) => {
  if (!sourcePath || !destPath) {
    invalidInput();
    return;
  }

  const fullSourcePath = path.resolve(cwd(), sourcePath);
  const fullDestPath = path.resolve(cwd(), destPath);

  let finalDestPath = fullDestPath;
  try {
    const destStats = await stat(fullDestPath);
    if (destStats.isDirectory()) {
      const fileName = path.basename(fullSourcePath);
      finalDestPath = path.join(fullDestPath, fileName);
    }
  } catch (error) {
    operationFailed(error);
  }

  const readStream = createReadStream(fullSourcePath);
  const writeStream = createWriteStream(finalDestPath);

  try {
    await pipeline(readStream, writeStream);
    console.log("File successfully copied!");
  } catch (error) {
    operationFailed(error);
  }
};
