const base = new URL('./', import.meta.url);
class GiroProtese extends HTMLElement {
 connectedCallback(){
  if(this.cleanup)return;
  const shadow = this.shadowRoot || this.attachShadow({mode:'open'});
  const poster = new URL('inizio.webp',base).href;
  shadow.innerHTML = `<style>
  :host{display:block;min-width:0;--gold-line:#d8b04c}
  .turntable{position:relative;isolation:isolate;width:100%;overflow:hidden}
  .spin{position:absolute;pointer-events:none}
  .spin img,.spin canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
  .spin canvas{display:none}.spin.ready canvas{display:block}.spin.ready img{visibility:hidden}
.turntable{z-index:2;height:min(76svh,720px);align-self:stretch;min-height:420px;margin:0}
.turntable .orbit,.turntable::before{display:none}
.spin{inset:0 4% 3% 4%;z-index:2}
.arc{position:absolute;z-index:1;left:-62%;right:-14%;top:47%;height:36%;overflow:visible;pointer-events:none}
.arc path{fill:none;stroke:var(--gold-line);stroke-opacity:.62;stroke-width:1.2;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1}
.drawn .arc path{stroke-dashoffset:0;transition:stroke-dashoffset 1.4s cubic-bezier(.33,0,.2,1)}
.light{position:absolute;z-index:0;inset:-12% -30%;pointer-events:none;
 background:radial-gradient(ellipse 30% 34% at var(--lx,50%) var(--ly,34%),#fffef8 0%,rgba(255,253,244,.75) 32%,rgba(255,253,244,0) 72%)}
.arcDot{position:absolute;z-index:3;left:0;top:0;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#ad812e;
 box-shadow:0 0 0 5px rgba(173,129,46,.16);opacity:0;pointer-events:none}
.drawn .arcDot{opacity:1;transition:opacity .5s 1.2s}
.floor{position:absolute;z-index:1;left:26%;right:34%;bottom:4.5%;height:26px;border-radius:50%;
 background:radial-gradient(ellipse at center,rgba(16,62,50,.26) 0%,rgba(16,62,50,.1) 45%,transparent 72%);filter:blur(5px)}


  .arc{width:176%}
  /* .ref: curva completa, invisível, que guia a bolinha (6% → 94%); a linha visível é a mesma curva começando nos 6% */
  .arc path.ref{stroke:none}
  /* o arco sai da figura (no desktop, começa junto ao texto do hero; no mobile, o início e a bolinha ficam logo à esquerda da figura); o recorte fica por conta do .opening */
  .turntable{overflow:visible}
  @media(max-width:720px){.turntable{height:clamp(245px,68vw,370px);min-height:0}.spin{inset:0 -10% 4% -13%}.floor{left:22%;right:21%;bottom:7%;height:14px}.arc{left:-8%;width:106%;height:19%;top:65%}.light{inset:0}}
  @media(prefers-reduced-motion:reduce){.arc path{stroke-dashoffset:0;transition:none}.arcDot{display:none}}
  </style><figure class="turntable" role="img" aria-label="Prótese com encaixe em fibra de carbono"><div class="light" aria-hidden="true"></div><svg class="arc" viewbox="0 0 1000 200" preserveaspectratio="none" aria-hidden="true"><path class="ref" d="M0 150 C 260 40, 560 30, 760 92 S 960 170, 1000 140"></path><path pathlength="1" d="M57.53 127.5 C 303.27 38.92, 574.6 34.53, 760 92 C 960 154, 960 170, 1000 140"></path></svg><div class="floor" aria-hidden="true"></div><div class="spin"><img src="${poster}" alt=""><canvas width="480" height="864" aria-hidden="true"></canvas></div><i class="arcDot" aria-hidden="true"></i></figure>`;
 const opening=this.closest('[data-capa]') || this;
 const label=this.getAttribute('descricao');
 if(label)shadow.querySelector('figure').setAttribute('aria-label',label);
 const spin = shadow.querySelector('.spin');
 const canvas = spin.querySelector('canvas');
 const ctx = canvas.getContext('2d');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const compact = matchMedia('(max-width:720px)').matches || navigator.connection?.saveData;
 const scale = compact ? .5 : .75;
 const width = 320 * scale, height = 816 * scale;
 canvas.width = 480 * scale;
 canvas.height = 864 * scale;
 const fig = spin.closest('.turntable');
 const arc = fig.querySelector('.arc'), path = arc.querySelector('path');
 const dot = fig.querySelector('.arcDot');
 const length = path.getTotalLength();
 const sheets = new Map();
 const start = 48, first = 2, count = 116;
 let visible = true, ticket = 0, drawn = -1, position = 0, last = 0;
 let introStart = null, introDone = false;
 let heroTop=0, heroHeight = 1, arcBox, figBox;

 function schedule(){
  if(!ticket && visible && !document.hidden && !reduced.matches && ctx)
   ticket = requestAnimationFrame(paint);
 }
 function sheetAt(index){
  if(sheets.has(index))return sheets.get(index);
  const img = new Image();
  img.decoding = 'async';
  img.src = new URL((compact ? 'turn-small-r2/' : 'turn-r2/') + index + '.webp', base).href;
  const entry = {img,ready:false};
  sheets.set(index,entry);
  img.decode().then(()=>{entry.ready=true;schedule()},()=>{});
  return entry;
 }
 function paint(now){
  ticket = 0;
  if(!visible || reduced.matches || document.hidden)return;
  const progress = Math.min(1,Math.max(0,(scrollY-heroTop)/(heroHeight*.9)));
  const target = progress * count;
  position += (target-position)*(1-Math.exp(-Math.min(64,now-last)/70));
  if(Math.abs(target-position)<.1)position=target;
  last=now;
  const t = introStart===null ? 0 : Math.min(1,(now-introStart)/1400);
  const offset = introDone ? 0 : -13*Math.pow(1-t,3);
  const frame = first + (start-first+Math.round(position+offset)+count)%count;
  const index = Math.floor(frame/6), entry = sheetAt(index);
  sheetAt((index+(position>target ? 19 : 1))%20);
  for(const key of sheets.keys()){
   const distance=Math.abs(index-key);
   if(Math.min(distance,20-distance)>2)sheets.delete(key);
  }
  if(entry.ready && frame!==drawn){
   ctx.clearRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(entry.img,(frame%3)*width,Math.floor(frame%6/3)*height,width,height,
                 80*scale,32*scale,width,height);
   spin.classList.add('ready');
   drawn=frame;
  }
  if(entry.ready && introStart===null)introStart=now;
  if(t===1)introDone=true;
  const pt=path.getPointAtLength(length*(.06+.88*progress));
  dot.style.transform='translate('+(arcBox.left-figBox.left+pt.x*arcBox.width/1000)+'px,'+
                       (arcBox.top-figBox.top+pt.y*arcBox.height/200)+'px)';
  if(position!==target || (introStart!==null && !introDone))schedule();
 }
 function measure(){
  heroHeight=opening.offsetHeight;
  heroTop=opening.getBoundingClientRect().top+scrollY;
  arcBox=arc.getBoundingClientRect();
  figBox=fig.getBoundingClientRect();
  schedule();
 }
 function preference(){
  if(reduced.matches){
   spin.classList.remove('ready');
   drawn=-1;
  }
  measure();
 }
 requestAnimationFrame(()=>{fig.classList.add('drawn')});
 const controller=new AbortController();
 const options={signal:controller.signal};
 addEventListener('scroll',schedule,{...options,passive:true});
 addEventListener('resize',measure,options);
 addEventListener('pageshow',measure,options);
 document.addEventListener('visibilitychange',schedule,options);
 reduced.addEventListener('change',preference,options);
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()});
 observer.observe(opening);
 const resize=new ResizeObserver(measure);resize.observe(opening);
 this.cleanup=()=>{visible=false;controller.abort();observer.disconnect();resize.disconnect();cancelAnimationFrame(ticket)};
 measure();
 }
 disconnectedCallback(){this.cleanup?.();this.cleanup=null}
}
if(!customElements.get('giro-protese'))customElements.define('giro-protese',GiroProtese);
