import { genie } from "@/data/principals/genie";
import { jmg } from "@/data/principals/jmg";
import { npki } from "@/data/principals/npki";
import { vacuworx } from "@/data/principals/vacuworx";
import { SBU } from "@/shared/types/sbu";


export const accessSolutions: SBU = {
  id: 'access',
  name: 'Access',
  href: '/sbu/access',

  solutions: [genie,npki,vacuworx,jmg],
};
