'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icons={
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4" stroke-width="2.4"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z"/>',
 pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
 full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
 exit:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 focus:'<circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
 eye:'<path d="M3 3l18 18M9 5.5Q16 3 22 12q-.9 1.7-3.3 4M6 7Q3 9 2 12q6 10 15 5M9 10a3.3 3.3 0 004.7 4.7"/>',
 show:'<path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 grid:[3,14].map(x=>[3,14].map(y=>'<rect x="'+x+'" y="'+y+'" width="7" height="7" rx="1.4"/>').join('')).join(''),
 close:'<path d="M6 6l12 12M18 6L6 18"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',
 down:'<path d="M5 9l7 7 7-7"/>',rise:'<path d="M5 12l7-6 7 6M5 18l7-6 7 6"/>'
};
function icon(el,key){el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[key]+'</svg>'}
$$('[data-icon]').forEach(n=>icon(n,n.dataset.icon));
const scenes=[
 ['大楼外景','欢迎来到希沃广西，一起去展厅和办公室看看。',.405,.27,.405,.46],
 ['公司大门及走廊全景','从电子班牌看到品牌墙，走廊尽头就是办公区。',.63,0,.90,.57,[.107,.41,'电子班牌','门边的电子班牌有横屏和竖屏两种样式。课表、班级通知和活动照片都能在这里展示。']],
 ['展厅1全景','沿着交互大屏往右看，窗边的课桌围成了小组。',.51,.5,.76,.59,[.465,.53,'交互大屏','沿着木色展墙，几块大小不同的屏幕依次排开。窗边的桌椅围成小组，方便一边看演示，一边讨论。']],
 ['公司展厅2','坐到学生的位置，正面和两侧的屏幕都在视线里。',.5,.555,.578,.656,[.495,.561,'多屏教室','正前方的三块屏幕围绕讲台排开，两侧墙面也配有大屏。回到上一间展厅，可以对比两种座位布局和观看角度。']],
 ['大会议室','长桌两侧相对而坐，右手边是一整面落地窗。',.52,.56,.59,.64,[.52,.51,'会议大屏','会议桌正前方是大屏，摄像头装在屏幕上方。坐在长桌两边，也能一起看屏幕上的内容。']],
 ['办公区域','窗边一排排工位，木色桌面配着绿色隔板。',.49,.78,.52,.63,[.76,.55,'开放工位','低隔板把长桌分成独立的工位。桌下有抽屉，靠墙的木柜可以收纳文件和办公用品。']],
 ['休闲区','在沙发上坐一会儿，或是端杯咖啡去窗边看晚霞。',.42,.77,.36,.48,[.69,.54,'咖啡角','咖啡机和微波炉放在靠墙的台面上，旁边就是冰箱。窗边一排高脚椅，正对着开阔的江景。']],
 ['窗外美景','晚霞还没散去，江上的桥和两岸的楼宇已亮起灯。',.41,.32,.525,.48]
];
const shortNames=scenes.map(([name],i)=>i===1?'大门及走廊':name);
const keys=['1','entry','hall','6','meeting','desk','lounge','sunset'];
const photos=keys.map(k=>['photos/'+k+'.jpg','photos/t'+k+'.jpg']);
const last=scenes.length-1;
const wide=n=>n===1||n===2;
// Luminance curve, RGB midtone balance, saturation, shear and perspective.
const profiles=[
 [[3,36,80,119,151,179,207,234,253],[-5,1,9],1.21,.004,-.014,0,-.025],
 [[2,36,73,109,142,174,204,232,253],[-2,1,3],1.02,0,0,0,0],
 [[2,35,69,102,135,166,198,228,253],[0,0,1],1.01,0,0,0,0],
 [[3,34,73,112,146,180,210,234,252],[2,1,3],1.06,0,0,0,.085],
 [[3,37,74,109,142,175,204,232,254],[2,0,-1],1.03,0,0,0,0],
 [[1,33,65,97,129,161,193,225,254],[0,0,0],1,0,0,0,0],
 [[2,36,75,111,144,176,206,233,254],[2,0,1],1.04,0,0,0,0],
 [[1,34,67,99,130,161,193,224,254],[0,0,0],1,0,0,0,0]
];
const ns='http://www.w3.org/2000/svg';
const defs=document.createElementNS(ns,'svg');
defs.setAttribute('aria-hidden','true');
defs.style.cssText='position:absolute;left:0;top:0;width:0;height:0;pointer-events:none';
defs.innerHTML='<defs>'+profiles.map(([values,tint,sat],i)=>{
 const curves=tint.map((shift,j)=>{
  const vals=values.map((v,k)=>((v+shift*Math.sin(Math.PI*k/8))/255).toFixed(4));
  return '<feFunc'+'RGB'[j]+' type="table" tableValues="'+vals.join(' ')+'"/>';
 }).join('');
 return '<filter id="light'+i+'" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%"><feComponentTransfer>'+curves+'</feComponentTransfer><feColorMatrix type="saturate" values="'+sat+'"/></filter>';
}).join('')+'</defs>';
document.body.prepend(defs);
function color(el,n){
 el.style.filter=wide(n)?'brightness(1.045)':n===5||n===7?'none':'url(#light'+n+')';
}
function optics(i){
 const [,,,r,s,p,q]=profiles[i];
 // Choose the smallest uniform crop that keeps all four corners inside the photograph.
 let scale=1;
 for(const u of [-.5,.5])for(const v of [-.5,.5]){
  const X=(u-s*v)/(1-r*s),Y=(v-r*u)/(1-r*s);
  scale=Math.max(scale,2*Math.max(Math.abs(X),Math.abs(Y))+p*X+q*Y);
 }
 scale+=.002;
 return {
  matrix:(W,H)=>' translate3d('+W/2+'px,'+H/2+'px,0) matrix3d('+[scale,scale*r*H/W,0,p/W,scale*s*W/H,scale,0,q/H,0,0,1,0,0,0,0,1].join(',')+') translate3d('+(-W/2)+'px,'+(-H/2)+'px,0)',
  point:(u,v)=>{u-=.5;v-=.5;const k=scale/(1+p*u+q*v);return [.5+k*(u+s*v),.5+k*(v+r*u)]}
 };
}
const lenses=profiles.map((_,i)=>optics(i));

