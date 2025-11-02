import path from "node:path";
import { cwd, chdir } from "node:process";

export const up = () => {
  chdir(path.join(cwd(), ".."));
};
