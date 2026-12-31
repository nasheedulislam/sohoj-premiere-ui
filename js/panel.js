var cs=new CSInterface(),sel=null,statusEl=document.getElementById("status"),selEl=document.getElementById("sel");
function filter(){var cat=document.querySelector(".cat.on").dataset.cat,q=document.getElementById("q").value;
document.querySelectorAll(".card").forEach(function(c){c.style.display=((cat==="সব"||c.dataset.cat===cat)&&c.dataset.name.indexOf(q)>-1)?"":"none";});}
document.querySelectorAll(".cat").forEach(function(el){el.onclick=function(){document.querySelectorAll(".cat").forEach(function(x){x.classList.remove("on")});el.classList.add("on");filter();};});
document.getElementById("q").oninput=filter;
document.querySelectorAll(".card").forEach(function(card){card.onclick=function(){document.querySelectorAll(".card").forEach(function(x){x.classList.remove("sel")});card.classList.add("sel");sel=card;selEl.textContent="বাছাই: "+card.dataset.name;};});
document.getElementById("applyBtn").onclick=function(){if(!sel){selEl.textContent="আগে একটা preset বাছাই করো";return;}
selEl.textContent="বসাচ্ছি: "+sel.dataset.name+"...";
parent.postMessage({type:"sp-apply",file:sel.dataset.file,track:document.getElementById("track").value},"*");};
document.getElementById("importBtn").onclick=function(){selEl.textContent="নিজের preset import এখনো হয় না";};
window.addEventListener("message",function(e){var d=e.data||{};if(d.type==="sp-result")selEl.textContent=(d.result&&d.result.indexOf("OK:")===0)?"বসেছে playhead-এ":"হয় নাই — "+d.result;});