const camera=$('#camera'),tour=$('#tour'),rail=$('#rail'),dlg=$('dialog'),mark=$('#advance'),detail=$('#detail');
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),wrap=n=>(n+scenes.length)%scenes.length;
let current=0,requested=0,version=0,image,zoom=1.045,cx,cy,w,h,iw,ih,playTimer,noticeTimer,slideTimer;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
function notify(str){clearTimeout(noticeTimer);$('#notice').textContent=str;noticeTimer=setTimeout(()=>$('#notice').textContent='',2300)}
scenes.forEach(([name],i)=>{
 const b=document.createElement('button');
 b.className='thumb'; b.title=name;b.innerHTML='<img alt="" src="'+photos[i][1]+'">'+shortNames[i];
 color(b.querySelector("img"),i);b.onclick=()=>visit(i);rail.append(b);
});
function centerThumb(animate){
 const t=rail.children[current];
 rail.scrollTo({left:rail.scrollLeft+t.getBoundingClientRect().left-rail.getBoundingClientRect().left+(t.offsetWidth-rail.clientWidth)/2,behavior:animate&&!reduced.matches?'smooth':'instant'});
}
let panFrame=0,viewportTop=0,footerTop=0,layer;
function cancelPan(){cancelAnimationFrame(panFrame);panFrame=0}
function home(){
 cancelPan();
 if(!image)return;
 const s=scenes[current],pano=wide(current);
 w=camera.clientWidth;
 footerTop=$('footer').getBoundingClientRect().top;
 viewportTop=pano&&!tour.classList.contains('clean')?Math.ceil($('header').getBoundingClientRect().bottom+12):0;
 const foot=viewportTop&&camera.clientHeight>590?Math.min(camera.clientHeight*.20,camera.clientHeight-footerTop-15):0;
 h=camera.clientHeight-viewportTop-foot;
 layer.style.top=viewportTop+'px';layer.style.bottom=foot+'px';
 zoom=pano?1:1.065;
 const f=Math.max(w/image.naturalWidth,h/image.naturalHeight);
 iw=image.naturalWidth*f;ih=image.naturalHeight*f;
 cx=.5+(s[2]-.5)*clamp((1.55-w/h)*1.12,0,1);
 cy=(.5*h+(ih*zoom-h)*s[3])/(ih*zoom);
 render();
}
function resumePan(){const wait=sweep(true);if(playTimer)auto(wait)}
function sweep(resume=false){
 cancelPan();
 if(!image||reduced.matches)return 0;
 const edge=w/(2*iw*zoom),pano=wide(current);
 const distance=Math.min(.16,w/(iw*zoom)*.33);
 const start=resume?cx:pano?edge:Math.max(edge,cx-distance);
 const end=pano?1-edge:Math.min(1-edge,(resume?scenes[current][2]:cx)+distance);
 const duration=pano?clamp((end-start)*iw*zoom/w*3550,resume?2800:10500,23500):7900;
 if(end-start<.001){render();return 0}
 const t0=performance.now()+650;
 cx=start;render();
 function frame(time){
  const t=clamp((time-t0)/duration,0,1);
  // Short acceleration and braking, steady motion through the middle.
  const a=.14;
  const progress=t<a?t*t/(2*a*(1-a)):t>1-a?1-(1-t)**2/(2*a*(1-a)):(t-a/2)/(1-a);
  cx=start+(end-start)*progress;render();
  panFrame=t<1?requestAnimationFrame(frame):0;
 }
 panFrame=requestAnimationFrame(frame);
 return duration+650;
}
function render(){
 if(!image)return;
 const W=iw*zoom,H=ih*zoom,s=scenes[current];
 cx=clamp(cx,w/(2*W),1-w/(2*W)); cy=clamp(cy,h/(2*H),1-h/(2*H));
 const x=cx*W,y=cy*H;
 // A small perspective correction while looking off-axis, limited by the visible photo edges.
 const margin=Math.min(x-w/2,W-x-w/2,y-h/2,H-y-h/2);
 const strength=wide(current)?0:clamp(margin/Math.max(w,h)*10,0,1);
 const a=(cx-.5)*.36*strength,b=(.5-cy)*.32*strength,D=1.5*Math.max(w,h);
 if(image.style.width!==W+'px'){image.style.width=W+'px';image.style.height=H+'px'}
 image.style.transform='perspective('+D+'px) rotateY('+a+'rad) rotateX('+b+'rad) translate3d('+(-x)+'px,'+(-y)+'px,0)'+lenses[current].matrix(W,H);
 const project=(u,v)=>{
  [u,v]=lenses[current].point(u,v);
  const dx=u*W-x,dy=v*H-y,z=-dx*Math.sin(a)+dy*Math.sin(b)*Math.cos(a),k=D/(D-z);
  return [w/2+k*(dx*Math.cos(a)+dy*Math.sin(b)*Math.sin(a)),viewportTop+h/2+k*dy*Math.cos(b)];
 };
 const put=(el,X,Y)=>{el.style.left=X+'px';el.style.top=Y+'px'};
 const [mx,my]=project(s[4],s[5]);
 const bottom=footerTop;
 const X=clamp(mx,72,w-123),Y=clamp(my,Math.min(158,h*.4),bottom-36);
 put(mark,X,Y);
 mark.hidden=false;
 detail.hidden=!s[6];
 if(s[6]){
  const [u,v]=project(...s[6]);
  put(detail,u,v);
  detail.hidden=u<65||u>w-118||v<92||v>bottom-25||(!mark.hidden&&Math.abs(u-X)<125&&Math.abs(v-Y+28)<76);
 }
 $('#more').hidden=!s[6]||!detail.hidden;
 $('#plus').disabled=zoom>=3;$('#minus').disabled=zoom<=1;
}
function magnify(z,X=w/2,Y=h/2+viewportTop){
 if(!image)return;
 z=clamp(z,1,3);
 cx+=(X-w/2)*(1/zoom-1/z)/iw;cy+=(Y-viewportTop-h/2)*(1/zoom-1/z)/ih;
 zoom=z;render();
}
function stop(){cancelPan();clearTimeout(playTimer);playTimer=null;$('#play').classList.remove('on');icon($('#play i'),'play');$('#play span').textContent='自动漫游';$('#play').setAttribute('aria-label','自动漫游');$('#play').title='自动漫游'}
function auto(wait){
 clearTimeout(playTimer);
 $('#play').classList.add('on');icon($('#play i'),'pause');$('#play span').textContent='暂停漫游';$('#play').setAttribute('aria-label','暂停漫游');$('#play').title='暂停漫游';
 playTimer=setTimeout(()=>{if(current===last){stop();return}visit(current+1,true)},Math.max(7000,wait+1100));
}
async function visit(n,playing=false){
 if(!playing)stop();
 const ticket=++version;
 requested=wrap(n);n=requested;
 const pic=new Image();pic.alt=scenes[n][0];pic.draggable=false;
 try{
  await new Promise((ok,bad)=>{pic.onload=ok;pic.onerror=bad;pic.src=photos[n][0]});
  if(pic.decode)await pic.decode().catch(()=>{});
 }catch{
  if(ticket===version){stop();requested=current;notify('照片加载失败，请重新选择场景')}return;
 }
 if(ticket!==version||(playing&&!$('#play').classList.contains('on'))){if(ticket===version)requested=current;return}
 cancelPan();
 const old=layer;
 image=pic;color(pic,n);
 const slide=document.createElement('div');
 slide.className='slide';
 layer=document.createElement('div');
 layer.className='frame';
 if(wide(n))slide.style.setProperty('--back','url("'+photos[n][1]+'")');
 layer.append(pic);slide.append(layer);camera.append(slide);
 current=n;
 const s=scenes[n];
 $('#intro b').textContent='0'+(n+1);$('.counter em').style.width=(n+1)/scenes.length*100+'%';
 $('h1').textContent=s[0];$('h1').classList.toggle('long',n===1);$('#intro p').textContent=s[1];
 $('#advance span').textContent=n===last?'回到起点':shortNames[n+1];
 if(s[6])$('#detail span').textContent=s[6][2];
 $$('.thumb').forEach((el,j)=>el.setAttribute('aria-current',j===current?'true':'false'));
 home();centerThumb(!!old);
 const wait=sweep();
 if(old){
  const prior=old.parentElement;
  if(!reduced.matches&&slide.animate){
   const options={duration:650,easing:'cubic-bezier(.32,0,.18,1)'};
   const anim=slide.animate([{transform:'translate3d(-100%,0,0)'},{transform:'translate3d(0,0,0)'}],options);
   anim.onfinish=()=>prior.remove();
   $('#marks').animate([{opacity:0,offset:0},{opacity:0,offset:.55},{opacity:1}],options);
   $('#intro').animate([{opacity:0,transform:'translateX(-22px)'},{opacity:1,transform:'none'}],options);
  }else prior.remove();
 }
 if(playing&&$('#play').classList.contains('on'))auto(wait);
 const preload=new Image();preload.src=photos[wrap(current+1)][0];
}
function showInfo(about){
 stop();
 const s=scenes[current],d=s[6],im=$('.picture img');
 color(im,about?2:current);im.src=photos[about?2:current][0];im.alt=about?'希沃广西展厅':s[0];
 im.style.objectPosition=about?'50% 55%':d[0]*100+'% '+d[1]*100+'%';
 im.style.transformOrigin=im.style.objectPosition;
 im.style.transform=about?'none':'scale(1.55)';
 $('.kicker').textContent=about?'视源股份  /  seewo':s[0];
 $('#modalTitle').textContent=about?'走进希沃广西':d[2];
 $('#copy').innerHTML=about?'<p>希沃是视源股份旗下的教育品牌。在广西演示中心，我们把电子班牌、交互大屏和教学展台放进走廊与教室，展示师生日常使用它们的场景。</p><p>从门口的班级通知到讲台上的作业讲评，沿途可以看到一堂课内外的不同环节。参观完展厅，再去看看团队的办公室和窗外的江景。</p>':'<p>'+d[3]+'</p>';
 $('#go').textContent=about?'参观公司展厅':'继续漫游';$('#go').onclick=()=>{dlg.close();if(about)visit(2)};
 dlg.showModal();
}
$('#close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('#about').onclick=()=>showInfo(true);detail.onclick=$('#more').onclick=()=>showInfo(false);
reduced.addEventListener?.('change',()=>{if(reduced.matches)stop()});
$('#play').onclick=()=>{if(playTimer)stop();else if(current===last){auto(0);visit(0,true)}else if(panFrame){auto(sweep(true))}else{home();auto(sweep())}};
$('#play').title='自动漫游';$('#about').title='公司介绍';
$('#next').onclick=mark.onclick=()=>visit(requested+1);
$('#prev').onclick=()=>visit(requested-1);
$('#plus').onclick=()=>{stop();magnify(zoom*1.22)};
$('#minus').onclick=()=>{stop();magnify(zoom/1.22)};
$('#reset').onclick=()=>{stop();home()};
$('#catalog').onclick=()=>{
 const folded=tour.classList.toggle('fold');
 $('#catalog').setAttribute('aria-expanded',!folded);
 centerThumb(false);footerTop=$('footer').getBoundingClientRect().top;render();
};
$('#clear').onclick=$('#restore').onclick=()=>{tour.classList.toggle('clean');if(wide(current)){const pos=cx,run=!!panFrame;home();cx=pos;render();if(run)resumePan()}};
function syncFull(){
 const on=document.fullscreenElement||document.webkitFullscreenElement;
 icon($('#full i'),on?'exit':'full');$('#full').title=on?'退出全屏':'全屏浏览';
 $('#full').setAttribute('aria-label',$('#full').title);
}
if(!tour.requestFullscreen&&!tour.webkitRequestFullscreen)$('#full').hidden=true;
$('#full').onclick=async()=>{
 try{if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await (tour.requestFullscreen||tour.webkitRequestFullscreen).call(tour)}
 catch{notify('当前窗口不支持全屏，已隐藏界面');tour.classList.add('clean')}
};
document.addEventListener('fullscreenchange',syncFull);document.addEventListener('webkitfullscreenchange',syncFull);
const pointers=new Map();
function gesture(){
 const points=[...pointers.values()],p=points[0],q=points[1]||p;
 return [(p[0]+q[0])/2,(p[1]+q[1])/2,Math.hypot(p[0]-q[0],p[1]-q[1])];
}
camera.onpointerdown=e=>{
 if(!image)return;
 stop();camera.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
};
camera.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return;
 const [x,y,d]=gesture();pointers.set(e.pointerId,[e.clientX,e.clientY]);const [X,Y,D]=gesture();
 cx-=(X-x)/(iw*zoom);cy-=(Y-y)/(ih*zoom);
 if(d&&D)magnify(zoom*D/d,X,Y);else render();
};
camera.onlostpointercapture=camera.onpointercancel=camera.onpointerup=e=>pointers.delete(e.pointerId);
camera.onwheel=e=>{e.preventDefault();stop();magnify(zoom*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)};
camera.ondblclick=e=>{stop();if(zoom>1.1)home();else magnify(1.8,e.clientX,e.clientY)};
window.onkeydown=e=>{
 if(dlg.open||e.metaKey||e.ctrlKey||e.altKey)return;
 switch(e.key){
 case 'ArrowLeft':visit(requested-1);break;
 case 'ArrowRight':visit(requested+1);break;
 case 'Escape':tour.classList.remove('clean');stop();break;
 case '+':case '=':$('#plus').click();break;
 case '-':$('#minus').click();break;
 case '0':$('#reset').click();break;
 default:return;
 }
 e.preventDefault();
};
window.onresize=()=>{clearTimeout(slideTimer);slideTimer=setTimeout(()=>{const run=!!panFrame,pos=cx;home();if(run){cx=pos;resumePan()}centerThumb(false)},60)};
document.onvisibilitychange=()=>{if(document.hidden)stop()};
visit(0);
