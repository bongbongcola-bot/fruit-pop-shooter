export const getBest=()=>{try{return Number(localStorage.getItem('fruit-pop-best'))||0;}catch{return 0;}};
export const saveBest=(score)=>{const best=Math.max(getBest(),score);try{localStorage.setItem('fruit-pop-best',String(best));}catch{}return best;};
