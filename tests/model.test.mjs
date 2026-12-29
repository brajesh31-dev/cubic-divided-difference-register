import assert from "node:assert/strict";
import test from "node:test";
import {initial,valid,inspect,point,commit,undo,rat} from "../site/model.mjs";
test("all bounded node vectors and probes via direct Lagrange",()=>{
 const x=[-2n,-1n,1n,3n];
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){
  const v=[a,b,c,d];
  const r=inspect({values:v,q:0});
  for(let q=-4;q<=6;q++){
   let n=0n,den=1n;
   for(let i=0;i<4;i++){
    let p=BigInt(v[i]),z=1n;
    for(let j=0;j<4;j++)if(i!==j){p*=BigInt(q)-2n*x[j];z*=2n*(x[i]-x[j]);}
    n=n*z+p*den;den*=z;
   }
   const s=inspect({values:v,q}),got=s.probe;
   assert.equal(BigInt(got.n)*den,n*BigInt(got.d));
   assert.deepEqual(got,r.samples[q+4]);
   assert.ok(got.d>0);
   for(let k=2;k<=got.d;k++)assert.ok(got.n%k!==0||got.d%k!==0);
   const [px,py]=point(q,got);
   assert.equal(px,20+28*(q+4));
   assert.ok(py>=0&&py<=220);
  }
  for(let i=0;i<4;i++)assert.deepEqual(r.samples[Number(x[i])*2+4],rat(v[i]));
 }
});
test("triangle receipts, invalid and zero",()=>{
 assert.deepEqual(inspect(initial).coef,[rat(-2),rat(1),rat(0),rat(-1,40)]);
 assert.deepEqual(inspect(initial).probe,rat(1,20));
 assert.deepEqual(inspect({values:[-2,2,-2,2],q:-3}).probe,rat(7,8));
 assert.deepEqual(inspect({values:[0,0,0,0],q:6}).probe,rat(0));
 for(const s of [null,{}, {values:Array(4),q:0},{values:[0,0,0,3],q:0},
  {values:[0,0,0,0],q:7},{values:[0,0,0,0],q:0.5}]){
  assert.equal(valid(s),false);assert.equal(inspect(s),null);
 }
 assert.deepEqual(rat(-0,-2),{n:0,d:1});
});
test("snapshot transactions",()=>{
 let applied=initial,history=[];
 const d={values:[1,1,1,1],q:6};
 ({applied,history}=commit(applied,d,history));assert.deepEqual(applied,d);
 d.values[0]=2;assert.equal(applied.values[0],1);
 ({applied,history}=commit(applied,{values:[3,0,0,0],q:0},history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 assert.equal(history.length,0);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,{values:[0,0,0,i%2],q:0},history));
 assert.equal(history.length,32);
});
