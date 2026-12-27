// Each model has its own opening, in normalized door-width / sill-to-roof space.
export const DOOR_PROFILES = {
 'mustang-rtr': { rear: .48, inset: .18, shoulder: .68, top: .96 },
 revuelto: { rear: .42, inset: .17, shoulder: .64, top: .98 },
 svj: { rear: .40, inset: .19, shoulder: .65, top: .98 },
 'huracan-evo': { rear: .40, inset: .18, shoulder: .66, top: .97 },
 urus: { rear: .34, inset: .13, shoulder: .58, top: .98 },
 veneno: { rear: .38, inset: .20, shoulder: .68, top: .97 },
 valhalla: { rear: .42, inset: .18, shoulder: .65, top: .98 },
 valkyrie: { rear: .36, inset: .20, shoulder: .64, top: 1 },
 laferrari: { rear: .40, inset: .17, shoulder: .64, top: .98 },
 chiron: { rear: .43, inset: .15, shoulder: .64, top: .97 },
 'chiron-ss300': { rear: .43, inset: .15, shoulder: .64, top: .97 },
 tourbillon: { rear: .40, inset: .17, shoulder: .63, top: .98 },
 'voiture-noire': { rear: .42, inset: .16, shoulder: .64, top: .97 },
 jesko: { rear: .40, inset: .19, shoulder: .66, top: .98 },
 'utopia-roadster': { rear: .34, inset: .08, shoulder: .85, top: .94 },
 huayra: { rear: .36, inset: .20, shoulder: .64, top: 1 },
 demon: { rear: .48, inset: .14, shoulder: .62, top: .97 },
 m2: { rear: .44, inset: .14, shoulder: .62, top: .97 },
 bmw: { rear: .44, inset: .14, shoulder: .62, top: .97 },
 'm4-competition': { rear: .44, inset: .14, shoulder: .62, top: .97 },
 'm8-competition': { rear: .45, inset: .16, shoulder: .65, top: .97 }
};

// Generic profile for legacy and newly added playable models without a bespoke outline.
const DEFAULT_DOOR_PROFILE = { rear: .42, inset: .16, shoulder: .64, top: .97 };

export function partKind(name) {
 const raw = String(name ?? '');
 const normalized = raw.toLowerCase().replace(/[^a-z0-9]+/g, '_');
 const compact = normalized.replace(/_/g, '');
 if (/seat|seatbelt|bucket/.test(compact)) return 'seat';
 if (/door/.test(compact) && /(left|driver|lf|fl|doorl|_l(?:_|$))/.test(normalized)) return 'left-door';
 if (/door/.test(compact) && /(right|passenger|rf|fr|doorr|_r(?:_|$))/.test(normalized)) return 'right-door';
 if (/dashboard|dash|center.?console|console|cockpit|interior|cabin|(?:^|[_\\s])int(?:[_\\s]|$)/i.test(raw)) return 'interior';
 return '';
}

export function doorOutline(dims, eye, kind, key) {
 const p = DOOR_PROFILES[key] ?? DEFAULT_DOOR_PROFILE;
 const front = dims.doorFront, rear = Math.min(dims.doorRear, eye[2] + p.rear);
 const bottom = dims.sill, top = Math.max(bottom + .35, dims.height * p.top);
 const shoulder = bottom + (top - bottom) * p.shoulder, width = rear - front;
 // CCW viewed in the z/y plane. No cut continues above the roof or into a rear quarter panel.
 const polygon = [[front + width*.08,bottom],[rear-width*.06,bottom],[rear,shoulder],[rear-width*p.inset,top],[front+width*.19,top],[front,shoulder]];
 const inner = Math.max(.66, dims.body - .18);
 return { polygon, inner, front, rear, bottom, top };
}
export function outlineDistances(outline, x, y, z) {
 const values = [-x-outline.inner];
 for (let i=0;i<outline.polygon.length;i++) {
  const a=outline.polygon[i], b=outline.polygon[(i+1)%outline.polygon.length];
  values.push((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(z-a[0]));
 }
 return values;
}
