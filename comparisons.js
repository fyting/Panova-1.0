"use strict";
(() => {
const cases = [
  [
    {id:'lounge',name:'Open-plan living room',view:[-148,-17],
     note:'Soft daylight picks out the folds of the leather sofa in Panova. Turn toward the coffee table to compare the marble veining and the grain of the wood beyond it.'},
    {id:'meadow',name:'Mountain meadow',view:[-12,-5],
     note:'In Panova, individual tufts of golden grass stand out against the dark evergreens. The ridges fade to blue in the distance, giving the valley depth.'}
  ],[
    {id:'railway',name:'Cinematic photography',view:[-70,0],
     note:'The orange sunset silhouettes the skyline while the steel rails catch the light. Follow the tracks around the platform to see how Panova carries the lighting through the scene.'},
    {id:'garden',name:'Oil painting',view:[-116,-12,76],
     note:'Soft brushstrokes carry from the folds of the pink curtains to the roses and foliage outside. Compare how the painted texture changes as you turn away from the window.'},
    {id:'hamlet',name:'Chinese ink wash',view:[-85,0],
     note:'Panova uses dark, broken strokes for the village and reeds. The mountains recede into pale washes, with open areas of paper suggesting mist.'},
    {id:'rooftop',name:'Cyberpunk',view:[-65,-13,76],
     note:'Cyan and magenta signs light the towers and reflect on the wet rooftop. Turn past the car to see how far the neon skyline extends around the viewer.'},
    {id:'palace',name:'Xianxia',view:[-35,14,80],
     note:'Red pagodas rise above waterfalls and cloud banks. Panova places the temples on steep, misty peaks, giving the architecture the scale of a fantasy landscape.'}
  ],[
    {id:'study',name:'Chinese study',view:[-107,-7,84],
     note:'Count the three white-cushioned benches beside the desk, then look up for the repeating ceiling panels. The prompt specifies the number, color and placement together.'},
    {id:'plaza',name:'Urban plaza',view:[-110,31,74],
     note:'Look for “EN” above the overhang, then turn toward the stairs to the upper level. Panova places the lettering above the storefront and connects the plaza to the walkway.'}
  ],[
    {id:'dining',name:'Living and dining room',view:[180,0],
     note:'In the seam view, follow the chairs and table across the center between the orange ticks. Panova keeps the furniture aligned across the join.'},
    {id:'waterfall',name:'Forest waterfall',view:[180,0],
     note:'The orange ticks in the seam view mark where the panorama wraps around. In Panova, the textures of the forest floor and foliage continue across the join.'}
  ],[
    {id:'media',name:'Media room',view:[0,-4],
     note:'Switch seeds to compare the TV wall, window and seating. Panova varies the furniture and colors while keeping the overall layout relatively stable.'},
    {id:'courtyard',name:'Outdoor courtyard',view:[-46,14,76],
     note:'The flowering tree changes shape and position across seeds. Compare its distance from the glass entrance and the way the paths cross the courtyard.'}
  ]
];
const prompts = {
  "lounge": "This is a natural documentary photography panorama with high quality and high aesthetic appeal. A contemporary open-plan interior combines a living area, workspace, dining area, and kitchen in cream, charcoal, and brown tones. Gray stone flooring with white veining borders a large pale rug beneath a long, tufted black leather sofa. The sofa faces a paneled media wall with a large dark television, while a low white marble coffee table with bold black veining stands between them. Books rest on the table, and a nearby leather ottoman holds a gray throw. A brown leather chair sits near floor-to-ceiling windows screened by sheer white curtains. Beside the seating area, a dark desk with slim metallic legs and a bright red lamp stands before illuminated wooden shelving containing books and decorative objects. A stone dining table and pale gray and muted pink upholstered chairs occupy the adjoining space beside kitchen cabinetry and a dark veined backsplash. Soft daylight, recessed ceiling spotlights, and warm concealed lighting highlight the refined wood finishes, polished stone, and subtle textile textures.",
  "meadow": "This is a natural documentary photography panorama with high quality and high aesthetic appeal. A mountain meadow spreads over uneven slopes covered in dry, golden-brown grass, with scattered green patches and shallow hollows. Tall evergreen trees stand among the grass and form denser woodland beneath a prominent pale gray rocky peak. Jagged rock ridges rise beyond the grassy crest, while a forested valley opens toward successive layers of distant mountains. The low sun shines near the mountain horizon, creating bright glare and warm highlights across the meadow, with shaded areas in the hollows and beneath the trees. Directional light brings out the coarse, tufted grass texture and exposed stone, creating a muted color harmony between warm ochre slopes, dark green vegetation, and cool blue-gray mountain silhouettes. A broad blue sky overhead is veiled with thin, wispy clouds and several narrow white streaks.",
  "railway": "A cinematic photography panorama. Elevated urban railway curves past a gritty platform, signal lights, steel tracks, graffiti, rooftop antennas, weathered buildings, and a green utility shed. A train approaches beneath a glowing orange sunset and dramatic clouds; surrounding rails, industrial rooftops, skyline towers, service walkways, and textured walls continue naturally, with designed lighting and photographic realism.",
  "garden": "An oil painting panorama. Sunlit garden room with billowing blush curtains, an open white-paned window, butterflies, and a lace-covered round table holding pink roses in a glass vase, teacup, and saucer. Surrounding windows reveal lush flowering shrubs, leafy trees, lawn, and warm daylight, rendered throughout with soft colors and visible brushwork.",
  "hamlet": "A Chinese ink-wash painting panorama. Misty rural hamlet with thatched and tiled roofs, tall sparse trees, dark shrubs, reeds, rocks, and shallow reflective water; pale mountains dissolve into fog. Surrounding paths, wetlands, distant ridges, and scattered woodland continue softly on textured rice paper in restrained black and gray ink.",
  "rooftop": "A cyberpunk panorama. A lone man stands beside a low black futuristic sports car on a rain-slick rooftop, surrounded by dense skyscrapers, glowing cyan and magenta billboards, animated advertisements, antennas, vents, concrete barriers, and palm trees. Beyond, elevated roads, neon towers, wet machinery, and layered megacity districts encircle the nocturnal skyline.",
  "palace": "A xianxia panorama. Grand red timber palaces and tiered pagodas rise among forested cliffs, waterfalls, mist, and snowcapped peaks beneath a luminous blue sky. Pine branches frame a tranquil lake and pavilion. Beyond, cloud-wrapped mountains, suspended temple terraces, stone paths, ancient bridges, and cascading streams complete the immortal realm.",
  "dining": "This is a natural documentary photography panorama with high quality and high aesthetic appeal. A contemporary open-plan living and dining room has glossy gray floor tiles, a white ceiling, gray walls, and a blue paneled feature wall. Soft daylight enters through tall windows framed by sheer curtains and gray and mustard drapes, supplemented by recessed lights, a cream-shaded chandelier, and table lamps. A multicolored striped rug defines the seating area, where a textured cream sofa with coordinated blue, yellow, and patterned cushions faces a wall-mounted television. A low media console with a warm wood finish stands beneath the television beside an open bookcase displaying ceramics, books, and plants. A white-topped coffee table holds books, a small dish, and a vase of foliage, with black-and-white floor cushions nearby. A yellow armchair sits beside the windows. Framed prints hang above the sofa, while floating shelves and a turquoise display niche hold ornaments. The adjoining dining area contains a wooden table, gray upholstered chairs, place settings, and flowers beneath black pendant lights. White built-in cabinets with bottle displays stand beside an interior doorway.",
  "waterfall": "This is a natural documentary photography panorama with high quality and high aesthetic appeal. A narrow waterfall feeds a greenish pool in a densely wooded ravine under filtered daylight. Layered rock outcrops rise beside the water, including a massive overhanging ledge with a dark underside and plants growing along its upper rim. The waterfall descends through a gap between rocks, creating a white splash and ripples at its base. Large gray boulders, some mottled with moss, border the pool and a connected shallow stream channel lined with smaller stones. Clear shallows along the gravelly bank reveal submerged pebbles beneath reflections of pale blue sky. Slender tree trunks, leafy shrubs, and ferns grow among the rock shelves, their varied greens harmonizing with the coarse, tactile stone surfaces. Sunlight illuminates the upper foliage and portions of exposed rock, while the overhang and much of the pool remain shaded.",
  "media": "A modern media living room with a large television, sectional seating, low coffee table, dark cabinetry, and a floor to ceiling window.",
  "courtyard": "An outdoor courtyard with a flowering tree, paved walkways, a glass covered entrance, low buildings, and open space for visitors.",
  "study": "A study with repeated ceiling coffers and three white-cushioned benches beside the desk.",
  "plaza": "An outdoor urban plaza with the standalone text “EN” on a sign above a building overhang and stairs leading to an upper level."
};

const models={dit360:'DiT360',par:'PAR',smgd:'SMGD',matrix3d:'Matrix3D',hunyuan:'HunyuanWorld'};
const tabs=$$('#comparison [role=tab]'), select=$('#caseChoice'), pair=$('#panel .pair');
const seedGroup=$('#seedChoice');
let category=0, scene=cases[0][0], model='dit360', seed='42', active=false;
let yaw=0,pitch=0,fov=68,frame=0;
const rad=Math.PI/180;
if(matchMedia('(pointer:coarse)').matches)$('#dragHelp').lastChild.textContent='Drag either view to rotate both. Pinch to zoom.';

// A smaller software projection keeps both views interactive without WebGL.
function software(canvas){
  const ctx=canvas.getContext('2d');
  const source=document.createElement('canvas');
  // Select a filtered working size for the current zoom from the full image.
  const pixels=source.getContext('2d',{willReadFrequently:true});
  let data,original;
  return {
    uploadImage(img){
      original=img;
      data=null;
      return true;
    },
    paint(yaw,pitch,fov){
      const w=Math.min(760,canvas.clientWidth),h=Math.round(w*canvas.clientHeight/canvas.clientWidth);
      if(!w||!h)return;
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      const width=Math.min(original.naturalWidth,2**Math.ceil(Math.log2(h*360/fov)));
      const height=width/2;
      if(!data||source.width!==width){
        source.width=width;source.height=height;
        pixels.imageSmoothingQuality='high';
        pixels.drawImage(original,0,0,width,height);
        data=new Uint32Array(pixels.getImageData(0,0,width,height).data.buffer);
        source.height=0;
      }
      const out=ctx.createImageData(w,h),buffer=new Uint32Array(out.data.buffer);
      const c=Math.cos(pitch),s=Math.sin(pitch),k=2*Math.tan(fov*rad/2)/h;
      for(let y=0;y<h;y++){
        const dy=(h/2-y-.5)*k,ry=c*dy+s,rz=c-s*dy;
        for(let x=0;x<w;x++){
          const dx=(x+.5-w/2)*k;
          const u=Math.floor(height+(Math.atan2(dx,rz)+yaw)*height/Math.PI)&(width-1);
          const v=Math.min(height-1,Math.floor(height/2-Math.atan2(ry,Math.sqrt(dx*dx+rz*rz))*height/Math.PI));
          buffer[y*w+x]=data[v*width+u];
        }
      }
      ctx.putImageData(out,0,0);
    }
  };
}
function repaint(){
  if(frame)return;
  frame=requestAnimationFrame(()=>{
    frame=0;
    for(const pane of panes)if(pane.ready)pane.renderer.paint(yaw,pitch,fov);
    pair.classList.toggle('at-seam',Math.cos(yaw)<-.99999999);
  });
}
function move(x,y,z=0){
  yaw=(yaw+x)%(2*Math.PI);
  pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch+y));
  fov=Math.max(18,Math.min(100,fov+z));
  for(const b of $$('#viewChoice button'))b.setAttribute('aria-pressed','false');
  repaint();
}
function preset(key){
  const [horizontal,vertical,angle=68]=({initial:scene.view,seam:[180,0]})[key];
  yaw=horizontal*rad;pitch=vertical*rad;fov=angle;
  for(const b of $$('#viewChoice button'))b.setAttribute('aria-pressed',b.dataset.view===key&&key!=='initial');
  repaint();
}
function bind(canvas){
  const pointers=new Map();
  const distance=()=>{
    const [a,b]=pointers.values();
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  };
  canvas.onpointerdown=e=>{
    if(e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,e);
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
  canvas.onpointermove=e=>{
    const last=pointers.get(e.pointerId);
    if(!last)return;
    const before=pointers.size===2?distance():0;
    pointers.set(e.pointerId,e);
    if(before){move(0,0,fov*(before/Math.max(1,distance())-1));return}
    const k=fov*rad/canvas.clientHeight;
    move((last.clientX-e.clientX)*k,(e.clientY-last.clientY)*k);
  };
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();move(0,0,e.deltaY*(e.deltaMode?1.2:.05));
  },{passive:false});
  canvas.onkeydown=e=>{
    const shift={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.12],ArrowDown:[0,-.12],'+':[0,0,-6],'-':[0,0,6]}[e.key];
    if(shift){e.preventDefault();move(...shift)}
  };
  canvas.ondblclick=()=>preset(category===3?'seam':'initial');
}
const panes=$$('.pane').map(el=>{
  const canvas=el.querySelector('canvas');
  bind(canvas);
  const pane={el,canvas,status:el.querySelector('[role=status]'),version:0};
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    pane.renderer=null;pane.key=null;
    update();
  });
  return pane;
});
function useSoftware(pane){
  const replacement=pane.canvas.cloneNode(false);
  pane.canvas.replaceWith(replacement);
  pane.canvas=replacement;
  bind(replacement);
  pane.renderer=software(replacement);
}
async function display(pane,key,label){
  if(pane.key===key)return;
  const version=++pane.version;
  pane.request?.abort();
  pane.request=new AbortController();
  pane.key=key;
  pane.canvas.setAttribute('aria-label',label+' — '+scene.name+' panorama');
  pane.ready=false;
  pane.canvas.style.visibility='hidden';
  pane.status.textContent='Loading…';
  pane.el.setAttribute('aria-busy','true');
  pane.status.removeAttribute('data-error');
  try{
    await loadPanorama(key,pane.request.signal,(image,preview)=>{
      if(version!==pane.version)return;
      try{
        pane.renderer??=createSphere(pane.canvas);
        if(!pane.renderer?.uploadImage(image))throw Error('Texture unavailable');
      }catch{
        useSoftware(pane);
        pane.renderer.uploadImage(image);
      }
      pane.canvas.style.visibility='visible';
      pane.ready=true;
      pane.status.textContent=preview?'Preview · loading…':'';
      pane.status.onclick=null;
      repaint();
    });
  }catch{
    if(version!==pane.version)return;
    pane.key=null;
    pane.status.textContent=pane.ready?'Preview · click to retry full quality.':'Could not load panorama. Click to retry.';
    pane.status.dataset.error='';
    pane.status.onclick=update;
  }finally{
    if(version===pane.version)pane.el.setAttribute('aria-busy','false');
  }
}
function update(){
  const key=scene.id+(category===4?'-'+seed:'');
  $('#baseline').textContent=models[model];
  let note=scene.note;
  if(scene.id==='dining' && model==='dit360')note='At the orange ticks, the yellow chair in DiT360 breaks off at the seam. In Panova, the table and chairs continue across the join.';
  if(scene.id==='waterfall' && ['hunyuan','dit360'].includes(model))note='The orange ticks mark the seam. Panova preserves the texture of the forest floor across the join, while '+models[model]+' shows a slight break.';
  if($('#observation').textContent!==note)$('#observation').textContent=note;
  for(const b of $$('#modelChoice button'))b.setAttribute('aria-pressed',b.value===model);
  for(const b of $$('#seedChoice button'))b.setAttribute('aria-pressed',b.value===seed);
  if(!active)return;
  display(panes[0],key+'-8k','Panova');
  display(panes[1],key+'-'+model,models[model]);
}
function choose(){
  scene=cases[category][select.selectedIndex];

  $('#panel summary').textContent=category===2?'Prompt requirements':'Full prompt';
  $('#panel details p').textContent=prompts[scene.id];
  preset(category===3?'seam':'initial');
  update();
}
function switchTab(i){
  category=i;
  tabs.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
  $('#panel').setAttribute('aria-labelledby','tab'+i);
  select.replaceChildren(...cases[i].map(item=>new Option(item.name,item.id)));
  seedGroup.hidden=i!==4;
  choose();
}
tabs.forEach((b,i)=>{
  b.onclick=()=>switchTab(i);
  b.onkeydown=e=>{
    const to={ArrowRight:(i+1)%5,ArrowLeft:(i+4)%5,Home:0,End:4}[e.key];
    if(to===undefined)return;
    e.preventDefault();switchTab(to);tabs[to].focus();
  };
});
function options(group,entries,change){
  for(const [id,label] of entries){
    const button=document.createElement('button');
    button.value=id;button.textContent=label;
    button.onclick=()=>{change(id);update()};
    group.append(button);
  }
}
options($('#modelChoice'),Object.entries(models),value=>model=value);
options(seedGroup,['42','123','2024','3407'].map(v=>[v,v]),value=>seed=value);
select.onchange=choose;
for(const b of $$('#viewChoice button'))b.onclick=()=>preset(b.dataset.view);
$$('.zoom-pair button').forEach((b,i)=>b.onclick=()=>move(0,0,i?-8:8));
new ResizeObserver(repaint).observe(pair);
switchTab(0);
const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){active=true;observer.disconnect();update()}
},{rootMargin:'240px'});
observer.observe(pair);
})();
