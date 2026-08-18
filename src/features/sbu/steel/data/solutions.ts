import { SBU } from "@/shared/types/sbu";


import { gewes } from "@/data/principals/gewes";
import { koba } from "@/data/principals/koba";
import { ansul } from "@/data/principals/ansul";
import { jaure } from "@/data/principals/jaure";
import { formosa } from "@/data/principals/formosa";
import { reinosa } from "@/data/principals/reinosa";
import { miebach } from "@/data/principals/miebach";
import { greenproject } from "@/data/principals/greenproject";
import { saldotecnica } from "@/data/principals/saldotecnica";
import { lTec } from "@/data/principals/ltec";
import { deublin } from "@/data/principals/deublin";
import { genie } from "@/data/principals/genie";
export const steelSolutions: SBU = {
  id: "steel",
  name: "Steel",
  href: "/sbu/steel",
  solutions: [
     deublin,
jaure,
gewes,
reinosa,
 koba,
 formosa,
 miebach,
 greenproject,
 saldotecnica,
 lTec,
 genie,

  
  ],
};