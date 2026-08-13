export function findFloating(grid) {
  const connected=new Set(), queue=[];
  for(let col=0;col<grid.cols;col++) if(grid.get(0,col)!=null){const k=`0,${col}`;connected.add(k);queue.push({row:0,col});}
  while(queue.length){const c=queue.shift();for(const n of grid.neighbors(c.row,c.col)){const k=`${n.row},${n.col}`;if(grid.get(n.row,n.col)!=null&&!connected.has(k)){connected.add(k);queue.push(n);}}}
  return grid.occupied().filter(c=>!connected.has(`${c.row},${c.col}`)).map(({row,col})=>({row,col}));
}
