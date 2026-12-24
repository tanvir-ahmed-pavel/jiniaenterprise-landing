const { chromium } = require('playwright'); const fs=require('fs'); const LOG=__dirname+'/events.jsonl';
const read=()=>fs.readFileSync(LOG,'utf8').split('\n').filter(Boolean).flatMap(l=>{const r=JSON.parse(l);const b=JSON.parse(r.body);return b.events.map(e=>({...e,_ct:r.ct}))});
(async()=>{
 fs.writeFileSync(LOG,'');const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1280,height:800}}); const page=await ctx.newPage();
 page.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,120)));
 await page.goto('http://127.0.0.1:3123/?utm_source=google&utm_medium=cpc&utm_campaign=eid',{referer:'https://www.google.com/',waitUntil:'load',timeout:120000});
 await page.waitForTimeout(3500);
 let ev=read(); console.log('A first load:',ev.map(e=>e.type+' '+e.path+(e.utm_campaign?' utm='+e.utm_campaign:'')+(e.referrer?' ref='+e.referrer:'')));
 // client-side navigation
 const links=await page.$$eval('a[href^="/"]',as=>[...new Set(as.map(a=>a.getAttribute('href')))].filter(h=>h&&h!=='/'&&!h.startsWith('/#')).slice(0,6)); console.log('links',links);
 await page.evaluate(h=>document.querySelector(`a[href="${h}"]`).click(),links[0]); await page.waitForTimeout(3500);
 ev=read(); console.log('B after nav 1:',ev.slice(1).map(e=>e.type+' '+e.path+' sess='+e.session_id.slice(0,6)+(e.utm_campaign?' utm='+e.utm_campaign:'')+(e.referrer?' ref='+e.referrer:'')));
 // scroll to bottom
 await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight)); await page.waitForTimeout(3000);
 const n1=read().filter(e=>e.type==='scroll').length; console.log('C scroll events on page 2:',n1);
 // third page, scroll again
 const l2=await page.$$eval('a[href^="/"]',as=>[...new Set(as.map(a=>a.getAttribute('href')))].filter(h=>h&&h!=='/'&&!h.startsWith('/#')&&h!=='/about')[0]); console.log('second link',l2); await page.evaluate(h=>document.querySelector(`a[href="${h}"]`).click(),l2); await page.waitForTimeout(3000);
 await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight)); await page.waitForTimeout(3000);
 console.log('D scroll events after page 3 (expect 2):',read().filter(e=>e.type==='scroll').length);
 // tel click
 await page.evaluate(()=>{const a=document.createElement('a');a.href='tel:+8801711000000';a.id='t';a.textContent='call';document.body.prepend(a);a.addEventListener('click',e=>e.preventDefault())}); await page.evaluate(()=>document.querySelector('#t').click()); await page.waitForTimeout(3000);
 console.log('E call_click:',read().filter(e=>e.type==='call_click').map(e=>e.name));
 // unload: navigate away; pending events flush with sendBeacon
 await page.evaluate(()=>{document.querySelector('#t').click()}); await page.goto('about:blank'); await page.waitForTimeout(1500);
 const all=read(); const pv=all.filter(e=>e.type==='page_view'); console.log('F total events',all.length,'page_views',pv.map(e=>e.path),'content-type',[...new Set(all.map(e=>e._ct))]);
 console.log('G unique sessions',new Set(all.map(e=>e.session_id)).size,'visitors',new Set(all.map(e=>e.visitor_id)).size);
 console.log('H sample event keys',Object.keys(all[0]));
 await b.close();
})();
