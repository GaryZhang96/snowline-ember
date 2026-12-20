const $=s=>document.querySelector(s),frame=$('iframe'),launch=$('#launch'),levels=$('#levels');
const args=new URLSearchParams(location.search);
args.set('frame','1');
let state='',timer;
const screenBox=frame.parentElement;
// Keep one real phone viewport on shorter laptop screens. CSS transforms
// preserve native pointer coordinates, even when the handset is scaled down.
new ResizeObserver(([entry])=>{
  const {width,height}=entry.contentRect;
  if(!width||!height)return;
  const zoom=Math.min(1,width/334);
  frame.style.width=width/zoom+'px';frame.style.height=height/zoom+'px';
  frame.style.transformOrigin='0 0';frame.style.transform='scale('+zoom+')';
}).observe(screenBox);
const command=action=>{
  frame.contentWindow.focus();
  frame.contentWindow.postMessage({action},location.origin);
};
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==frame.contentWindow||!event.data?.snowline)return;
  state=event.data.snowline;
  const active=['intro','run','finish','arm'].includes(state);
  $('#launch span').textContent=active?'暂停游戏':state==='paused'?'继续游戏':state==='result'?'再玩一局':'开始试玩';
  $('#launch use').setAttribute('href',active?'#pause-icon':'#play-icon');
  launch.disabled=levels.disabled=false;
});
frame.src='./game/?'+args;
// Do not let the simulator controls take focus and cause a second pause.
for(const btn of [launch,levels])btn.addEventListener('pointerdown',e=>e.preventDefault());
launch.onclick=()=>command(['intro','run','finish','arm'].includes(state)?'pause':'play');
levels.onclick=()=>command('map');
window.addEventListener('keydown',e=>{
  if(e.code==='Escape'&&state)command('back');
});
const url=$('#link');
$('#copy').onclick=async()=>{
  let copied=false;
  try{await navigator.clipboard.writeText(url.value);copied=true}catch{
    url.hidden=false;url.focus();url.select();
    try{copied=document.execCommand('copy')}catch{}
    url.hidden=copied;
  }
  $('#copy span').textContent=copied?'已复制链接':'选中链接复制';
  $('.feedback').textContent=copied?'试玩链接已复制':'';
  clearTimeout(timer);timer=setTimeout(()=>{$('#copy span').textContent='复制试玩链接';$('.feedback').textContent=''},2200);
};
