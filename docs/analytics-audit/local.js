const { chromium } = require('playwright'); const fs=require('fs'); const LOG=__dirname+'/events.jsonl'; fs.writeFileSync(LOG,'');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext()).newPage();await p.goto('http://127.0.0.1:3123/',{waitUntil:'load',timeout:120000});await p.waitForTimeout(4500);
const ck=await p.evaluate(()=>document.cookie.includes('rs')||document.cookie.length>0);console.log('events from a local machine:',fs.readFileSync(LOG,'utf8').split('\n').filter(Boolean).length,'trace cookie still set (forms keep working):',ck);await b.close()})()
