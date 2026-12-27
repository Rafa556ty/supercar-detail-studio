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
 it('Utopia: mantém o canto superior traseiro sem um recorte diagonal longo',()=>{
  const outline=doorOutline({doorFront:-1,doorRear:1,body:1,height:1.4,sill:.25},[-.32,.94,.09],'butterfly','utopia-roadster');
  expect(outlineDistances(outline,-1,1.14,.32).every((d:number)=>d>=0)).toBe(true);
  expect(outlineDistances(outline,-.32,.9,.09).every((d:number)=>d>=0)).toBe(false);
 });

 it.each([
  ['FrontLeftDoor','left-door'], ['Door_LF','left-door'], ['door_l','left-door'],
  ['DriverDoorPanel','left-door'], ['FrontRightDoor','right-door'], ['Door_RF','right-door'],
  ['door_r','right-door'], ['PassengerDoorPanel','right-door'],
  ['Cabin_Leather','interior'], ['Center_Console','interior'], ['Dashboard_Main','interior'],
 ])('classifica %s', (name, expected) => {
  expect(partKind(name)).toBe(expected);
 });
 it('usa perfil genérico seguro para modelo novo sem perfil específico',()=>{
  const outline=doorOutline({doorFront:-1,doorRear:1,sill:.25,height:1.4,body:.9},[0,1,0],'swing','future-car');
  expect(outline.polygon).toHaveLength(6);
  expect(outline.rear).toBeCloseTo(.42);
  expect(outlineDistances(outline,-.8,.5,-.5)).toHaveLength(7);
 });
});
