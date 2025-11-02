import { up } from "../navigation/up.js";
import { cd } from "../navigation/cd.js";
import { ls } from "../navigation/ls.js";
import { cat } from "../file/cat.js";
import { add } from "../file/add.js";
import { mkdir } from "../file/mkdir.js";

export const operations = { up, cd, ls, cat, add, mkdir };
