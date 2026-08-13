export const FAILURE_LIMIT=6;
export function scoreShot({matched=0,dropped=0,combo=0}){
  if(matched<3)return {points:0,combo:0};
  const nextCombo=combo+1; const base=matched*100+(matched>=4?100:0)+dropped*200;
  return {points:Math.round(base*(1+(nextCombo-1)*0.25)),combo:nextCombo};
}
export const shouldAddRow=(misses,limit=FAILURE_LIMIT)=>misses>=limit;
export const isDangerous=(bubbles,dangerY)=>bubbles.some(b=>b.y+b.radius>=dangerY);
