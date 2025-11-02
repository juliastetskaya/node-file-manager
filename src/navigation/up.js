import path from "node:path";
import { cwd, chdir } from "node:process";

export const up = () => {
  try {
    chdir(path.join(cwd(), ".."));
  } catch (err) {
    throw new Error(err);
  }
};
