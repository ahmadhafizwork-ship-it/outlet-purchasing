importScripts('ara-data.js');
(function(){
  var bin=atob(self.ARA_B64),u=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  self.ARA_B64=null;
  var f=self.fetch.bind(self);
  self.fetch=function(url,o){
    if(String(url).indexOf('ara.traineddata')>-1)return Promise.resolve(new Response(u.slice()));
    return f(url,o);
  };
})();
importScripts('worker.min.js');
