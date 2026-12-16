"use strict";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Keep the homepage URL shareable while preserving direct links to sections.
function cleanHomeHash(){
  if(location.hash==='#home' && location.protocol!=='file:'){
    history.replaceState(history.state,'',location.pathname+location.search);
  }
}
window.addEventListener('hashchange',cleanHomeHash);
cleanHomeHash();

function playLabel(button,paused,name){
  button.setAttribute('aria-label',(paused?'Play ':'Pause ')+name);
  button.querySelector('use').setAttribute('href',paused?'#play':'#pause');
}
const film=$('#film'), toggle=$('#videoToggle');
// Keep the first frame and text ahead of the video on a cold connection.
const phone=matchMedia('(max-width:680px) and (max-aspect-ratio:4/5)');
let userPaused=reduced||!!navigator.connection?.saveData, inView=false, posterReady=false;
function syncVideo(){
  playLabel(toggle,film.paused,'video');
}
function playFilm(){
  if(!film.hasAttribute('src'))film.src=phone.matches?'assets/hero-phone.mp4':'assets/hero.mp4?v=2';
  film.play().catch(syncVideo);
}
function resumeFilm(){
  if(inView&&posterReady&&!userPaused&&!document.hidden)playFilm();
  else film.pause();
}
const cover=new Image();
cover.src=film.poster;
cover.decode().catch(()=>{}).then(()=>{
  requestAnimationFrame(()=>{posterReady=true;resumeFilm()});
});
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;
  resumeFilm();
}).observe(film);
document.addEventListener('visibilitychange',resumeFilm);
for(const event of ['play','pause'])film.addEventListener(event,syncVideo);
film.addEventListener('error',()=>{
  if(film.src.endsWith('hero-phone.mp4')){
    film.src='assets/hero.mp4?v=2';resumeFilm();
  }else toggle.hidden=true;
});
toggle.onclick=()=>{
  userPaused=!film.paused;
  if(userPaused)film.pause();else playFilm();
};
syncVideo();

