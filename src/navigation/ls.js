import { cwd } from "node:process";
import { readdir } from "node:fs/promises";
import { operationFailed } from "../utils/index.js";

export const ls = async () => {
  try {
    const content = await readdir(cwd(), { withFileTypes: true });
    const dirs = [];
    const files = [];

    for (const d of content) {
      if (d.isDirectory()) dirs.push({ name: d.name, type: "directory" });
      else files.push({ name: d.name, type: "file" });
    }

    dirs.sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
    );
    files.sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
    );

    const list = [...dirs, ...files];

    console.log(`Index | Name${" ".repeat(30 - 4)}| Type`);
    console.log("------|-------------------------------|-----------");

    list.forEach((item, index) => {
      const name = item.name.padEnd(30, " ");
      console.log(`${String(index + 1).padEnd(6)}| ${name}| ${item.type}`);
    });
  } catch (err) {
    operationFailed(err);
  }
};
