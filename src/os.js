import { homedir, EOL, cpus, userInfo, arch } from "os";

import { invalidInput, operationFailed } from "./utils/index.js";

export const os = (option) => {
  if (!option) {
    invalidInput();
    return;
  }

  switch (option) {
    case "--EOL":
      console.log(JSON.stringify(EOL));
      break;
    case "--cpus":
      const cpuInfo = cpus();
      console.log(`Overall CPUs: ${cpuInfo.length}`);
      cpuInfo.forEach((cpu, index) => {
        console.log(
          `CPU ${index + 1}: ${cpu.model}, ${(cpu.speed / 1000).toFixed(2)} GHz`
        );
      });
      break;
    case "--homedir":
      console.log(homedir());
      break;
    case "--username":
      console.log(userInfo().username);
      break;
    case "--architecture":
      console.log(arch());
      break;
    default:
      operationFailed({ message: "Invalid OS option" });
  }
};
