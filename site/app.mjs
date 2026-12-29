import {initial,presets,valid,inspect,point,rat,format,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
const clone=s=>({values:[...s.values],q:s.q});
let applied=clone(initial),draft=clone(initial),history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function draw(id,r,s){
 const svg=$(id);svg.replaceChildren();
 svg.append(node("line",{x1:20,x2:300,y1:110,y2:110,class:"axis"}));
 if(!r)return;
 const points=r.samples.map((v,i)=>point(i-4,v));
 svg.append(node("polyline",{points:points.map(p=>p.join(",")).join(" "),class:"curve"}));
 points.forEach(([cx,cy],i)=>{
  const k=i-4;
  svg.append(node("circle",{cx,cy,r:[-4,-2,2,6].includes(k)?4:2.5,
   class:"sample","data-q":k}));
 });
 const [cx,cy]=point(s.q,r.probe);
 svg.append(node("rect",{x:cx-4,y:cy-4,width:8,height:8,class:"probe"}));
}
const receipt=(s,r)=>"Newton: "+r.coef.map(format).join(", ")+
 " · f("+format(rat(s.q,2))+") = "+format(r.probe);
function table(r){
 $("rows").replaceChildren();
 r.rows.forEach((row,i)=>{
  const tr=document.createElement("tr"),th=document.createElement("th");
  th.scope="row";th.textContent=i;tr.append(th);
  for(let j=0;j<4;j++){
   const td=document.createElement("td");td.textContent=row[j]?format(row[j]):"—";
   tr.append(td);
  }
  $("rows").append(tr);
 });
}
function sync(){
 draft.values.forEach((v,i)=>$("v"+i).value=String(v));$("q").value=String(draft.q);
}
function refresh(message){
 const a=inspect(applied),d=inspect(draft);draw("graph",a,applied);draw("draft-graph",d,draft);
 text("applied-receipt",receipt(applied,a));table(a);text("q-label",format(rat(draft.q,2)));
 if(d){
  text("draft-receipt",receipt(draft,d));$("apply").disabled=equal(applied,draft);
  text("status",message);
 }else{
  text("draft-receipt","Invalid draft");$("apply").disabled=true;
  text("status","Use integer node values −2 through 2");
 }
 $("undo").disabled=!history.length;text("history",history.length);
}
for(let i=0;i<4;i++){
 const el=$("v"+i);
 el.addEventListener("input",()=>{
  draft.values[i]=el.value===""?NaN:Number(el.value);refresh("Draft changed");
 });
}
$("q").addEventListener("input",()=>{draft.q=Number($("q").value);refresh("Probe changed");});
const labels=["Rising cubic","Zero","Falling","Alternating","Constant"];
presets.forEach((s,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;b.textContent=labels[i];
 b.addEventListener("click",()=>{draft=clone(s);sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft=clone(applied);sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied=clone(initial);draft=clone(initial);history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
