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
 ['公司大门','推开玻璃门，迎面是视源股份和旗下品牌的标识。',.5,.24,.59,.54,[.352,.34,'认识希沃','希沃是视源股份旗下的教育品牌。走进广西演示中心，可以从走廊里的电子班牌，一路看到教室里的交互大屏，了解这些设备怎样融入校园。']],
 ['走廊展示 1','一竖一横两块画屏，把诗词和校园故事带到走廊。',.53,.46,.705,.59,[.364,.48,'数字画屏','竖屏用留白衬托一首短诗，横屏把校门照片、校名和简介排在一起。同一面墙上，两种尺寸的画屏各有适合的内容。']],
 ['走廊展示 2','沿着电子班牌往前走，玻璃门后就是希沃广西展厅。',.67,.49,.757,.575,[.335,.389,'电子班牌','屏幕上可以分区展示班级信息和通知。留意门边那一块横屏，上面写着“希沃广西演示中心”。']],
 ['公司展厅','从讲台到后排，看看老师和学生各自的视野。',.6,.51,.851,.515,[.505,.505,'交互大屏','讲台前有几种不同尺寸的显示设备。沿左侧墙面看过去，还能找到教学展台和麦克风。老师可以把纸上的作业展示在大屏上，和全班一起讨论。']],
 ['公司展厅 2','坐到学生的位置，正面和两侧的屏幕都在视线里。',.5,.555,.578,.656,[.495,.561,'多屏教室','正前方的三块屏幕围绕讲台排开，两侧墙面也配有大屏。切换到上一间展厅，可以对比两种座位布局和观看角度。']],
 ['办公区域','展厅之外，大家在临窗的开放工位上办公。',.41,.53,.447,.376,[.685,.39,'共享空间','长桌之间用低隔板划分工位，右侧沿墙布置了一整排储物柜。另一边的落地窗让光线照进办公区。']],
 ['茶歇区域','泡杯咖啡，在长桌边和同事坐一会儿。',.475,.45,.263,.398,[.553,.395,'茶歇一角','茶歇区紧邻工位。咖啡机、微波炉和冰箱沿墙排开，窗边的吧台正好可以看城市的傍晚。']],
 ['窗外景色','从办公室望出去，桥上的车灯沿着江面亮了起来。',.699,.58,.634,.48]
];
const original=['大楼外景','公司大门','公司走廊展示1','公司走廊展示2','公司展厅','公司展厅2','办公区域','茶歇区域','透过窗户看到的外景'];
const photos=scenes.map((_,i)=>['photos/'+(i+1)+'.jpg','photos/t'+(i+1)+'.jpg']);
// Scene-specific display profiles: tone samples, RGB midtone balance, saturation,
// then vertical & horizontal shear and perspective in normalized photo coordinates.
const profiles=[
 [[3,36,80,119,151,179,207,234,253],[-5,1,9],1.21, .004,-.014,0,-.025],
 [[3,35,76,114,153,185,214,238,253],[-5,2,11],1.07, .012, .005,0,-.19],
 [[4,36,74,112,147,181,212,236,254],[-7,1,15],1.02,.021,-.009,.056,0],
 [[4,37,78,117,153,187,216,237,253],[-3,0,9],1.06,.014,-.023,0,-.025],
 [[3,35,78,116,151,184,213,235,251],[1,1,2],1.07,.005,-.01,0,.03],
 [[3,34,73,112,146,180,210,234,252],[2,1,3],1.06,0,0,0,.085],
 [[3,33,73,111,150,184,212,237,253],[5,2,-2],1.10,.022,-.039,0,.012],
 [[2,20,51,95,145,186,219,241,253],[-1,1,5],1.13,.012,-.003,0,.08],
 [[2,23,56,94,135,172,209,237,253],[4,0,1],1.22,.039,-.02,0,0]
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
function color(el,n){el.style.filter='url(#light'+n+')'}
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
 b.className='thumb'; b.title=original[i];b.innerHTML='<img alt="" src="'+photos[i][1]+'">'+name;
 color(b.querySelector("img"),i);b.onclick=()=>visit(i);rail.append(b);
});
function centerThumb(animate){
 const t=rail.children[current];
 rail.scrollTo({left:rail.scrollLeft+t.getBoundingClientRect().left-rail.getBoundingClientRect().left+(t.offsetWidth-rail.clientWidth)/2,behavior:animate&&!reduced.matches?'smooth':'instant'});
}
function home(){
 if(!image)return;
 const s=scenes[current];
 w=camera.clientWidth;h=camera.clientHeight;
 zoom=1.045;
 const f=Math.max(w/image.naturalWidth,h/image.naturalHeight);
 iw=image.naturalWidth*f;ih=image.naturalHeight*f;
 cx=.5+(s[2]-.5)*Math.min(1,Math.max(0,1.55-w/h)*1.12);
 if(w/h<1){
  const left=(w/2-68)/(iw*zoom),right=(w/2-112)/(iw*zoom);
  const [target]=lenses[current].point(s[4],s[5]);cx=clamp(cx,target-right,target+left);
 }
 cy=(.5*h+(ih*zoom-h)*s[3])/(ih*zoom);
 render();
}
function render(){
 if(!image)return;
 const W=iw*zoom,H=ih*zoom,s=scenes[current];
 cx=clamp(cx,w/(2*W),1-w/(2*W)); cy=clamp(cy,h/(2*H),1-h/(2*H));
 const x=cx*W,y=cy*H;
 // A small perspective correction while looking off-axis, limited by the visible photo edges.
 const margin=Math.min(x-w/2,W-x-w/2,y-h/2,H-y-h/2);
 const strength=clamp(margin/Math.max(w,h)*10,0,1);
 const a=(cx-.5)*.36*strength,b=(.5-cy)*.32*strength,D=1.5*Math.max(w,h);
 image.style.width=W+'px';image.style.height=H+'px';
 image.style.transform='perspective('+D+'px) rotateY('+a+'rad) rotateX('+b+'rad) translate3d('+(-x)+'px,'+(-y)+'px,0)'+lenses[current].matrix(W,H);
 const project=(u,v)=>{
  [u,v]=lenses[current].point(u,v);
  const dx=u*W-x,dy=v*H-y,z=-dx*Math.sin(a)+dy*Math.sin(b)*Math.cos(a),k=D/(D-z);
  return [w/2+k*(dx*Math.cos(a)+dy*Math.sin(b)*Math.sin(a)),h/2+k*dy*Math.cos(b)];
 };
 const put=(el,X,Y)=>{el.style.left=X+'px';el.style.top=Y+'px'};
 const [mx,my]=project(s[4],s[5]);
 const bottom=$('footer').getBoundingClientRect().top;
 const X=clamp(mx,68,w-112),Y=clamp(my,Math.min(158,h*.4),bottom-36);
 put(mark,X,Y);
 mark.hidden=mx<-35||mx>w+35||my<0||my>h;
 detail.hidden=!s[6];
 if(s[6]){
  const [u,v]=project(...s[6]);
  put(detail,u,v);
  detail.hidden=u<65||u>w-118||v<92||v>bottom-25||(!mark.hidden&&Math.abs(u-X)<125&&Math.abs(v-Y+28)<76);
 }
 $('#more').hidden=!s[6]||!detail.hidden;
 $('#plus').disabled=zoom>=3;$('#minus').disabled=zoom<=1;
}
function magnify(z,X=w/2,Y=h/2){
 if(!image)return;
 z=clamp(z,1,3);
 cx+=(X-w/2)*(1/zoom-1/z)/iw;cy+=(Y-h/2)*(1/zoom-1/z)/ih;
 zoom=z;render();
}
function stop(){clearTimeout(playTimer);playTimer=null;$('#play').classList.remove('on');icon($('#play i'),'play');$('#play span').textContent='自动漫游';$('#play').setAttribute('aria-label','自动漫游');$('#play').title='自动漫游'}
function auto(){
 clearTimeout(playTimer);
 $('#play').classList.add('on');icon($('#play i'),'pause');$('#play span').textContent='暂停漫游';$('#play').setAttribute('aria-label','暂停漫游');$('#play').title='暂停漫游';
 playTimer=setTimeout(()=>{if(current===8){stop();return}visit(current+1,true)},7500);
}
async function visit(n,playing=false){
 if(!playing)stop();
 const ticket=++version;
 requested=wrap(n);n=requested;
 const pic=new Image();pic.alt=original[n];pic.draggable=false;
 try{
  await new Promise((ok,bad)=>{pic.onload=ok;pic.onerror=bad;pic.src=photos[n][0]});
  if(pic.decode)await pic.decode().catch(()=>{});
 }catch{
  if(ticket===version){stop();requested=current;notify('照片加载失败，请重新选择场景')}return;
 }
 if(ticket!==version)return;
 const old=image;image=pic;color(pic,n);camera.append(pic);
 current=n;
 const s=scenes[n];
 $('#intro b').textContent='0'+(n+1);$('.counter em').style.width=(n+1)/9*100+'%';
 $('h1').textContent=s[0];$('#intro p').textContent=s[1];
 $('#advance span').textContent=n===8?'回到起点':scenes[n+1][0];
 if(s[6])$('#detail span').textContent=s[6][2];
 $$('.thumb').forEach((el,j)=>el.setAttribute('aria-current',j===current?'true':'false'));
 home();centerThumb(!!old);
 if(old){
  if(!reduced.matches&&pic.animate){
   const anim=pic.animate([{opacity:0,scale:'1.045'},{opacity:1,scale:'1'}],{duration:520,easing:'ease-out'});
   anim.onfinish=()=>old.remove();
   $('#intro').animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:410});
  }else old.remove();
 }
 if(playing&&$('#play').classList.contains('on'))auto();
 const preload=new Image();preload.src=photos[wrap(current+1)][0];
}
function showInfo(about){
 stop();
 const s=scenes[current],d=s[6],im=$('.picture img');
 color(im,about?4:current);im.src=photos[about?4:current][0];im.alt=about?'希沃广西展厅':s[0];
 im.style.objectPosition=about?'50% 55%':d[0]*100+'% '+d[1]*100+'%';
 im.style.transformOrigin=im.style.objectPosition;
 im.style.transform=about?'none':'scale(1.55)';
 $('.kicker').textContent=about?'视源股份  /  seewo':s[0];
 $('#modalTitle').textContent=about?'走进希沃广西':d[2];
 $('#copy').innerHTML=about?'<p>希沃是视源股份旗下的教育品牌。在广西演示中心，我们把电子班牌、交互大屏和教学展台放进走廊与教室，展示师生日常使用它们的场景。</p><p>从门口的班级通知到讲台上的作业讲评，沿途可以看到一堂课内外的不同环节。参观完展厅，再去看看团队的办公室和窗外的江景。</p>':'<p>'+d[3]+'</p>';
 $('#go').textContent=about?'参观公司展厅':'继续漫游';$('#go').onclick=()=>{dlg.close();if(about)visit(4)};
 dlg.showModal();
}
$('#close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('#about').onclick=()=>showInfo(true);detail.onclick=$('#more').onclick=()=>showInfo(false);
$('#play').onclick=()=>{if(playTimer)stop();else{auto();if(current===8)visit(0,true)}};
$('#play').title='自动漫游';$('#about').title='公司介绍';
$('#next').onclick=mark.onclick=()=>visit(requested+1);
$('#prev').onclick=()=>visit(requested-1);
$('#plus').onclick=()=>{stop();magnify(zoom*1.22)};
$('#minus').onclick=()=>{stop();magnify(zoom/1.22)};
$('#reset').onclick=()=>{stop();home()};
$('#catalog').onclick=()=>{
 const folded=tour.classList.toggle('fold');
 $('#catalog').setAttribute('aria-expanded',!folded);
 centerThumb(false);render();
};
$('#clear').onclick=$('#restore').onclick=()=>tour.classList.toggle('clean');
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
camera.ondblclick=e=>{if(zoom>1.1)home();else magnify(1.8,e.clientX,e.clientY)};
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
window.onresize=()=>{clearTimeout(slideTimer);slideTimer=setTimeout(()=>{home();centerThumb(false)},60)};
document.onvisibilitychange=()=>{if(document.hidden)stop()};
visit(0);
