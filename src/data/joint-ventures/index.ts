
import type { JointVenture } from '@/shared/types/joint-venture';
import { koppernJV } from './koppern';
import { desmetJV } from './desmet';
import { sibreJV } from './sibre';
import { imsJV } from './ims';
import { schlatterJV } from './schlatter';
import { metalockJV } from './metalock';

export const jointVentures: JointVenture[] = [
  koppernJV,desmetJV,sibreJV,imsJV,
  schlatterJV,metalockJV,

];

export const jointVenturesMap = new Map(
  jointVentures.map((jointVenture) => [
    jointVenture.id,
    jointVenture,
  ]),
);