// returns SVG markup for a scene of given w,h
function scene(w,h){
  const portrait=h>w; const cx=w/2-(portrait?30:0), cy=portrait?h*0.36:h/2, s=portrait?w/1350:Math.min(w,h)/1080;
  let flakes='';
  let seed=7; const r=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
  for(let i=0;i<70;i++){const x=r()*w,y=r()*h,rad=(2+r()*5)*s;flakes+=`<circle cx="${x}" cy="${y}" r="${rad}" fill="#fff" opacity="${0.15+r()*0.35}"/>`}
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
   <radialGradient id="bg" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#34447a"/><stop offset="1" stop-color="#161d33"/></radialGradient>
   <clipPath id="lens"><circle cx="0" cy="0" r="150"/></clipPath>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  ${flakes}
  <g transform="translate(${cx},${cy+40*s}) scale(${s*1.15})">
    <!-- floor glow -->
    <ellipse cx="0" cy="250" rx="420" ry="40" fill="#0e1426" opacity=".6"/>
    <!-- big present -->
    <g transform="translate(-170,40)">
      <rect x="-150" y="-120" width="300" height="330" rx="16" fill="#c8463d"/>
      <rect x="-24" y="-120" width="48" height="330" fill="#e0a526"/>
      <rect x="-150" y="20" width="300" height="44" fill="#e0a526"/>
      <rect x="-165" y="-160" width="330" height="70" rx="12" fill="#d9574d"/>
      <rect x="-24" y="-160" width="48" height="70" fill="#f0bd45"/>
      <path d="M0,-160 C-60,-250 -150,-220 -110,-175 C-90,-155 -40,-160 0,-160 Z" fill="#f0bd45"/>
      <path d="M0,-160 C60,-250 150,-220 110,-175 C90,-155 40,-160 0,-160 Z" fill="#e0a526"/>
      <!-- crooked tape -->
      <rect x="60" y="-60" width="110" height="26" fill="#f7f5ef" opacity=".85" transform="rotate(-23 115 -47)"/>
      <rect x="-140" y="120" width="96" height="24" fill="#f7f5ef" opacity=".85" transform="rotate(17 -92 132)"/>
    </g>
    <!-- small present -->
    <g transform="translate(110,150)">
      <rect x="-90" y="-80" width="180" height="140" rx="12" fill="#4257b2"/>
      <rect x="-16" y="-80" width="32" height="140" fill="#f7f5ef"/>
      <rect x="-100" y="-104" width="200" height="40" rx="9" fill="#5068c9"/>
      <rect x="-16" y="-104" width="32" height="40" fill="#fff"/>
    </g>
    <!-- elf hat on small present -->
    <g transform="translate(95,-10) rotate(8)">
      <path d="M-70,0 C-40,-90 10,-170 90,-150 C40,-120 30,-60 70,0 Z" fill="#2f8a3e"/>
      <rect x="-80" y="-14" width="160" height="34" rx="17" fill="#f7f5ef"/>
      <circle cx="92" cy="-150" r="22" fill="#f7f5ef"/>
    </g>
    <!-- magnifier -->
    <g transform="translate(330,-230) rotate(-30) scale(.85)">
      <rect x="-22" y="150" width="44" height="200" rx="22" fill="#e0a526"/>
      <rect x="-30" y="140" width="60" height="40" rx="10" fill="#b88512"/>
      <circle cx="0" cy="0" r="165" fill="#e0a526"/>
      <circle cx="0" cy="0" r="140" fill="#cfe1ff" opacity=".35"/>
      <circle cx="0" cy="0" r="140" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>
      <path d="M-80,-60 A100,100 0 0 1 -20,-110" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".7"/>
      <text x="0" y="55" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="170" fill="#1f2a44" transform="rotate(30)">?</text>
    </g>
  </g>
</svg>`}
module.exports=scene;
