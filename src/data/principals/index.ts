import { esco } from './esco';
import { ansul } from './ansul';
import { eaton } from './eaton';
import { maestro } from './maestro';
import { wireco } from './wireco';
import { minearc } from './minearc';
import { schlatter } from './schlatter';
import { daido } from './daido';
import { eatonElectrical } from './eatonElectrical';
import { gardnerdenver } from './gardnerdenver';
import { kaneka } from './kaneka';
import { kepner } from './kepner';
import { kiene } from './kiene';
import { vrc } from './vrc';
import { miller } from './miller';
import { odg } from './odg';
import { gewes } from './gewes';
import { koba } from './koba';
import { jaure } from './jaure';
import { formosa } from './formosa';
import { reinosa } from './reinosa';
import { miebach } from './miebach';
import { greenproject } from './greenproject';
import { saldotecnica } from './saldotecnica';
import { lTec } from './ltec';
import { deublin } from './deublin';
import { genie } from './genie';
import { npki } from './npki';
import { ikeuchi } from './ikeuchi';
import { vacuworx } from './vacuworx';
import { jmg } from './jmg';
import { mostoil } from './mostoil';
import { hawk } from './hawk';
import { oteco } from './oteco';
import { rimera } from './rimera';
import { taimweser } from './taimweser';
import { cleveland } from './cleveland';
import { conedrive } from './conedrive';

export const principals = [deublin,ansul, wireco, eaton, esco, maestro,minearc,schlatter,
  // daido,
  eatonElectrical,gardnerdenver,
  kaneka,
  // kepner,
  // kiene,
  vrc,
  // miller,
  // odg,
  gewes,koba,jaure,formosa,reinosa,miebach,greenproject,saldotecnica,lTec,genie,npki,vacuworx,jmg,ikeuchi,mostoil,hawk,oteco,rimera,taimweser,cleveland,conedrive,];
export const principalMap = new Map(
  principals.map((principal) => [principal.id, principal])
); 