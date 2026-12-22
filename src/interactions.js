export function setupInteractions({lang,path,alternate,slides}){
  const fr=lang==='fr';
  const header=document.querySelector('header');
  const nav=header.querySelector('nav');
  const links=[...nav.querySelectorAll('a')];
  const product=links.find(a=>a.getAttribute('href')===(fr?'/produits/':'/en/products/'));
  const footerProducts=[...document.querySelectorAll('footer a')].filter(a=>/^\/(en\/products|produits)\/[^/]+\/$/.test(a.getAttribute('href')||''));
  const makeLink=(a)=>{const link=document.createElement('a');link.href=a.getAttribute('href');link.textContent=a.textContent.trim();return link};
  const menu=(className)=>{const div=document.createElement('div');div.className=className;div.hidden=true;return div};
  const languageButton=header.querySelector('button[aria-expanded]');
  const langMenu=menu('site-popover site-lang-menu');
  [['Français',fr?path:alternate],['English',fr?alternate:path]].forEach(([name,url])=>{const a=document.createElement('a');a.textContent=name;a.href=url;langMenu.append(a)});
  languageButton.parentElement.append(langMenu);
  languageButton.addEventListener('click',e=>{e.stopPropagation();langMenu.hidden=!langMenu.hidden;languageButton.setAttribute('aria-expanded',String(!langMenu.hidden))});
  const mobileButton=header.querySelector('button[aria-label]');
  const mobileMenu=menu('site-mobile-menu');
  const productsMenu=menu('site-popover');
  for(const a of links){
    mobileMenu.append(makeLink(a));
    if(a===product){
      for(const cat of footerProducts){const b=makeLink(cat);b.className='site-nested';mobileMenu.append(b);productsMenu.append(makeLink(cat))}
    }
  }
  for(const a of langMenu.querySelectorAll('a'))mobileMenu.append(makeLink(a));
  header.append(mobileMenu);
  mobileButton.setAttribute('aria-expanded','false');
  mobileButton.addEventListener('click',()=>{mobileMenu.hidden=!mobileMenu.hidden;mobileButton.setAttribute('aria-expanded',String(!mobileMenu.hidden))});
  if(product){
    product.parentElement.append(productsMenu);
    const parent=product.parentElement;
    parent.addEventListener('mouseenter',()=>productsMenu.hidden=false);
    parent.addEventListener('mouseleave',()=>productsMenu.hidden=true);
    parent.addEventListener('focusin',()=>productsMenu.hidden=false);
    parent.addEventListener('focusout',e=>{if(!parent.contains(e.relatedTarget))productsMenu.hidden=true});
  }
  for(const a of links){
    a.querySelector('span')?.remove();
    const href=a.getAttribute('href');
    const active=href===path || (href===product?.getAttribute('href') && path.startsWith(href));
    a.classList.toggle('text-steel',active);a.classList.toggle('text-navy',!active);
    a.classList.toggle('hover:text-steel',!active);
    if(active){const mark=document.createElement('span');mark.className='absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-spark';a.append(mark)}
  }
  const close=()=>{langMenu.hidden=true;productsMenu.hidden=true;languageButton.setAttribute('aria-expanded','false')};
  const esc=e=>{if(e.key==='Escape'){close();mobileMenu.hidden=true;mobileButton.setAttribute('aria-expanded','false')}};
  document.addEventListener('click',close);document.addEventListener('keydown',esc);
  const progress=document.getElementById('read-progress');
  function scroll(){progress.style.transform='scaleX('+ Math.min(1, window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'}
  addEventListener('scroll',scroll,{passive:true});scroll();
  const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('reveal-now');observer.unobserve(entry.target)}}},{threshold:.08}):null;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) for(const item of document.querySelectorAll('[data-reveal]')) observer?.observe(item);
  let timer;
  if(path==='/'||path==='/en/'){
    const hero=document.querySelector('main > section');const buttons=[...hero.querySelectorAll('button[aria-current]')];const image=hero.querySelector('img');let current=0;
    function select(i){current=(i+slides.length)%slides.length;image.src=slides[current].src;buttons.forEach((b,n)=>{b.setAttribute('aria-current',String(n===current));b.className='h-1 rounded-full transition-all duration-500 '+(n===current?'w-12 bg-spark':'w-6 bg-white/40 hover:bg-white/70')})}
    buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
    hero.querySelector('button[aria-label="'+(fr?'Précédent':'Previous')+'"]')?.addEventListener('click',()=>select(current-1));
    hero.querySelector('button[aria-label="'+(fr?'Suivant':'Next')+'"]')?.addEventListener('click',()=>select(current+1));
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>{if(!document.hidden&&!hero.matches(':hover')&&!hero.contains(document.activeElement))select(current+1)},6500);
  }
  const form=document.querySelector('main form');
  if(form){
    const feedback=document.createElement('p');feedback.className='sm:col-span-2 text-sm';feedback.setAttribute('role','status');form.append(feedback);
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      const btn=form.querySelector('[type=submit]');btn.disabled=true;feedback.textContent=fr?'Envoi en cours…':'Sending…';
      try {
        const payload=new FormData(form);payload.set('lang',lang);
        const response=await fetch('/contact.php',{method:'POST',body:payload});
        const data=await response.json();
        if(!response.ok||!data.ok)throw new Error(data.error||'Transmission failed');
        feedback.textContent=fr?'Message envoyé.':'Message sent.';form.reset();
      } catch {feedback.textContent=fr?'Envoi indisponible. Le formulaire nécessite un serveur PHP et une configuration SMTP valides.':'Sending unavailable. A PHP server and valid SMTP configuration are required.'}
      finally{btn.disabled=false}
    });
  }
  return ()=>{clearInterval(timer);observer?.disconnect();removeEventListener('scroll',scroll);document.removeEventListener('click',close);document.removeEventListener('keydown',esc)};
}
