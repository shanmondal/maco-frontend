import { SBU } from "@/shared/types/sbu";












import { schlatter } from "@/data/principals/schlatter";
import { daido } from "@/data/principals/daido";
import { eatonElectrical } from "@/data/principals/eatonElectrical";
import { gardnerdenver } from "@/data/principals/gardnerdenver";
import { kaneka } from "@/data/principals/kaneka";
import { kepner } from "@/data/principals/kepner";
import { kiene } from "@/data/principals/kiene";
import { vrc } from "@/data/principals/vrc";
import { miller } from "@/data/principals/miller";
import { odg } from "@/data/principals/odg";

export const railwaySolutions: SBU = {
  id: "railways",
  name: "Railways",
  href: "/sbu/railways",
  solutions: [
  schlatter
,
  // daido,
 eatonElectrical,
gardnerdenver,
kaneka,
// kepner,
// kiene,
// miller,
// odg,
 vrc,
  ],
};