// Request diagrams and gallery tiles only as the visitor approaches them.
const lazyImages=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    const image=entry.target;
    lazyImages.unobserve(image);
    // Retry a full diagram if a preview is missing on the CDN.
    const small=image.dataset.small;
    if(small)image.onerror=()=>{
      image.onerror=null;
      const button=image.closest('.figure');
      image.src=button.dataset.full||'assets/figure-'+button.dataset.fig+'.webp';
    };
    image.src=small&&innerWidth<=680?small:image.dataset.src;
  }
},{rootMargin:'320px 420px'});
$$('.figure img').forEach(image=>lazyImages.observe(image));
const menu=$('#menu'),nav=$('#nav');
function setMenu(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

const rows = [
  [
    "Outdoor · Campsite at Dusk",
    "Photoreal · Cream Living Room",
    "Cinematic · Misty Sea Cliffs",
    "Photoreal · Old Town Shops",
    "Indoor · Modern Bedroom",
    "Outdoor · Mountain Pond",
    "3D Render · Snowy Courtyard",
    "Indoor · Media Lounge",
    "3D Render · Cactus Desert",
    "Outdoor · Garden Cabanas",
    "Cinematic · Sunlit Coast",
    "Indoor · Wood-Trimmed Lounge",
    "Photoreal · Hilltop Park",
    "Indoor · Garden-View Bedroom"
  ],
  [
    "Oil Painting · Pale Blue Salon",
    "Watercolor · Forest Stream",
    "Animation · Sunlit Bedroom",
    "Ink Wash · Misty Peaks",
    "Animation · Dusk Crosswalk",
    "Oil Painting · Farm Pond",
    "Colored Pencil · Blue Doors",
    "Ink Wash · Lone Boat",
    "Oil Painting · Blue Tiled Stove",
    "Colored Pencil · Garden Path",
    "Animation · Empty Classroom",
    "Ink Wash · Riverside Bamboo"
  ],
  [
    "Cyberpunk · Rainy Crossing",
    "Xianxia · Red Pavilion",
    "Steampunk · Brass Workshop",
    "Concept Art · Clifftop City",
    "Cyberpunk · Neon Towers",
    "Xianxia · Waterfall Pagodas",
    "Steampunk · Clock Towers",
    "Cyberpunk · Night Market",
    "Concept Art · River Bridge",
    "Steampunk · Control Room",
    "Concept Art · Steel Towers"
  ]
];
const scenes=rows.flat();
// Load only the selected panorama when opening index.html directly.
window.embeddedPanoramas={};
function sceneURL(i){
  const pair=typeof i==='string';
  const url='assets/'+(pair?'comparisons/':'scene-')+i+'.jpg';
  if(location.protocol!=='file:')return Promise.resolve(url);
  return new Promise(resolve=>{
    const script=document.createElement('script');
    script.onload=script.onerror=()=>{
      resolve(window.embeddedPanoramas[i]||url);
      delete window.embeddedPanoramas[i];
      script.remove();
    };
    script.src='offline/'+(pair?'comparisons/':'original-')+i+'.js';
    document.head.append(script);
  });
}
const gallery=$('#gallery'),motion=$('#motion');
let first=0;
for(const [row,captions] of rows.entries()){
  const track=document.createElement('div');
  track.className='track';
  const group=document.createElement('div');
  group.className='group';
  for(let i=first;i<first+captions.length;i++){
    const tile=document.createElement('button');
    tile.dataset.scene=i;
    const [style,subject]=scenes[i].split(' · ');
    tile.setAttribute('aria-label',scenes[i]);
    tile.innerHTML='<img decoding="async" width="800" height="400" data-src="assets/thumb-'+i+'.webp?v=2" alt=""><span><span class="label"><b></b> · <span class="subject"></span></span><svg aria-hidden="true"><use href="#sphere"/></svg></span>';
    tile.querySelector('b').textContent=style;
    tile.querySelector('.subject').textContent=subject;
    group.append(tile);
  }
  first+=captions.length;
  const duplicate=group.cloneNode(true);
  duplicate.setAttribute('aria-hidden',true);
  duplicate.querySelectorAll('button').forEach(b=>b.tabIndex=-1);
  track.append(group,duplicate);
  const strip=document.createElement('div');
  strip.className='strip';
  strip.setAttribute('role','group');
  strip.setAttribute('aria-label',['Places and interiors','Paintings and illustrations','Imagined worlds'][row]);
  strip.append(track);
  gallery.append(strip);
  strip.querySelectorAll("img").forEach(img=>lazyImages.observe(img));
  let previous=0, fraction=0, touched=0, visible=false;
  strip.addEventListener('pointerdown',()=>touched=performance.now()+4000);
  strip.addEventListener('wheel',()=>touched=performance.now()+2000,{passive:true});
  function drift(now){
    if(!visible)return;
    const delta=Math.min(60,now-previous);
    previous=now;
    if(now>touched&&!gallery.matches('.paused,:focus-within')&&
      !(matchMedia('(hover:hover)').matches&&gallery.matches(':hover'))){
      fraction+=delta*.02;
      const step=Math.floor(fraction);
      fraction-=step;
      const width=group.getBoundingClientRect().width;
      let pos=strip.scrollLeft+(row%2?-step:step);
      if(pos<0)pos+=width;
      if(pos>=width)pos-=width;
      strip.scrollLeft=pos;
    }
    requestAnimationFrame(drift);
  }
  new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting&&!visible)requestAnimationFrame(drift);
    visible=entry.isIntersecting;
  }).observe(strip);
  strip.scrollLeft=group.offsetWidth/captions.length*[0,0.56,0.13][row];
}
function galleryPause(paused){gallery.classList.toggle('paused',paused);playLabel(motion,paused,'gallery')}
galleryPause(reduced);
motion.onclick=()=>galleryPause(!gallery.classList.contains('paused'));
gallery.addEventListener('click',e=>{
  const tile=e.target.closest('button');
  if(tile)openScene(Number(tile.dataset.scene));
});
const large=$('#large'),sheet=$('.sheet'),figure=$('.sheet img');
$$('dialog').forEach(d=>{
  d.querySelector('.bar button').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
});
$$('.figure').forEach(b=>b.onclick=()=>{
  figure.alt=b.querySelector('img').alt;
  const full=b.dataset.full || 'assets/figure-'+b.dataset.fig+'.webp';
  const preview=b.querySelector('img');
  figure.src=preview.currentSrc||preview.dataset.src;
  const detailed=new Image();
  detailed.src=full;
  detailed.decode().then(()=>{
    if(large.open&&figure.alt===preview.alt){
      const centerX=(sheet.scrollLeft+sheet.clientWidth/2)/figure.width;
      const centerY=(sheet.scrollTop+sheet.clientHeight/2)/figure.height;
      figure.src=full;
      if(sheet.classList.contains('zoom'))figure.decode().then(()=>{
        if(large.open&&figure.src===detailed.src&&sheet.classList.contains('zoom'))
          sheet.scrollTo(centerX*figure.width-sheet.clientWidth/2,centerY*figure.height-sheet.clientHeight/2);
      }).catch(()=>{});
    }
  }).catch(()=>{});
  $('#large strong').textContent=figure.alt;
  sheet.classList.remove('zoom');
  large.showModal();
  sheet.scrollTo(0,0);
});
figure.onclick=e=>{
  const r=figure.getBoundingClientRect();
  const size=Math.min(r.width/figure.naturalWidth,r.height/figure.naturalHeight);
  const x=(e.clientX-r.left-r.width/2)/size+figure.naturalWidth/2;
  const y=(e.clientY-r.top-r.height/2)/size+figure.naturalHeight/2;
  if(sheet.classList.toggle('zoom'))sheet.scrollTo(x-r.width/2,y-r.height/2);
};

