const {chromium}=require('playwright');const scene=require('./art.js');const fs=require('fs');
(async()=>{const b=await chromium.launch();
for(const [n,w,h] of [['mm-card',1920,1080],['mm-details',1080,1920]]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.setContent(`<html><body style="margin:0">${scene(w,h)}</body></html>`);
 await p.screenshot({path:`/tmp/ev/${n}.png`});await p.close();}
await b.close();})();
