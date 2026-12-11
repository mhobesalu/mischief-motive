const { chromium } = require('playwright');
const fs = require('fs');
// usage: node compose.js spec.json
const spec = JSON.parse(fs.readFileSync(process.argv[2]));
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:1320,height:2868}, deviceScaleFactor:1 });
  for (const s of spec.shots) {
    const img = 'data:image/png;base64,' + fs.readFileSync(s.raw).toString('base64');
    const t = spec.theme;
    const html = `<!doctype html><html><head><style>
      *{margin:0;box-sizing:border-box}
      body{width:1320px;height:2868px;overflow:hidden;background:${t.bg};font-family:'Inter Display','Inter',sans-serif;position:relative}
      .glow{position:absolute;inset:0;background:radial-gradient(1200px 900px at 50% 0%, ${t.glow}, transparent 70%)}
      .head{position:absolute;top:150px;left:0;right:0;text-align:center;padding:0 70px}
      h1{font-size:118px;line-height:1.06;font-weight:800;color:${t.h1};letter-spacing:-2px}
      h1 span{color:${t.accent};display:block}
      .pill{display:inline-block;margin-top:46px;padding:20px 44px;border-radius:999px;background:${t.pillBg};color:${t.pillFg};font-size:46px;font-weight:600}
      .phone{position:absolute;left:90px;top:${s.top||820}px;width:1140px;height:2400px;border-radius:72px;overflow:hidden;
        box-shadow:0 40px 120px rgba(0,0,0,.45);border:14px solid ${t.frame};background:${t.app||"#fff"}}
      .phone img{width:100%;display:block;margin-top:${-(s.offsetY||0)*1112/1320}px}
    </style></head><body><div class="glow"></div>
      <div class="head"><h1>${s.h1}<span>${s.h2}</span></h1>${s.pill?`<div class="pill">${s.pill}</div>`:''}</div>
      <div class="phone"><img src="${img}"></div></body></html>`;
    await p.setContent(html); await p.waitForTimeout(150);
    await p.screenshot({ path: s.out });
    console.log('wrote', s.out);
  }
  await b.close();
})();
