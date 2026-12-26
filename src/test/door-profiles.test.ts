import { describe, expect, it } from 'vitest';
// @ts-expect-error The original game's browser modules are JavaScript.
import { DOOR_PROFILES, doorOutline, outlineDistances, partKind } from '../../public/game/door-profiles.js';
describe('Portas individuais', () => {
 for (const key of Object.keys(DOOR_PROFILES)) {
  it(`${key}: recorte não alcança banco, teto ou paralama traseiro`, () => {
   const dims={doorFront:-1,doorRear:1,body:1,height:1.4,sill:.25};
   const outline=doorOutline(dims,[-.36,1,.1],'swing',key);
   const contains=(x:number,y:number,z:number)=>outlineDistances(outline,x,y,z).every((d:number)=>d>=0);
   expect(contains(-.36,.65,.1)).toBe(false);
   expect(contains(-1,1.6,.1)).toBe(false);
   expect(contains(-1,.8,1.1)).toBe(false);
   expect(contains(-1,.7,-.2)).toBe(true);
  });
 }
 it('mantém bancos e cintos separados da porta',()=>{
  expect(partKind('seat_FR')).toBe('seat'); expect(partKind('SeatBelt_Geo')).toBe('seat');
  expect(partKind('DoorLF_Interior')).toBe('left-door'); expect(partKind('DoorRF_Interior')).toBe('right-door');
 });
});
