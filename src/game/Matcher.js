export function connectedGroup(grid, startRow, startCol, predicate) {
  if (!grid.isValid(startRow,startCol) || !predicate(startRow,startCol)) return [];
  const result=[], queue=[{row:startRow,col:startCol}], seen=new Set([`${startRow},${startCol}`]);
  while(queue.length){ const cell=queue.shift(); result.push(cell); for(const n of grid.neighbors(cell.row,cell.col)){ const key=`${n.row},${n.col}`; if(!seen.has(key)&&predicate(n.row,n.col)){seen.add(key);queue.push(n);} } }
  return result;
}
export function findMatch(grid,row,col,min=3){
  const type=grid.get(row,col); if(type==null)return [];
  const group=connectedGroup(grid,row,col,(r,c)=>grid.get(r,c)===type);
  return group.length>=min?group:[];
}
