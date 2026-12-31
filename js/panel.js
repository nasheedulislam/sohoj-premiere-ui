var TREE=[
 ["Tools",["Sohoj Import","Sohoj Remove","Sohoj Organizer","Sohoj Backup","Sohoj Compress","Sohoj Audio","Sohoj Cut"]],
 ["Titles & Typography",["বাংলা ক্যাপশন","বড় শিরোনাম","নিচের নাম","ব্রেকিং শিরোনাম"]],
 ["Transitions",["জুম রিং","ফ্ল্যাশ ট্রানজিশন"]],
 ["Graphic Components",["সাবস্ক্রাইব","প্রগ্রেস বার"]],
 ["Sounds",["হুশ সাউন্ড"]],
 ["My Library",["Add Folder"]],
 ["More",["Manage Packs","Discover Packs"]]
];
var FILES={"বাংলা ক্যাপশন":"caption-bangla.mov","বড় শিরোনাম":"title-big.mov","নিচের নাম":"lower-third.mov","ব্রেকিং শিরোনাম":"breaking-title.mov","জুম রিং":"zoom-ring.mov","ফ্ল্যাশ ট্রানজিশন":"flash-transition.mov","সাবস্ক্রাইব":"subscribe.mov","প্রগ্রেস বার":"progress-bar.mov","হুশ সাউন্ড":"whoosh.wav"};
var BG=["#0b1e2d","#2a1535","#06281c","#330d0d","#0a2a3d","#3d3205","#330d14","#123","#141a2e"];
var tree=document.getElementById("tree"),grid=document.getElementById("grid"),selEl=document.getElementById("sel"),sel=null,cat="Tools";
TREE.forEach(function(g){
 var d=document.createElement("div");d.className="grp";d.textContent=g[0];tree.appendChild(d);
 g[1].forEach(function(name){
  var s=document.createElement("div");s.className="sub"+(name==="Sohoj Import"?" on":"");s.textContent=name;
  s.onclick=function(){document.querySelectorAll(".sub").forEach(function(x){x.classList.remove("on")});s.classList.add("on");cat=g[0];pick(name,g[0]);};
  tree.appendChild(s);
 });
});
function pick(name,group){
 sel={name:name,group:group,file:FILES[name]||null};
 selEl.textContent=name;
 document.getElementById("editName").textContent=name;
 render();
}
function render(){
 var q=document.getElementById("q").value||"";
 grid.innerHTML="";
 TREE.forEach(function(g,gi){g[1].forEach(function(name,ni){
  if(q&&name.indexOf(q)<0)return;
  if(!q&&g[0]!==cat)return;
  var c=document.createElement("div");c.className="card"+(sel&&sel.name===name?" sel":"");
  c.innerHTML='<div class="prev" style="background:'+BG[(gi+ni)%BG.length]+'"><span>'+name+'</span></div><div class="nm">'+name+'<small>'+g[0]+'</small></div>';
  c.onclick=function(){pick(name,g[0]);};
  c.ondblclick=function(){pick(name,g[0]);apply();};
  grid.appendChild(c);
 });});
 if(!grid.children.length)grid.innerHTML='<p class="note">Select an item on the left or type above to search.</p>';
}
function apply(){
 if(!sel){selEl.textContent="আগে একটা item বাছাই করো";return;}
 selEl.textContent="চলছে: "+sel.name+"...";
 parent.postMessage({type:"sp-apply",file:sel.file,tool:sel.file?null:sel.name,track:document.getElementById("track").value},"*");
}
document.getElementById("applyBtn").onclick=apply;
document.getElementById("q").oninput=render;
document.querySelectorAll(".tab").forEach(function(t){t.onclick=function(){
 document.querySelectorAll(".tab").forEach(function(x){x.classList.remove("on")});t.classList.add("on");
 var edit=t.dataset.tab==="edit";
 document.getElementById("grid").hidden=edit;document.getElementById("editPane").hidden=!edit;
};});
document.getElementById("packs").onclick=function(){cat="More";render();selEl.textContent="Sohoj নিজের pack — পরে আসবে";};
document.getElementById("refresh").onclick=function(){parent.postMessage({type:"sp-refresh"},"*");};
window.addEventListener("message",function(e){var d=e.data||{};if(d.type==="sp-result")selEl.textContent=d.result;});
pick("Sohoj Import","Tools");
