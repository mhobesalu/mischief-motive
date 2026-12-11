const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport:{width:440,height:956}, deviceScaleFactor:3, isMobile:true, hasTouch:true });
  await ctx.addInitScript(()=>{
    const fn = new Proxy({}, {get:()=>async()=>({})});
    window.Capacitor = { isNativePlatform:()=>true, getPlatform:()=>'ios', Plugins:new Proxy({}, {get:()=>fn}), registerPlugin:()=>fn };
    let x=12345; Math.random=()=>{x=(x*1103515245+12345)%2147483648; return x/2147483648;}; localStorage.setItem('mm.unlocked','true'); localStorage.setItem('mm.seenHow','true');
  });
  const p = await ctx.newPage();
  await p.route(/^https?:/, r => r.abort());
  p.on('pageerror', e=>console.log('ERR',e.message));
  await p.goto('file:///tmp/mm/index.html'); await p.waitForTimeout(800);
  await p.click('#btnNew'); await p.waitForTimeout(400);
  await p.screenshot({ path:'/tmp/shots/mm-raw-new.png' });
  await p.click('#levelOpts >> text=Medium');
  await p.click('#themeOpts >> text=Trouble in the Elf Workshop');
  await p.click('#btnStart'); await p.waitForTimeout(2500);
  await p.evaluate(()=>scrollTo(0,0));
  await p.screenshot({ path:'/tmp/shots/mm-raw-case.png' });
  for (let i=0;i<+process.env.H;i++){ await p.evaluate(()=>document.querySelector('#btnHint').click()); await p.waitForTimeout(120); }
  await p.evaluate(()=>document.querySelector('#toast')&&(document.querySelector('#toast').style.display='none'));
  await p.evaluate(()=>{const g=document.querySelector('#gridwrap'); scrollTo(0, g.getBoundingClientRect().top+scrollY-60);});
  await p.waitForTimeout(300);
  await p.screenshot({ path:'/tmp/shots/mm-raw-grid.png' });
  await p.evaluate(()=>{const g=document.querySelector('#clueCard'); scrollTo(0, g.getBoundingClientRect().top+scrollY-60);});
  await p.waitForTimeout(300);
  await p.screenshot({ path:'/tmp/shots/mm-raw-clues.png' });
  // solve with hints
  for (let i=0;i<120;i++){ if (await p.evaluate(()=>document.querySelector('#mWin').classList.contains('open'))) break; await p.evaluate(()=>document.querySelector('#btnHint').click()); await p.waitForTimeout(120); }
  const opts = await p.evaluate(()=>[...document.querySelectorAll('#whoSel option')].map(o=>o.value).filter(v=>v!==''));
  if (!(await p.evaluate(()=>document.querySelector('#mWin').classList.contains('open')))) for (const v of opts){ await p.selectOption('#whoSel', v); await p.evaluate(()=>document.querySelector('#btnCheck').click()); await p.waitForTimeout(1200); if (await p.evaluate(()=>document.querySelector('#mWin').classList.contains('open'))) { console.log('won with', v); break; } }
  await p.evaluate(()=>{const t=document.querySelector('#winText'); if(t) t.textContent='No hints, no checks. Flawless detective work.';});
  console.log('win open?', await p.evaluate(()=>document.querySelector('#mWin').classList.contains('open')));
  await p.evaluate(()=>{const t=document.querySelector('#toast'); if(t) t.style.display='none';});
  await p.screenshot({ path:'/tmp/shots/mm-raw-end.png' });
  console.log(await p.evaluate(()=>document.querySelector('#caseCard').innerText.slice(0,500)));
  await b.close();
})();
