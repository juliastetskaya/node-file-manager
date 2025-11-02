import { up } from "../navigation/up.js";
import { cd } from "../navigation/cd.js";
import { ls } from "../navigation/ls.js";
import { cat } from "../file/cat.js";
import { add } from "../file/add.js";
import { mkdir } from "../file/mkdir.js";
import { rn } from "../file/rn.js";
import { cp } from "../file/cp.js";
import { mv } from "../file/mv.js";
import { rm } from "../file/rm.js";
import { os } from "../os.js";
import { hash } from "../hash.js";
import { compress } from "../compress.js";
import { decompress } from "../decompress.js";

export const operations = {
  up,
  cd,
  ls,
  cat,
  add,
  mkdir,
  rn,
  cp,
  mv,
  rm,
  os,
  hash,
  compress,
  decompress,
};
