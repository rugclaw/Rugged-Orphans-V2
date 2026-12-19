const $=s=>document.querySelector(s);
function skyline(){
 const el=$('#city'),ctx=el.getContext('2d'),w=el.width=Math.round(el.clientWidth/3),h=el.height=Math.round(el.clientHeight/3);
 let seed=444;
 function rand(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
 function box(x,y,a,b,c){ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),a,b)}
 for(let i=0;i<w*.55;i++){
  let x=rand(w),y=rand(h*.7);
  box(x,y,1,1,'#ffecffad');
  if(i%11===0){box(x-1,y,3,1,'#fff');box(x,y-1,1,3,'#fff')}
 }
 const mobile=el.clientWidth<=740,r=Math.floor(mobile?Math.min(w*.49,73):Math.min(w*.2,96)),cx=mobile?w/2:w/2+Math.min(w*.24,104),cy=mobile?h-38:h*.62;
 const g=ctx.createLinearGradient(0,cy-r,0,cy+r);
 g.addColorStop(0,'#ffef78');g.addColorStop(.46,'#ff8b61');g.addColorStop(.78,'#ff369c');
 for(let i=-r;i<r;i++){let d=Math.round(Math.sqrt(r*r-i*i));if(i<-r*.55||(i+r)%9>Math.floor((i+r)/r*4))box(cx-d,cy+i,d*2,1,g)}
 for(let i=0;i<w/11;i++)box(rand(w)-15,h*.48+rand(h*.33),rand(45)+4,rand(3)+1,'#ff92e459');
 for(let j=0;j<3;j++){
  const color=['#703385','#392169','#190f3e'][j];
  for(let x=-3;x<w;){
   const b=rand(16)+7,y=h-rand(h*.22)-h*(.27-.10*j);
   box(x,y,b,h,color);box(x+2,y-3,Math.floor(b/2),4,color);
   if(rand(3)==1){box(x+4,y-12,1,12,color);box(x+4,y-12,1,1,'#ff86c8')}
   for(let a=x+2;a<x+b-2;a+=4)for(let k=y+3;k<h;k+=5)if(rand(4)==1)box(a,k,2,2,['#ff8dc0','#9c71ff','#6be5fa'][rand(3)]);
   x+=b+rand(4);
  }
 }
}
new ResizeObserver(skyline).observe($('#city'));
const games=[
 ['Rugged Invaders','1','#68ffdf','#116c78','.....a...../....aaa..../....aba..../...aabaa.../...abbba.../.a.abbba.a./.aaabbbaaa./aaabababaaa/aa.a...a.aa/...c...c.../...c...c...'],
 ['Don’t Fumble the Bag','2','#ffde57','#aa552b','..aa...aa../..aaaaaaa../...ccccc.../..aaaaaaa../.aaaabbba../.aaabaaaba./aaaabbbbaa./aaaabaaabaa/aaaabbbbaaa/.aaaaaaaaa./..ccccccc..'],
 ['Rug Pinball','-3','#ff87db','#a51a71','......aaaa./.....abbaaa/.....abaaaa/......aaaa./...b......./..b....a.../.b....aa.../b....aaa.../....aaa..../...aaa...../..aaa......'],
 ['Rugged World','5','#b5a2ff','#5939bc','.....b...../....bbb..../...bbbbb.../..bbbbbbb../.bbbababb b./....aaa..../...aa.aa.../.........../aaaaaaaaaaa/caccacccaca/ccccccccccc'.replace(' ','')]
];
games.forEach(([name,id,color,bg,sprite],i)=>{
 const link=document.createElement('a');
 link.className='card';link.href='arcade'+id+'.html';link.style.cssText='--c:'+color+';--bg:'+bg;
 let pixels='';
 sprite.split('/').forEach((row,y)=>[...row].forEach((ch,x)=>{
 if(ch!=='.')pixels+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+({a:color,b:'#fffde6',c:'#ff796a'})[ch]+'"/>';
 }));
 link.innerHTML='<div class="art"><span class="tag">0'+(i+1)+'</span><svg aria-hidden="true" viewBox="0 0 11 11" shape-rendering="crispEdges">'+pixels+'</svg></div><div class="info"><h3>'+name+'</h3><span class="play">▶ PLAY</span></div>';
 $('.grid').append(link);
});
$('#road').onclick=()=>$('dialog').showModal();
let count=0,timer;
$('#kid').onclick=()=>{
 const q=$('#quote');q.hidden=false;
 q.textContent=['This time next year, we’ll be millionaires.','No income tax, no VAT, just 41 cent in cryptocurrency.','Wen mint? I’ll check with the dev.','Still looking for the dev.'][count++%4];
 clearTimeout(timer);timer=setTimeout(()=>q.hidden=true,4500);
};
let audio,beat,n=0;
$('#music').onclick=async()=>{
 if(!audio)audio=new AudioContext();
 if(beat){clearInterval(beat);beat=null;await audio.suspend()}
 else{
 await audio.resume();
 const tick=()=>{
 let osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
 osc.type='triangle';osc.frequency.value=220*2**([0,7,12,15,7,10,12,7,-5,2,7,10,14,10,7,2][n++%16]/12);
 gain.gain.setValueAtTime(.055,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.22);
 osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(t+.23);
 };tick();beat=setInterval(tick,200);
 }
 $('#music').textContent=beat?'♫ SOUND ON':'♫ SOUND OFF';$('#music').setAttribute('aria-pressed',String(!!beat));
};
