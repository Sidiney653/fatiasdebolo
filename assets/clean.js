(() => {
  function apply() {
    const root = document.getElementById('root');
    if (!root?.querySelector('h1')) return;
    const gallery = [...root.querySelectorAll('section')].find(sec=>sec.querySelector('img[src*="proof-"]'));
    if(gallery && !gallery.querySelector('.proof-offer')){
      const links=document.createElement('div');links.className='proof-offer';
      const a=document.createElement('a');a.href='#oferta';a.className='btn-cta';a.textContent='Quiero ver la oferta';
      links.append(a);gallery.append(links);
    }
    root.querySelectorAll('a,button').forEach(el => {
      if (el.closest('[data-offer-card], [data-faq-root],footer')) return;
      const text = el.textContent.trim();
      if (!/^Quiero (ver las ofertas disponibles|ver la oferta|elegir mi programa ahora)/i.test(text)) return;
      if (el.tagName==='A') {
        if (el.getAttribute('href') !== '#oferta') el.setAttribute('href','#oferta');
        el.removeAttribute('target');
        if (text === 'Quiero ver las ofertas disponibles' || text === 'Quiero elegir mi programa ahora') el.textContent = 'Quiero ver la oferta';
      } else el.dataset.cleanOffer = '1';
    });
    root.querySelectorAll('section.section-caramel-bg span').forEach(el=>{
      if (el.textContent.trim() === 'Consulta los planes disponibles') el.parentElement.hidden = true;
    });
    const params=new URLSearchParams(location.search);
    const allow=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
    document.querySelectorAll('a[href^="https://pay.hotmart.com/"]').forEach(a=>{
      const url=new URL(a.href);
      for (const key of allow) if (params.has(key)) url.searchParams.set(key,params.get(key));
      if(a.href!==url.href) a.href=url.href;
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    apply();
    const mo=new MutationObserver(apply);
    mo.observe(document.body,{childList:true,subtree:true});
    setTimeout(()=>mo.disconnect(),8000);
  });
  document.addEventListener('click',e=>{
    const el=e.target.closest('a[data-clean-offer],button[data-clean-offer],a.btn-cta[href="#oferta"]');
    if(el){e.preventDefault();e.stopPropagation();history.replaceState(null,'','#oferta');document.querySelector('#oferta')?.scrollIntoView({block:'start'});return;}
    if(e.target.closest('footer a[href="#"]')) e.preventDefault();
  },true);
})();
