(function(){
  document.documentElement.classList.add('js');
  function initCarousel(el){
    const track=el.querySelector('.carousel-track');
    const slides=track.children;
    const dots=el.querySelectorAll('.c-dot');
    const prev=el.querySelector('.c-prev');
    const next=el.querySelector('.c-next');
    let idx=0,timer;
    function go(n){idx=(n+slides.length)%slides.length;track.style.transform=`translateX(-${idx*100}%)`;dots.forEach((d,i)=>d.classList.toggle('active',i===idx));}
    prev&&prev.addEventListener('click',()=>{go(idx-1);reset();});
    next&&next.addEventListener('click',()=>{go(idx+1);reset();});
    dots.forEach((d,i)=>d.addEventListener('click',()=>{go(i);reset();}));
    function reset(){clearInterval(timer);timer=setInterval(()=>go(idx+1),5000);}
    let sx=0;
    track.addEventListener('touchstart',e=>sx=e.touches[0].clientX);
    track.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){go(dx<0?idx+1:idx-1);reset();}});
    go(0);reset();
  }
  document.querySelectorAll('.carousel').forEach(initCarousel);
  // Parallax del hero
  const heroPhoto=document.querySelector('.hero-photo');
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(heroPhoto&&!reduce){
    let ticking=false;
    const upd=()=>{const y=window.scrollY;if(y<window.innerHeight*1.15){heroPhoto.style.transform='translateY('+(y*0.4)+'px)';}ticking=false;};
    window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(upd);ticking=true;}},{passive:true});
    upd();
  }
  const toggle=document.getElementById('navToggle');
  const nav=document.getElementById('mainNav');
  toggle&&toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.classList.toggle('open');});
  nav&&nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle&&toggle.classList.remove('open');}));
  const bt=document.querySelector('.back-top');
  window.addEventListener('scroll',()=>{bt&&bt.classList.toggle('visible',window.scrollY>400);});
  const obs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:0.1});
  document.querySelectorAll('.muni-card,.quick-card,.cultura-card,.turismo-card').forEach(el=>obs.observe(el));
document.querySelectorAll('.muni-card').forEach(card => {
    card.addEventListener('click', function(e){
        e.preventDefault();

        document.querySelectorAll('.muni-card')
            .forEach(c => c.classList.remove('active'));

        this.classList.add('active');
    });
});


})();