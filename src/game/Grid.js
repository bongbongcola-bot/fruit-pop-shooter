export class Grid {
  constructor({ rows = 14, cols = 9, radius = 20, originX = 0, originY = 0 } = {}) {
    Object.assign(this, { rows, cols, radius, originX, originY });
    this.rowHeight = radius * Math.sqrt(3);
    this.cells = Array.from({ length: rows }, () => Array(cols).fill(null));
  }

  isValid(row, col) { return row >= 0 && row < this.rows && col >= 0 && col < this.cols; }
  get(row, col) { return this.isValid(row, col) ? this.cells[row][col] : null; }
  set(row, col, value) { if (!this.isValid(row, col)) return false; this.cells[row][col] = value; return true; }
  clear(row, col) { return this.set(row, col, null); }
  cellCenter(row, col) {
    return { x: this.originX + this.radius + col * this.radius * 2 + (row % 2 ? this.radius : 0), y: this.originY + this.radius + row * this.rowHeight };
  }
  neighbors(row, col) {
    const dirs = row % 2
      ? [[-1,0],[-1,1],[0,-1],[0,1],[1,0],[1,1]]
      : [[-1,-1],[-1,0],[0,-1],[0,1],[1,-1],[1,0]];
    return dirs.map(([dr, dc]) => ({ row: row + dr, col: col + dc })).filter(c => this.isValid(c.row, c.col));
  }
  occupied() {
    const out=[]; for(let row=0;row<this.rows;row++) for(let col=0;col<this.cols;col++) if(this.cells[row][col] != null) out.push({row,col,type:this.cells[row][col]}); return out;
  }
  findNearestEmpty(x, y, candidates = null) {
    const pool = candidates ?? Array.from({length:this.rows*this.cols},(_,i)=>({row:Math.floor(i/this.cols),col:i%this.cols}));
    return pool.filter(c => this.isValid(c.row,c.col) && this.get(c.row,c.col)==null)
      .map(c => ({...c, d:(this.cellCenter(c.row,c.col).x-x)**2+(this.cellCenter(c.row,c.col).y-y)**2}))
      .sort((a,b)=>a.d-b.d)[0] ? (({row,col})=>({row,col}))(pool.filter(c => this.isValid(c.row,c.col) && this.get(c.row,c.col)==null)
      .map(c => ({...c, d:(this.cellCenter(c.row,c.col).x-x)**2+(this.cellCenter(c.row,c.col).y-y)**2})).sort((a,b)=>a.d-b.d)[0]) : null;
  }
  addTopRow(values) {
    this.cells.pop(); this.cells.unshift(Array.from({length:this.cols},(_,i)=>values[i] ?? null));
  }
}
