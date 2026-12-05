export function mountHeroDust(hero, signal, reducedMotion) {
  const canvas=hero.querySelector('.hero-dust');
  const ctx=canvas?.getContext('2d');
  if(!ctx || !('IntersectionObserver' in window) || !('ResizeObserver' in window))return;
  const grains=Array.from({length:48},(_,i)=>({
    x:Math.random(),y:Math.random(),radius:.5+Math.random()*1.3,
    speed:.004+Math.random()*.012,phase:Math.random()*6.28,red:i%11===0,
  }));
  let width=0,height=0,visible=false,frame=0;
  function draw(time) {
    ctx.clearRect(0,0,width,height);
    const seconds=time/1000;
    for(let i=0;i<(width<600?18:48);i++){
      const grain=grains[i];
      ctx.globalAlpha=.13+.12*(1+Math.sin(seconds*.7+grain.phase));
      ctx.fillStyle=grain.red?'#b91c24':'#e5e1d9';
      ctx.beginPath();
      ctx.arc(((grain.x+seconds*grain.speed*.18)%1)*width,((grain.y+seconds*grain.speed)%1)*height,grain.radius,0,Math.PI*2);
      ctx.fill();
    }
    frame=requestAnimationFrame(draw);
  }
  function sync(){
    if(visible && !document.hidden && !reducedMotion.matches && width && height){
      if(!frame)frame=requestAnimationFrame(draw);
    }else{
      cancelAnimationFrame(frame);frame=0;
      ctx.clearRect(0,0,width,height);
    }
  }
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
  const resize=new ResizeObserver(([entry])=>{
    ({width,height}=entry.contentRect);
    const ratio=Math.min(devicePixelRatio,1.5);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    sync();
  });
  intersection.observe(hero);resize.observe(canvas);
  document.addEventListener('visibilitychange',sync,{signal});
  reducedMotion.addEventListener('change',sync,{signal});
  signal.addEventListener('abort',()=>{intersection.disconnect();resize.disconnect();cancelAnimationFrame(frame);},{once:true});
}