const viewer=$('#viewer'),canvas=$('#stage canvas'),stage=$('#stage'),flat=$('#stage img'),format=$('#format');
let current=0,yaw=0,pitch=0,fov=78,pointer,sphere,mode360=true,loaded=false;
function createSphere(canvas){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false});
  if(!gl)return;
  const limit=gl.getParameter(gl.MAX_TEXTURE_SIZE);
  if(limit<4096)return;
  const parts=limit>=8192?1:2;
  const anisotropy=gl.getExtension('EXT_texture_filter_anisotropic');
  const gradients=gl.getExtension('OES_standard_derivatives') && gl.getExtension('EXT_shader_texture_lod');
  const program=gl.createProgram();
  function shader(kind,source){
    const sh=gl.createShader(kind);
    gl.shaderSource(sh,source);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program,sh);
  }
  shader(gl.VERTEX_SHADER,'attribute vec2 xy; varying vec2 p; void main(){p=xy;gl_Position=vec4(xy,0.,1.);}');
  // Longitude wraps by a full turn. Use the shortest UV difference when
  // choosing a mip level so the seam does not sample a blurred texture.
  const directives=gradients?'#extension GL_OES_standard_derivatives : enable\n#extension GL_EXT_shader_texture_lod : enable\n':'';
  const sample=(name,coord)=>gradients?
    `texture2DGradEXT(${name},${coord},dx,dy)`:`texture2D(${name},${coord})`;
  shader(gl.FRAGMENT_SHADER,`${directives}precision highp float;
    varying vec2 p;
    uniform vec4 camera;
    uniform sampler2D scene;
    uniform sampler2D other;
    void main(){
      vec3 d=normalize(vec3(p.x*camera.z*camera.w,p.y*camera.w,1.));
      float c=cos(camera.y),s=sin(camera.y);
      vec3 r=vec3(d.x,c*d.y+s*d.z,c*d.z-s*d.y);
      vec2 uv=vec2(0.5+(atan(r.x,r.z)+camera.x)/6.28318531,0.5-asin(clamp(r.y,-1.,1.))/3.14159265);
      ${gradients?`vec2 dx=dFdx(uv),dy=dFdy(uv);
        dx.x=(dx.x-floor(dx.x+0.5))*${parts}.0;
        dy.x=(dy.x-floor(dy.x+0.5))*${parts}.0;`:''}
      ${parts===1?`gl_FragColor=${sample('scene','uv')};`:`
        vec2 tile=vec2(2.0*fract(uv.x),uv.y);
        vec4 left=${sample('scene','tile')};
        vec4 right=${sample('other','tile-vec2(1.0,0.0)')};
        gl_FragColor=tile.x<1.0?left:right;`}
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('WebGL program unavailable');
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,'xy');
  gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const textures=[];
  function freeTexture(){
    for(const texture of textures)gl.deleteTexture(texture);
    textures.length=0;
  }
  function uploadImage(flat){
    if(!gl||gl.isContextLost())return false;
    freeTexture();
    const tileWidth=flat.naturalWidth/parts;
    let source=flat;
    if(parts===2){
      source=document.createElement('canvas');
      source.width=tileWidth;source.height=flat.naturalHeight;
    }
    for(let n=0;n<parts;n++){
      if(source!==flat)source.getContext('2d').drawImage(flat,n*tileWidth,0,tileWidth,flat.naturalHeight,0,0,tileWidth,flat.naturalHeight);
      gl.activeTexture(gl.TEXTURE0+n);
      const texture=gl.createTexture();
      textures.push(texture);
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,parts===1?gl.REPEAT:gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      if(anisotropy)gl.texParameterf(gl.TEXTURE_2D,anisotropy.TEXTURE_MAX_ANISOTROPY_EXT,
        Math.min(4,gl.getParameter(anisotropy.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      gl.uniform1i(gl.getUniformLocation(program,n?'other':'scene'),n);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,source);
      gl.generateMipmap(gl.TEXTURE_2D);
      if(gl.getError()!==gl.NO_ERROR)return false;
    }
    return true;
  }
  function paint(yaw,pitch,fov){
    const ratio=Math.min(devicePixelRatio,2),w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio);
    if(!w||!h)return;
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h);
    gl.uniform4f(gl.getUniformLocation(program,'camera'),yaw,pitch,w/h,Math.tan(fov*Math.PI/360));
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  return {paint,uploadImage,freeTexture};
}
function draw(){
  if(!viewer.open||!loaded||!mode360||!sphere)return;
  pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch));
  sphere.paint(yaw,pitch,fov);
}
let ticket=0;
const info=$('#pixels');
function setView(value){
  mode360=!!sphere&&value;
  stage.classList.remove('native');
  stage.scrollTo(0,0);
  canvas.hidden=!loaded||!mode360;
  flat.hidden=!loaded||mode360;
  format.hidden=!sphere||!loaded;
  format.textContent=mode360?'Flat view':'360° view';
  $('.controls span').textContent=loaded?(mode360?'Drag to look around':'Click to zoom to full size'):'';
  draw();
}
// Keep one full-resolution image ready for a deliberate hover or keyboard focus.
let warmImage, warmTimer;
function warmScene(tile,delay){
  clearTimeout(warmTimer);
  if(location.protocol==='file:'||navigator.connection?.saveData||viewer.open)return;
  const key=Number(tile.dataset.scene);
  warmTimer=setTimeout(()=>{
    if(viewer.open||warmImage?.key===key||document.hidden)return;
    warmImage?.image.removeAttribute('src');
    const image=new Image();
    image.fetchPriority='low';
    image.src='assets/scene-'+key+'.jpg';
    warmImage={key,image};
    image.decode().catch(()=>{if(warmImage?.image===image)warmImage=null});
  },delay);
}
gallery.querySelectorAll('[data-scene]').forEach(tile=>{
  tile.onpointerenter=e=>{if(e.pointerType==='mouse')warmScene(tile,300)};
  tile.onpointerleave=tile.onblur=()=>clearTimeout(warmTimer);
  tile.onfocus=()=>warmScene(tile,200);
  tile.onpointerdown=()=>warmScene(tile,0);
});

// Never render a thumbnail. Wait for the final source to decode before drawing.
async function loadPanorama(key,signal){
  const url=await sceneURL(key);
  if(signal.aborted)throw new DOMException('Cancelled','AbortError');
  let image;
  if(typeof key==='number'){
    clearTimeout(warmTimer);
    if(warmImage?.key===key)image=warmImage.image;
    else warmImage?.image.removeAttribute('src');
    warmImage=null;
  }
  if(!image)image=new Image();
  image.fetchPriority='high';
  const cancel=()=>image.removeAttribute('src');
  signal.addEventListener('abort',cancel,{once:true});
  try{
    if(!image.hasAttribute('src'))image.src=url;
    await image.decode();
    if(signal.aborted)throw new DOMException('Cancelled','AbortError');
    if((typeof key==='number'||key.endsWith('-8k'))&&
       (image.naturalWidth!==8192||image.naturalHeight!==4096))throw Error('Unexpected size');
    return image;
  }finally{signal.removeEventListener('abort',cancel)}
}
let sceneRequest;
async function openScene(i){
  const id=++ticket;
  sceneRequest?.abort();
  sceneRequest=new AbortController();
  current=(i+scenes.length)%scenes.length;
  yaw=0;pitch=0;fov=78;loaded=false;
  if(!viewer.open){
    viewer.showModal();
    if(!sphere){try{sphere=createSphere(canvas)}catch{sphere=null}}
  }
  info.textContent='Loading…';
  $('#viewer strong').textContent=scenes[current]+'  —  '+(current+1)+' / '+scenes.length;
  setView(mode360);
  flat.removeAttribute('src');
  flat.alt=scenes[current];
  stage.setAttribute('aria-busy','true');
  try{
    const image=await loadPanorama(current,sceneRequest.signal);
    if(id!==ticket||!viewer.open)return;
    flat.src=image.src;
    await flat.decode();
    if(id!==ticket||!viewer.open)return;
    loaded=true;
    info.textContent='8192 × 4096';
    if(sphere){
      try{if(!sphere.uploadImage(image))sphere=null}catch{sphere=null}
    }
    setView(mode360);
  }catch{
    if(id===ticket)info.textContent='Unable to display this panorama.';
  }finally{
    if(id===ticket)stage.removeAttribute('aria-busy');
  }
}
viewer.addEventListener('close',()=>{
  ticket++;sceneRequest?.abort();loaded=false;pointer=null;
  flat.removeAttribute('src');
  sphere?.freeTexture();
});
canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();sphere=null;setView(false);
});
canvas.addEventListener('webglcontextrestored',()=>{sphere=undefined});
flat.onclick=e=>{
  const r=stage.getBoundingClientRect();
  const scale=Math.min(r.width/flat.naturalWidth,r.height/flat.naturalHeight);
  const x=(e.clientX-r.left-r.width/2)/scale+flat.naturalWidth/2;
  const y=(e.clientY-r.top-r.height/2)/scale+flat.naturalHeight/2;
  const full=stage.classList.toggle('native');
  stage.scrollTo(full?x-r.width/2:0,full?y-r.height/2:0);
  $('.controls span').textContent=full?'Click to fit':'Click to zoom to full size';
};
format.onclick=()=>setView(!mode360);
$('.prev').onclick=()=>openScene(current-1);
$('.next').onclick=()=>openScene(current+1);
new ResizeObserver(draw).observe(stage);
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointer=e};
canvas.onlostpointercapture=()=>pointer=null;
canvas.onpointermove=e=>{
  if(!pointer||pointer.pointerId!==e.pointerId)return;
  const scale=fov*Math.PI/180/stage.clientHeight;
  yaw-=(e.clientX-pointer.clientX)*scale;pitch+=(e.clientY-pointer.clientY)*scale;pointer=e;draw();
};
canvas.addEventListener('wheel',e=>{e.preventDefault();fov=Math.max(18,Math.min(100,fov+e.deltaY*.05));draw()},{passive:false});
viewer.onkeydown=e=>{
  const shift={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
  if(!shift)return;
  if(stage.classList.contains('native'))return;
  e.preventDefault();
  if(!mode360){if(shift[0])openScene(current+shift[0]);return}
  yaw+=shift[0]*.12;pitch+=shift[1]*.12;draw();
};

$('#copyBtn').onclick=async()=>{
  const bib=$('#bib'),label=$('#copyBtn span');
  try{await navigator.clipboard.writeText(bib.textContent);label.textContent='Copied'}
  catch{
    const range=document.createRange();
    range.selectNodeContents(bib);getSelection().removeAllRanges();getSelection().addRange(range);
    label.textContent=document.execCommand('copy')?'Copied':'Select & copy';
  }
  setTimeout(()=>label.textContent='Copy BibTeX',2200);
};
