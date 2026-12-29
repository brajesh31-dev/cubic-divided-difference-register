export const xs=[-2,-1,1,3];
export const initial={values:[-2,-1,1,2],q:0};
export const presets=[initial,{values:[0,0,0,0],q:1},{values:[2,1,0,-2],q:3},
 {values:[-2,2,-2,2],q:-3},{values:[1,1,1,1],q:6}];
const gcd=(a,b)=>b?gcd(b,a%b):a;
export function rat(n,d=1){
 if(!d)throw RangeError("zero denominator");
 if(n===0)return {n:0,d:1};
 const g=gcd(Math.abs(n),Math.abs(d)),sign=d<0?-1:1;
 return {n:sign*n/g,d:Math.abs(d)/g};
}
const add=(a,b)=>rat(a.n*b.d+b.n*a.d,a.d*b.d);
const sub=(a,b)=>rat(a.n*b.d-b.n*a.d,a.d*b.d);
const mul=(a,b)=>rat(a.n*b.n,a.d*b.d);
export const format=r=>r.d===1?String(r.n):r.n+"/"+r.d;
export function valid(s){
 return !!s&&Array.isArray(s.values)&&s.values.length===4&&
  [0,1,2,3].every(i=>Number.isInteger(s.values[i])&&Math.abs(s.values[i])<=2)&&
  Number.isInteger(s.q)&&s.q>=-4&&s.q<=6;
}
export function triangle(values){
 const rows=[values.map(v=>rat(v))];
 for(let k=1;k<4;k++){
  const prev=rows[k-1],next=[];
  for(let i=0;i<4-k;i++){
   const t=sub(prev[i+1],prev[i]);next.push(rat(t.n,t.d*(xs[i+k]-xs[i])));
  }
  rows.push(next);
 }
 return rows;
}
export function evaluation(coef,q){
 const x=rat(q,2);
 let v=coef[3];
 for(let i=2;i>=0;i--)v=add(coef[i],mul(sub(x,rat(xs[i])),v));
 return v;
}
export const point=(q,r)=>[20+28*(q+4),110-12*r.n/r.d];
export function inspect(s){
 if(!valid(s))return null;
 const rows=triangle(s.values),coef=rows.map(row=>row[0]);
 return {rows,coef,probe:evaluation(coef,s.q),
  samples:Array.from({length:11},(_,i)=>evaluation(coef,i-4))};
}
const clone=s=>({values:[...s.values],q:s.q});
export const equal=(a,b)=>valid(a)&&valid(b)&&a.q===b.q&&a.values.every((v,i)=>v===b.values[i]);
export function commit(applied,draft,history){
 if(!valid(draft)||equal(applied,draft))return {applied,history};
 return {applied:clone(draft),history:[...history,clone(applied)].slice(-32)};
}
export function undo(applied,history){
 if(!history.length)return {applied,history};
 return {applied:clone(history.at(-1)),history:history.slice(0,-1)};
}
