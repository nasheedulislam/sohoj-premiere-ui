function CSInterface(){}
CSInterface.prototype.evalScript=function(script,cb){
 if(window.__adobe_cep__)window.__adobe_cep__.evalScript(script,cb||function(){});
 else if(cb)cb("ERR: Premiere-এর বাইরে চলছে");
};
CSInterface.prototype.getSystemPath=function(){
 var p=decodeURIComponent(window.location.pathname);
 return p.substring(0,p.lastIndexOf("/"));
};
