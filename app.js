/* ClearFrame — eyewear store. All data lives in the browser (localStorage). */
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+n.toFixed(2).replace(/\.00$/,'');
const store={get(k,d){try{const v=localStorage.getItem('cf_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('cf_'+k,JSON.stringify(v))}};

/* ---------- catalogue ---------- */
const COLORS={Jet:'#1d1d1f',Tortoise:'#7a4a21',Crystal:'#c9d6d2',Navy:'#22355e',Burgundy:'#6e2233',Olive:'#5c6644',Blush:'#e3a7a0',Gold:'#c39a3b',Silver:'#9aa3a8',Teal:'#0e5a54',Honey:'#c98a3d',Slate:'#4a5560'};
const FRAMES=[
{id:'meridian',name:'Meridian',shape:'Rectangle',type:'Optical',material:'Acetate',colors:['Jet','Tortoise','Navy'],price:95,was:129,rating:4.9,reviews:2143,width:138,lens:52,bridge:19,temple:142,img:'220453.jpg',faces:['Round','Oval','Heart'],badge:'Bestseller',desc:'Our signature rectangle in hand-polished Italian acetate with spring hinges that flex with you all day.'},
{id:'atlas',name:'Atlas',shape:'Square',type:'Optical',material:'Acetate',colors:['Jet','Crystal','Olive'],price:105,was:139,rating:4.8,reviews:1876,width:141,lens:53,bridge:20,temple:145,img:'262391.jpg',faces:['Round','Oval'],badge:'',desc:'A bold, architectural square that sharpens softer features. Five-barrel hinges, built to last a decade.'},
{id:'lumen',name:'Lumen',shape:'Round',type:'Optical',material:'Metal',colors:['Gold','Silver','Jet'],price:89,was:119,rating:4.8,reviews:1542,width:132,lens:49,bridge:21,temple:140,img:'3762807.jpg',faces:['Square','Heart','Oval'],badge:'',desc:'Feather-light round wire frames with adjustable nose pads and a warm brushed-metal finish.'},
{id:'violet',name:'Violet',shape:'Cat-Eye',type:'Optical',material:'Acetate',colors:['Burgundy','Jet','Blush'],price:99,was:135,rating:4.9,reviews:1968,width:136,lens:51,bridge:18,temple:140,img:'2726111.jpg',faces:['Round','Square','Oval'],badge:'New',desc:'A lifted cat-eye with a sculpted brow line — vintage glamour, modern comfort.'},
{id:'harbor',name:'Harbor',shape:'Wayfarer',type:'Sunglasses',material:'Acetate',colors:['Jet','Tortoise','Teal'],price:85,was:115,rating:4.7,reviews:2210,width:140,lens:53,bridge:20,temple:145,img:'343717.jpg',faces:['Oval','Round','Square'],badge:'Bestseller',desc:'The timeless wayfarer, rebalanced for all-day wear with polarised CR-39 sun lenses.'},
{id:'solstice',name:'Solstice',shape:'Aviator',type:'Sunglasses',material:'Metal',colors:['Gold','Silver','Jet'],price:115,was:149,rating:4.8,reviews:1324,width:142,lens:58,bridge:15,temple:140,img:'46710.jpg',faces:['Square','Heart','Oval'],badge:'',desc:'Classic teardrop aviators with gradient lenses and double-bridge detailing.'},
{id:'fern',name:'Fern',shape:'Oval',type:'Optical',material:'Acetate',colors:['Olive','Tortoise','Crystal'],price:79,was:105,rating:4.6,reviews:864,width:133,lens:50,bridge:19,temple:140,img:'3762806.jpg',faces:['Square','Heart'],badge:'',desc:'Soft oval curves in plant-based bio-acetate. Gentle on the nose, easy on the planet.'},
{id:'beacon',name:'Beacon',shape:'Browline',type:'Optical',material:'Mixed',colors:['Jet','Tortoise','Navy'],price:109,was:145,rating:4.8,reviews:1107,width:139,lens:52,bridge:20,temple:143,img:'1239291.jpg',faces:['Oval','Heart','Round'],badge:'',desc:'A confident browline that frames the eyes like a headline. Acetate top, fine metal rim below.'},
{id:'drift',name:'Drift',shape:'Round',type:'Sunglasses',material:'Acetate',colors:['Honey','Tortoise','Jet'],price:92,was:125,rating:4.7,reviews:743,width:135,lens:50,bridge:21,temple:142,img:'794064.jpg',faces:['Square','Oval','Heart'],badge:'New',desc:'Retro round sun frames with warm amber lenses — festival-ready, prescription-friendly.'},
{id:'cinder',name:'Cinder',shape:'Rectangle',type:'Optical',material:'Titanium',colors:['Slate','Jet','Silver'],price:149,was:189,rating:4.9,reviews:692,width:137,lens:52,bridge:19,temple:144,img:'845457.jpg',faces:['Round','Oval','Heart'],badge:'Premium',desc:'Aerospace-grade titanium at just 14 grams. Hypoallergenic, corrosion-proof, nearly unbreakable.'},
{id:'poppy',name:'Poppy',shape:'Cat-Eye',type:'Sunglasses',material:'Acetate',colors:['Blush','Burgundy','Jet'],price:88,was:118,rating:4.6,reviews:529,width:137,lens:52,bridge:18,temple:140,img:'1729931.jpg',faces:['Round','Oval'],badge:'',desc:'Playful upswept sun frames that turn every pavement into a runway.'},
{id:'nomad',name:'Nomad',shape:'Wayfarer',type:'Optical',material:'Acetate',colors:['Tortoise','Jet','Olive'],price:82,was:109,rating:4.7,reviews:1455,width:139,lens:52,bridge:20,temple:144,img:'2269872.jpg',faces:['Oval','Square','Round'],badge:'',desc:'The everyday wayfarer in rich tortoise acetate, with a keyhole bridge that sits just right.'},
{id:'orbit',name:'Orbit',shape:'Round',type:'Optical',material:'Acetate',colors:['Crystal','Jet','Honey'],price:94,was:124,rating:4.8,reviews:918,width:134,lens:50,bridge:20,temple:141,img:'947885.jpg',faces:['Square','Heart','Oval'],badge:'',desc:'Perfect circles in translucent crystal acetate — bookish, bold, unmistakable.'},
{id:'vertex',name:'Vertex',shape:'Square',type:'Sunglasses',material:'Acetate',colors:['Jet','Navy','Slate'],price:98,was:132,rating:4.7,reviews:601,width:143,lens:54,bridge:19,temple:146,img:'2690323.jpg',faces:['Round','Oval'],badge:'',desc:'Oversized square sun frames with flat-top attitude and full UV400 protection.'},
{id:'willow',name:'Willow',shape:'Oval',type:'Optical',material:'Metal',colors:['Gold','Blush','Silver'],price:86,was:112,rating:4.7,reviews:477,width:131,lens:49,bridge:19,temple:138,img:'871494.jpg',faces:['Square','Heart'],badge:'New',desc:'Delicate oval wire frames that disappear on the face — until the light catches them.'},
{id:'granite',name:'Granite',shape:'Rectangle',type:'Optical',material:'Acetate',colors:['Slate','Jet','Navy'],price:91,was:121,rating:4.6,reviews:733,width:140,lens:53,bridge:19,temple:145,img:'1181676.jpg',faces:['Round','Oval'],badge:'',desc:'A wider rectangle for broader faces, in stone-washed matte acetate.'},
{id:'marigold',name:'Marigold',shape:'Cat-Eye',type:'Optical',material:'Acetate',colors:['Honey','Tortoise','Blush'],price:97,was:128,rating:4.8,reviews:655,width:135,lens:51,bridge:18,temple:140,img:'1926769.jpg',faces:['Round','Square','Heart'],badge:'',desc:'Golden-hour hues in a softened cat-eye silhouette with hand-riveted hinges.'},
{id:'fjord',name:'Fjord',shape:'Aviator',type:'Optical',material:'Titanium',colors:['Silver','Slate','Gold'],price:139,was:175,rating:4.8,reviews:388,width:141,lens:56,bridge:16,temple:142,img:'1549200.jpg',faces:['Square','Oval','Heart'],badge:'Premium',desc:'A clear-lens aviator in brushed titanium — the pilot look, office approved.'},
{id:'ember',name:'Ember',shape:'Browline',type:'Sunglasses',material:'Mixed',colors:['Tortoise','Jet','Burgundy'],price:102,was:136,rating:4.7,reviews:512,width:140,lens:53,bridge:20,temple:144,img:'167703.jpg',faces:['Oval','Round','Heart'],badge:'',desc:'Browline sun frames with polarised lenses and a warm tortoise brow bar.'},
{id:'petal',name:'Petal',shape:'Round',type:'Optical',material:'Acetate',colors:['Blush','Crystal','Burgundy'],price:84,was:110,rating:4.6,reviews:441,width:132,lens:49,bridge:20,temple:139,img:'2144299.jpg',faces:['Square','Heart','Oval'],badge:'',desc:'Soft blush rounds with a gentle keyhole bridge — made for long reading days.'},
{id:'cobalt',name:'Cobalt',shape:'Square',type:'Optical',material:'Acetate',colors:['Navy','Jet','Teal'],price:93,was:123,rating:4.7,reviews:586,width:138,lens:52,bridge:20,temple:143,img:'936229.jpg',faces:['Round','Oval'],badge:'',desc:'Deep cobalt squares with a polished finish that shifts from navy to ink in the light.'},
{id:'sahara',name:'Sahara',shape:'Wayfarer',type:'Sunglasses',material:'Acetate',colors:['Honey','Tortoise','Jet'],price:87,was:116,rating:4.6,reviews:698,width:141,lens:54,bridge:20,temple:145,img:'46710.jpg',faces:['Oval','Square','Round'],badge:'',desc:'Sun-baked honey tones and gradient brown lenses for golden afternoons.'},
{id:'quill',name:'Quill',shape:'Rectangle',type:'Optical',material:'Metal',colors:['Silver','Gold','Slate'],price:89,was:117,rating:4.6,reviews:402,width:136,lens:52,bridge:18,temple:142,img:'262391.jpg',faces:['Round','Heart','Oval'],badge:'',desc:'Slim metal rectangles with floating nose pads — barely there, always sharp.'},
{id:'juniper',name:'Juniper',shape:'Oval',type:'Sunglasses',material:'Acetate',colors:['Olive','Jet','Tortoise'],price:90,was:119,rating:4.7,reviews:356,width:134,lens:51,bridge:20,temple:141,img:'794064.jpg',faces:['Square','Heart','Oval'],badge:'New',desc:'Forest-toned oval sun frames with green-tinted polarised lenses.'},
{id:'halo',name:'Halo',shape:'Round',type:'Optical',material:'Titanium',colors:['Gold','Silver','Jet'],price:144,was:182,rating:4.9,reviews:471,width:133,lens:49,bridge:21,temple:140,img:'3762807.jpg',faces:['Square','Heart','Oval'],badge:'Premium',desc:'Our lightest frame ever — a perfect titanium circle at 11 grams.'},
{id:'ridge',name:'Ridge',shape:'Browline',type:'Optical',material:'Acetate',colors:['Jet','Olive','Tortoise'],price:101,was:134,rating:4.7,reviews:623,width:142,lens:54,bridge:21,temple:146,img:'2269872.jpg',faces:['Oval','Round'],badge:'',desc:'A strong browline in a wider fit, with flex hinges for all-day comfort.'},
{id:'sable',name:'Sable',shape:'Cat-Eye',type:'Optical',material:'Acetate',colors:['Jet','Burgundy','Tortoise'],price:104,was:138,rating:4.8,reviews:812,width:137,lens:52,bridge:18,temple:141,img:'2726111.jpg',faces:['Round','Square','Oval'],badge:'Bestseller',desc:'The definitive black cat-eye — sculpted, glossy, endlessly flattering.'},
{id:'tide',name:'Tide',shape:'Wayfarer',type:'Optical',material:'Acetate',colors:['Teal','Crystal','Navy'],price:83,was:111,rating:4.6,reviews:394,width:138,lens:52,bridge:20,temple:143,img:'1239291.jpg',faces:['Oval','Round','Square'],badge:'',desc:'Sea-glass teal wayfarers that bring the coast to your commute.'},
{id:'onyx',name:'Onyx',shape:'Square',type:'Optical',material:'Acetate',colors:['Jet','Slate','Burgundy'],price:108,was:142,rating:4.8,reviews:967,width:140,lens:53,bridge:20,temple:145,img:'220453.jpg',faces:['Round','Oval'],badge:'',desc:'Gloss-black squares with beveled edges that catch the light as you move.'},
{id:'meadow',name:'Meadow',shape:'Oval',type:'Optical',material:'Acetate',colors:['Crystal','Olive','Honey'],price:78,was:102,rating:4.5,reviews:318,width:132,lens:50,bridge:19,temple:139,img:'3762806.jpg',faces:['Square','Heart'],badge:'',desc:'Barely-there crystal ovals with a whisper of green at the temples.'}
];
const LENS_TYPES=[
{id:'single',name:'Single vision',desc:'One prescription for distance or reading',price:0},
{id:'progressive',name:'Progressive',desc:'Seamless distance, intermediate & near zones',price:95},
{id:'reading',name:'Reading',desc:'Magnification for close-up work',price:0},
{id:'nonrx',name:'Non-prescription',desc:'Clear lenses, no correction',price:-20},
{id:'sunrx',name:'Prescription sun',desc:'Tinted lenses with your prescription',price:45}];
const LENS_INDEX=[
{id:'1.50',name:'Standard 1.50',desc:'Best for prescriptions up to ±2.00',price:0},
{id:'1.61',name:'Thin 1.61',desc:'Up to 25% thinner — great for ±2.00 to ±4.00',price:35},
{id:'1.67',name:'Extra-thin 1.67',desc:'Up to 35% thinner — for ±4.00 to ±6.00',price:65},
{id:'1.74',name:'Ultra-thin 1.74',desc:'Thinnest available — above ±6.00',price:110}];
const COATINGS=[
{id:'ar',name:'Anti-reflective',desc:'Cuts glare for night driving & screens',price:25},
{id:'blue',name:'Blue-light filter',desc:'Softens harsh screen light',price:30},
{id:'scratch',name:'Scratch-resistant hard coat',desc:'Everyday durability, 2-year warranty',price:15},
{id:'photo',name:'Light-adaptive (photochromic)',desc:'Darkens outdoors, clears indoors',price:70}];
const STORES=[
{name:'ClearFrame Dhaka — Gulshan',addr:'House 12, Road 5, Gulshan-1, Dhaka 1212',hours:'Sat–Thu 10am–9pm · Fri 3–9pm',phone:'+880 1700-000111'},
{name:'ClearFrame Dhaka — Dhanmondi',addr:'Road 27, Dhanmondi, Dhaka 1209',hours:'Sat–Thu 10am–9pm · Fri 3–9pm',phone:'+880 1700-000222'},
{name:'ClearFrame Chattogram',addr:'GEC Circle, Chattogram 4000',hours:'Sat–Thu 10am–8:30pm',phone:'+880 1700-000333'},
{name:'ClearFrame Sylhet',addr:'Zindabazar, Sylhet 3100',hours:'Sat–Thu 10am–8:30pm',phone:'+880 1700-000444'},
{name:'ClearFrame Khulna',addr:'KDA Avenue, Khulna 9100',hours:'Sat–Thu 10am–8pm',phone:'+880 1700-000555'}];
const frameById=id=>FRAMES.find(f=>f.id===id);

/* ---------- frame SVG renderer ---------- */
function lensPath(shape,cx,cy,w,h,flip){
  const x=cx-w/2,y=cy-h/2,r=Math.min(w,h)/2;
  switch(shape){
    case 'Round': return `M ${cx-r} ${cy} a ${r} ${r} 0 1 0 ${2*r} 0 a ${r} ${r} 0 1 0 ${-2*r} 0`;
    case 'Oval': return `M ${x} ${cy} a ${w/2} ${h/2} 0 1 0 ${w} 0 a ${w/2} ${h/2} 0 1 0 ${-w} 0`;
    case 'Cat-Eye': {const lift=flip?-1:1;return `M ${x} ${y+h*0.28} Q ${x+w*0.5} ${y-h*0.14} ${x+w} ${y+h*0.28} Q ${x+w*0.96} ${y+h*0.86} ${cx} ${y+h} Q ${x+w*0.04} ${y+h*0.86} ${x} ${y+h*0.28} Z`;}
    case 'Aviator': return `M ${x} ${y+h*0.12} Q ${cx} ${y-h*0.06} ${x+w} ${y+h*0.12} Q ${x+w*0.94} ${y+h*0.78} ${cx} ${y+h} Q ${x+w*0.06} ${y+h*0.78} ${x} ${y+h*0.12} Z`;
    case 'Square': return `M ${x+6} ${y} H ${x+w-6} Q ${x+w} ${y} ${x+w} ${y+8} V ${y+h-10} Q ${x+w} ${y+h} ${x+w-12} ${y+h} H ${x+12} Q ${x} ${y+h} ${x} ${y+h-10} V ${y+8} Q ${x} ${y} ${x+6} ${y} Z`;
    case 'Wayfarer': return `M ${x} ${y} H ${x+w} L ${x+w*0.9} ${y+h*0.82} Q ${x+w*0.86} ${y+h} ${cx} ${y+h} Q ${x+w*0.14} ${y+h} ${x+w*0.1} ${y+h*0.82} Z`;
    default: return `M ${x+8} ${y} H ${x+w-8} Q ${x+w} ${y} ${x+w} ${y+10} V ${y+h-12} Q ${x+w} ${y+h} ${x+w-14} ${y+h} H ${x+14} Q ${x} ${y+h} ${x} ${y+h-12} V ${y+10} Q ${x} ${y} ${x+8} ${y} Z`;
  }
}
function frameSVG(f,colorName,opts={}){
  const c=COLORS[colorName]||'#1d1d1f';
  const sun=f.type==='Sunglasses';
  const fill=opts.tint||(sun?'rgba(40,32,24,.55)':'rgba(180,215,225,.28)');
  const w=118,h=f.shape==='Aviator'?104:f.shape==='Round'?104:88,cy=66,lx=88,rx=232;
  const brow=f.shape==='Browline'?`<path d="M ${lx-w/2-4} ${cy-h/2+4} Q ${lx} ${cy-h/2-12} ${lx+w/2+4} ${cy-h/2+4}" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M ${rx-w/2-4} ${cy-h/2+4} Q ${rx} ${cy-h/2-12} ${rx+w/2+4} ${cy-h/2+4}" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/>`:'';
  return `<svg viewBox="0 0 320 140" role="img" aria-label="${f.name} frame in ${colorName}">
  <path d="M ${lx-w/2} ${cy-h/2+14} L 6 ${cy-h/2-2}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
  <path d="M ${rx+w/2} ${cy-h/2+14} L 314 ${cy-h/2-2}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
  <path d="${lensPath(f.shape,lx,cy,w,h,false)}" fill="${fill}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>
  <path d="${lensPath(f.shape,rx,cy,w,h,true)}" fill="${fill}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M ${lx+w/2} ${cy-h/2+16} Q 160 ${cy-h/2-8} ${rx-w/2} ${cy-h/2+16}" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${brow}</svg>`;
}

/* ---------- state ---------- */
let cart=store.get('cart',[]), wishlist=store.get('wishlist',[]), compare=store.get('compare',[]);
let homeTry=store.get('hometry',[]), session=store.get('session',null);
function saveAll(){store.set('cart',cart);store.set('wishlist',wishlist);store.set('compare',compare);store.set('hometry',homeTry);updateBadges();}
function updateBadges(){
  const n=cart.reduce((a,i)=>a+i.qty,0);
  $$('[data-cart-count]').forEach(e=>{e.textContent=n;e.style.display=n?'':'none'});
  $$('[data-wish-count]').forEach(e=>{e.textContent=wishlist.length;e.style.display=wishlist.length?'':'none'});
  const cb=$('#comparebar');
  if(cb){cb.classList.toggle('show',compare.length>0);$('#compare-count').textContent=compare.length+' frame'+(compare.length>1?'s':'')+' to compare';}
  const acct=$('[data-account-label]'); if(acct) acct.textContent=session?session.name.split(' ')[0]:'Sign in';
}
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3200);}
function stars(r){const full=Math.round(r);return '★'.repeat(full)+'☆'.repeat(5-full);}

/* ---------- cards ---------- */
function cardHTML(f){
  const wished=wishlist.includes(f.id);
  return `<article class="card">
    <div class="ph">${f.badge?`<span class="tag">${f.badge}</span>`:''}
      <button class="wish ${wished?'on':''}" data-wish="${f.id}" aria-label="Save ${f.name} to wishlist">${wished?'♥':'♡'}</button>
      <a href="product.html?id=${f.id}" data-frame-art="${f.id}">${frameSVG(f,f.colors[0])}</a></div>
    <div class="body">
      <h3><a href="product.html?id=${f.id}">${f.name}</a></h3>
      <div class="meta">${f.shape} · ${f.type} · ${f.material} · ${f.width}mm</div>
      <div><span class="stars">${stars(f.rating)}</span> <span class="meta">${f.rating} (${f.reviews.toLocaleString()} reviews)</span></div>
      <div class="swatches">${f.colors.map((c,i)=>`<button class="sw ${i===0?'on':''}" title="${c}" aria-label="${c}" data-swatch="${f.id}:${c}" style="background:${COLORS[c]}"></button>`).join('')}</div>
      <div class="price"><s>${money(f.was)}</s>${money(f.price)} <span class="meta">incl. standard lenses</span></div>
      <div class="actions">
        <a class="btn small teal" href="product.html?id=${f.id}">Customise</a>
        <a class="btn small ghost" href="tryon.html?id=${f.id}">Try on</a>
      </div>
      <label class="meta" style="display:flex;gap:7px;align-items:center;cursor:pointer"><input type="checkbox" data-compare="${f.id}" ${compare.includes(f.id)?'checked':''}> Add to compare</label>
    </div></article>`;
}
function bindCards(root=document){
  root.querySelectorAll('[data-wish]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.wish;
    if(wishlist.includes(id)){wishlist=wishlist.filter(x=>x!==id);toast(frameById(id).name+' removed from wishlist');}
    else{wishlist.push(id);toast(frameById(id).name+' saved to your wishlist ♥');}
    saveAll();b.classList.toggle('on',wishlist.includes(id));b.textContent=wishlist.includes(id)?'♥':'♡';
  });
  root.querySelectorAll('[data-swatch]').forEach(b=>b.onclick=()=>{
    const [id,color]=b.dataset.swatch.split(':');const f=frameById(id);
    const art=root.querySelector(`[data-frame-art="${id}"]`); if(art) art.innerHTML=frameSVG(f,color);
    b.parentElement.querySelectorAll('.sw').forEach(s=>s.classList.remove('on'));b.classList.add('on');
  });
  root.querySelectorAll('[data-compare]').forEach(c=>c.onchange=()=>{
    const id=c.dataset.compare;
    if(c.checked){if(compare.length>=3){c.checked=false;toast('You can compare up to 3 frames at a time');return;}compare.push(id);}
    else compare=compare.filter(x=>x!==id);
    saveAll();
  });
}

/* ---------- auth ---------- */
async function hashPw(pw,salt){
  const data=new TextEncoder().encode(salt+':'+pw);
  if(crypto&&crypto.subtle){const buf=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');}
  let h=5381;const s=salt+pw;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return 'h'+h.toString(16);
}
function users(){return store.get('users',[]);}
function setUsers(u){store.set('users',u);}
function requireLogin(next){
  if(session) return true;
  toast('Please sign in first — it takes 20 seconds');
  setTimeout(()=>location.href='login.html?next='+encodeURIComponent(next||location.pathname.split('/').pop()),700);
  return false;
}
function fieldError(input,bad){const f=input.closest('.field');if(f)f.classList.toggle('invalid',bad);return !bad;}
const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

/* ---------- chrome ---------- */
function initChrome(){
  const theme=store.get('theme','light');
  document.documentElement.dataset.theme=theme;
  const tb=$('[data-theme-toggle]');
  if(tb){tb.textContent=theme==='dark'?'☀ Light':'☾ Dark';tb.onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;store.set('theme',t);tb.textContent=t==='dark'?'☀ Light':'☾ Dark';};}
  const burger=$('.burger'); if(burger) burger.onclick=()=>$('.links').classList.toggle('open');
  const page=location.pathname.split('/').pop()||'index.html';
  $$('nav.links a').forEach(a=>{if(a.getAttribute('href')===page)a.classList.add('active');});
  const news=$('#newsletter-form');
  if(news) news.onsubmit=e=>{e.preventDefault();const em=$('#newsletter-email');
    if(!validEmail(em.value)){toast('Please enter a valid email address');em.focus();return;}
    const list=store.get('newsletter',[]);if(!list.includes(em.value))list.push(em.value);store.set('newsletter',list);
    toast('Welcome to the ClearFrame list — 15% code CLEAR15 is yours 🎉');em.value='';};
  updateBadges();
}
document.addEventListener('DOMContentLoaded',initChrome);
