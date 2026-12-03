'use strict';
(async () => {
  const $ = id => document.getElementById(id);
  const canvas = $('paf'), context = canvas.getContext('2d', {willReadFrequently:true});
  const tile = 25, records = [];
  const sourcePath = '../src/minesweeper-cn-helper.fast.user.js';
  let width, height, mines, seed, values, opened, flagged, remaining;
  let startedAt, firstCell, revealEvents, flagEvents, startedUtc, sourceHash;
  function randomFor(text) {
    let h = 2166136261;
    for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => {
      h += 0x6d2b79f5;
      let t = Math.imul(h ^ h >>> 15, 1 | h);
      t ^= t + Math.imul(t ^ t >>> 7, 61 | t);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function neighbors(cell) {
    const x = cell % width, y = Math.floor(cell / width), out = [];
    for (let yy = Math.max(0, y - 1); yy <= Math.min(height - 1, y + 1); yy++) {
      for (let xx = Math.max(0, x - 1); xx <= Math.min(width - 1, x + 1); xx++) {
        const n = yy * width + xx; if (n !== cell) out.push(n);
      }
    }
    return out;
  }
  async function sprite(text, raised=false, color='#203a53', background='#dce5eb') {
    const c = document.createElement('canvas'); c.width = c.height = tile;
    const g = c.getContext('2d'); g.fillStyle = background; g.fillRect(0,0,tile,tile);
    g.strokeStyle = raised ? '#fff' : '#becbd5'; g.lineWidth = 1; g.strokeRect(.5,.5,24,24);
    if (raised) { g.strokeStyle='#8b9fac';g.beginPath();g.moveTo(24,0);g.lineTo(24,24);g.lineTo(0,24);g.stroke(); }
    if (text) { g.fillStyle=color;g.font='bold 18px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(text,12.5,13); }
    const image = new Image(); image.src = c.toDataURL(); await image.decode(); return image;
  }
  window.sgf = await Promise.all([sprite('',true),sprite('F',true,'#b63338'),sprite('*',false,'#fff','#bc3948')]);
  const colors=['','#2054b5','#17713f','#c13e3e','#5132a5','#8b4022','#157783','#21333b','#666'];
  window.bgf = await Promise.all(Array.from({length:9},(_,n)=>sprite(n?String(n):'',false,colors[n])));
  window.fgf = await Promise.all([sprite(':)',true),sprite(':D',true),sprite(':(',true)]).then(images=>images.map(im=>im.src));
  function draw(cell, image) { context.drawImage(image, (cell%width)*tile, Math.floor(cell/width)*tile); }
  function newBoard() {
    const w=Number($('width').value), h=Number($('height').value), m=Number($('mines').value);
    if (![w,h,m].every(Number.isInteger) || w<3 || h<3 || w>99 || h>99 || m<1 || m>w*h-9) {
      $('error').textContent='Use integer dimensions 3–99 and 1 to width × height − 9 mines.'; return;
    }
    if (window.o===1) finish('aborted');
    $('error').textContent=''; width=w;height=h;mines=m;seed=$('seed').value;
    values=null;opened=new Uint8Array(w*h);flagged=new Uint8Array(w*h);remaining=w*h-m;
    startedAt=undefined;firstCell=undefined;revealEvents=0;flagEvents=0;
    window.n=m;window.E=m;window.o=0;window.i=0;
    canvas.width=w*tile;canvas.height=h*tile;
    for(let c=0;c<w*h;c++)draw(c,window.sgf[0]);
    $('face').src=window.fgf[0];$('result').textContent=`${w} × ${h} · ${m} mines · seed ${seed}`;
  }
  function generate(first) {
    values=new Int8Array(width*height);
    const excluded=new Set([first,...neighbors(first)]);
    const choices=Array.from({length:values.length},(_,i)=>i).filter(i=>!excluded.has(i));
    const random=randomFor(seed);
    for(let j=0;j<mines;j++) {
      const selected=j+Math.floor(random()*(choices.length-j));
      [choices[j],choices[selected]]=[choices[selected],choices[j]];values[choices[j]]=-1;
    }
    for(let c=0;c<values.length;c++)if(values[c]!==-1)values[c]=neighbors(c).filter(n=>values[n]===-1).length;
  }
  function finish(outcome) {
    const elapsed=startedAt===undefined?null:performance.now()-startedAt;
    window.o=outcome==='win'?2:3;
    records.push({trial_id:records.length+1,source_version:'3.1.0',source_sha256:sourceHash,
      environment:'local-fixed-layout-demo-v1',seed,width,height,mines,first_cell:firstCell,
      first_click_rule:'zero-opening',outcome,elapsed_ms:elapsed,
      reveal_events:revealEvents,flag_events:flagEvents,started_utc:startedUtc,
      user_agent:navigator.userAgent,device_pixel_ratio:devicePixelRatio});
    $('export').disabled=false;
    $('result').textContent=`${outcome.toUpperCase()} · ${elapsed===null?'—':(elapsed/1000).toFixed(3)+' s'} · ${records.length} recorded runs`;
    $('face').src=window.fgf[outcome==='win'?1:2];
    if(outcome==='win')for(let c=0;c<values.length;c++)if(values[c]===-1)draw(c,window.sgf[1]);
  }
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('mousedown',event=>{
    if(window.o>1)return;
    const rect=canvas.getBoundingClientRect();
    const x=Math.floor((event.clientX-rect.left-canvas.clientLeft)/tile);
    const y=Math.floor((event.clientY-rect.top-canvas.clientTop)/tile);
    if(x<0||y<0||x>=width||y>=height)return;
    const cell=y*width+x;
    if(event.button===2) {
      if(opened[cell])return;
      flagEvents++;flagged[cell]=flagged[cell]?0:1;window.E+=flagged[cell]?-1:1;
      draw(cell,window.sgf[flagged[cell]?1:0]);return;
    }
    if(event.button!==0||flagged[cell]||opened[cell])return;
    revealEvents++;
    if(window.o===0) {
      startedAt=performance.now();startedUtc=new Date().toISOString();firstCell=cell;
      window.i=Date.now();window.o=1;generate(cell);
    }
    if(values[cell]===-1){draw(cell,window.sgf[2]);finish('loss');return;}
    const queue=[cell];
    for(let i=0;i<queue.length;i++) {
      const next=queue[i];if(opened[next]||flagged[next])continue;
      opened[next]=1;remaining--;draw(next,window.bgf[values[next]]);
      if(values[next]===0)for(const neighbor of neighbors(next))if(!opened[neighbor]&&!flagged[neighbor])queue.push(neighbor);
    }
    if(remaining===0)finish('win');
  });
  const presets={beginner:[9,9,10],intermediate:[16,16,40],expert:[30,16,99],large:[99,99,1960]};
  $('preset').addEventListener('change',()=>{const [w,h,m]=presets[$('preset').value];$('width').value=w;$('height').value=h;$('mines').value=m;});
  $('new').addEventListener('click',newBoard);
  $('export').addEventListener('click',()=>{
    const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([records.map(r=>JSON.stringify(r)).join('\n')+'\n'],{type:'application/x-ndjson'}));
    link.download='local-minesweeper-runs.jsonl';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  });
  const response=await fetch(sourcePath);if(!response.ok)throw new Error('Original userscript could not be loaded');
  const bytes=await response.arrayBuffer();
  sourceHash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
  const expected='5a1f6e11efa10ea47dab0accc649c02dac803f9918eb8138ab20d4dc3737423a';
  if(sourceHash!==expected)throw new Error('Unexpected source hash: this playground requires the original 3.1.0 file');
  newBoard();
  const defaults={autoFlag:false,probabilityGuess:true,fastMode:true};
  new Function('unsafeWindow','GM_getValue','GM_setValue',new TextDecoder().decode(bytes))(
    window,(key,fallback)=>JSON.parse(localStorage.getItem('demo:'+key)??JSON.stringify(defaults[key]??fallback)),
    (key,value)=>localStorage.setItem('demo:'+key,JSON.stringify(value)));
  const toolbar=canvas.closest('table').nextElementSibling;
  toolbar.id='solver-controls';$('board-viewport').after(toolbar);
  $('new').disabled=false;
})().catch(error=>{document.getElementById('error').textContent=error.message;});
