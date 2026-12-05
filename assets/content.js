
(function(){
  var faces = {
    "Ana L.": "./assets/testimonial-ana.webp",
    "Paola V.": "./assets/testimonial-paola.webp",
    "Jimena C.": "./assets/testimonial-jimena.webp",
    "Valeria M.": "./assets/testimonial-valeria.webp",
    "Daniela R.": "./assets/testimonial-daniela.webp",
    "Camila F.": "./assets/testimonial-camila.webp"
  };
  function apply(){
    document.querySelectorAll('p.font-bold.text-foreground.text-sm').forEach(function(p){
      var name = (p.textContent || '').trim();
      var url = faces[name];
      if (!url) return;
      var wrap = p.parentElement && p.parentElement.parentElement;
      if (!wrap) return;
      var avatar = wrap.querySelector('div.rounded-full');
      if (!avatar || avatar.dataset.faceApplied) return;
      avatar.dataset.faceApplied = '1';
      avatar.style.backgroundImage = 'url("' + url + '")';
      avatar.style.backgroundSize = '175%';
      avatar.style.backgroundPosition = 'center 22%';
      avatar.style.backgroundRepeat = 'no-repeat';
      avatar.style.color = 'transparent';
      avatar.textContent = '';
    });
  }
  var mo = new MutationObserver(apply);
  document.addEventListener('DOMContentLoaded', function(){
    apply();
    mo.observe(document.body, { childList: true, subtree: true });
  });
})();


(function(){
  var URL_7  = 'https://pay.hotmart.com/J106838206O?checkoutMode=10';
  var URL_17 = 'https://pay.hotmart.com/H106852536R?checkoutMode=10';

  var CARDS_STYLE = ''
    + '<style>'
    + '#oferta{padding:56px 0 !important;}'
    + '#oferta .rp-cards{display:grid;grid-template-columns:1fr;gap:22px;max-width:1080px;margin:0 auto;padding:0 16px;}'
    + '@media(min-width:768px){#oferta .rp-cards{grid-template-columns:1fr 1fr;gap:30px;padding:0 24px;align-items:start;}}'
    + '#oferta .rp-card{position:relative;background:#FFFDF9;color:#2E2E2E;border-radius:26px;padding:30px 22px 26px;box-shadow:0 14px 44px -14px rgba(46,20,10,.28),0 2px 6px rgba(46,20,10,.06);border:1px solid rgba(200,130,60,.15);display:flex;flex-direction:column;transition:transform .25s ease, box-shadow .25s ease;}'
    + '@media(min-width:768px){#oferta .rp-card{padding:40px 34px 34px;}}'
    + '#oferta .rp-card:hover{transform:translateY(-4px);box-shadow:0 22px 58px -18px rgba(46,20,10,.35),0 4px 10px rgba(46,20,10,.08);}'
    + '#oferta .rp-card.pro{border:2px solid #C8823C;box-shadow:0 22px 58px -14px rgba(200,130,60,.45),0 4px 10px rgba(46,20,10,.08);}'
    + '#oferta .rp-badge{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#C8823C,#E85A2A);color:#fff;font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:6px 14px;border-radius:999px;box-shadow:0 6px 16px rgba(200,130,60,.35);white-space:nowrap;}'
    + '#oferta .rp-tag{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#C8823C;background:rgba(200,130,60,.12);padding:5px 10px;border-radius:999px;margin-bottom:14px;align-self:flex-start;}'
    + '#oferta .rp-title{font-family:inherit;font-weight:800;font-size:22px;line-height:1.2;margin:0 0 8px;color:#2A1B10;}'
    + '@media(min-width:768px){#oferta .rp-title{font-size:26px;}}'
    + '#oferta .rp-sub{font-size:14px;line-height:1.55;color:#6b5a4d;margin:0 0 18px;}'
    + '#oferta .rp-price{display:flex;align-items:baseline;gap:8px;margin:6px 0 14px;}'
    + '#oferta .rp-price .curr{font-size:20px;font-weight:700;color:#C8823C;}'
    + '#oferta .rp-price .num{font-size:58px;font-weight:900;line-height:1;color:#E85A2A;letter-spacing:-.02em;}'
    + '@media(min-width:768px){#oferta .rp-price .num{font-size:68px;}}'
    + '#oferta .rp-price .per{font-size:12px;font-weight:600;color:#8a7566;text-transform:uppercase;letter-spacing:.08em;}'
    + '#oferta .rp-list{list-style:none;padding:0;margin:0 0 24px;display:flex;flex-direction:column;gap:10px;}'
    + '#oferta .rp-list li{display:flex;align-items:flex-start;gap:10px;font-size:14px;line-height:1.5;color:#3d2f26;}'
    + '#oferta .rp-list li::before{content:"";flex-shrink:0;width:20px;height:20px;border-radius:50%;background:#C8823C url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27 fill=%27white%27><path d=%27M8.3 13.5 4.7 9.9l1.4-1.4 2.2 2.2 5.5-5.5 1.4 1.4z%27/></svg>") center/14px no-repeat;margin-top:1px;}'
    + '#oferta .rp-cta{margin-top:auto;display:block;width:100%;text-align:center;font-weight:800;font-size:16px;letter-spacing:.01em;padding:18px 20px;border-radius:14px;border:none;cursor:pointer;text-decoration:none;background:linear-gradient(135deg,#E85A2A,#C8823C);color:#fff;box-shadow:0 12px 26px -8px rgba(232,90,42,.55);transition:transform .15s ease, box-shadow .2s ease, filter .2s ease;}'
    + '#oferta .rp-cta:hover{transform:translateY(-1px);filter:brightness(1.05);box-shadow:0 16px 32px -8px rgba(232,90,42,.6);}'
    + '#oferta .rp-cta.secondary{background:#2A1B10;box-shadow:0 12px 26px -8px rgba(42,27,16,.5);}'
    + '#oferta .rp-stack{background:#FBF5EC;border:1px dashed rgba(200,130,60,.35);border-radius:16px;padding:22px 20px 20px;margin:0 0 18px;}'
    + '#oferta .rp-stack ul{list-style:none;padding:0;margin:0 0 14px;display:flex;flex-direction:column;gap:14px;}'
    + '#oferta .rp-stack li{display:flex;align-items:flex-start;gap:10px;font-size:15px;line-height:1.5;color:#3d2f26;}'
    + '#oferta .rp-stack li .ck{flex-shrink:0;width:18px;height:18px;border-radius:50%;background:#C8823C url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27 fill=%27white%27><path d=%27M8.3 13.5 4.7 9.9l1.4-1.4 2.2 2.2 5.5-5.5 1.4 1.4z%27/></svg>") center/12px no-repeat;margin-top:2px;}'
    + '#oferta .rp-stack li .val{color:#8a7566;font-weight:600;white-space:nowrap;margin-left:auto;padding-left:8px;font-size:13.5px;}'
    + '#oferta .rp-stack li .val s{color:#a99584;}'
    + '#oferta .rp-stack .sub{margin:10px 0 4px 28px;display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:#6b5a4d;}'
    + '#oferta .rp-stack hr{border:none;border-top:1px dashed rgba(200,130,60,.4);margin:14px 0;}'
    + '#oferta .rp-stack .total{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;color:#8a7566;margin-bottom:10px;}'
    + '#oferta .rp-stack .total s{color:#a99584;font-weight:700;}'
    + '#oferta .rp-stack .final{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;background:#FFF6EA;border-radius:12px;padding:12px 14px;}'
    + '#oferta .rp-stack .final .lbl{font-size:15px;font-weight:800;color:#2A1B10;}'
    + '#oferta .rp-stack .final .price{font-size:40px;font-weight:900;color:#E85A2A;letter-spacing:-.02em;line-height:1;}'
    + '@media(min-width:768px){#oferta .rp-stack .final .price{font-size:46px;}}'
    + '#oferta .rp-stack .save{margin-top:8px;text-align:right;font-size:13px;font-weight:800;color:#C8823C;letter-spacing:.02em;}'
    + '#oferta .rp-stack .launch-note{margin-top:12px;padding:10px 12px;background:#FFF6EA;border:1px dashed rgba(200,130,60,.45);border-radius:10px;font-size:12.5px;line-height:1.45;color:#7a5a3a;text-align:center;font-weight:600;}'
    + '#oferta .rp-head{text-align:center;margin-bottom:32px;padding:0 16px;}'
    + '#oferta .rp-head .rp-eyebrow{display:inline-block;background:rgba(200,130,60,.18);color:#C8823C;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;padding:6px 14px;border-radius:999px;margin-bottom:12px;}'
    + '#oferta .rp-head h2{font-family:inherit;font-weight:800;font-size:30px;line-height:1.15;margin:0;color:#FFFDF9;}'
    + '@media(min-width:768px){#oferta .rp-head h2{font-size:44px;}}'
    + '#oferta .rp-head .rp-social{margin:18px auto 0;display:inline-flex;align-items:center;gap:10px;color:#FFE9C7;font-size:15px;font-weight:600;line-height:1.4;background:rgba(200,130,60,.18);padding:10px 20px;border-radius:999px;border:1px solid rgba(200,130,60,.42);max-width:92%;}'
    + '#oferta .rp-head .rp-social .ico{font-size:18px;}'
    + '@media(min-width:768px){#oferta .rp-head .rp-social{font-size:16.5px;padding:11px 22px;}}'
    + '@media(max-width:767px){'
    +   '#oferta .rp-card{padding:22px 16px 20px;border-radius:20px;}'
    +   '#oferta .rp-badge{font-size:10px;padding:5px 11px;top:-12px;}'
    +   '#oferta .rp-tag{margin-bottom:8px;font-size:10px;padding:4px 9px;}'
    +   '#oferta .rp-title{font-size:18px;line-height:1.2;margin:0 0 4px;}'
    +   '#oferta .rp-sub{font-size:12.5px;line-height:1.45;margin:0 0 10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}'
    +   '#oferta .rp-price{margin:2px 0 10px;gap:6px;}'
    +   '#oferta .rp-price .num{font-size:44px;}'
    +   '#oferta .rp-price .curr{font-size:17px;}'
    +   '#oferta .rp-price .per{font-size:11px;}'
    +   '#oferta .rp-stack{padding:14px 13px 12px;margin:0 0 12px;border-radius:14px;}'
    +   '#oferta .rp-stack ul{gap:8px;margin:0 0 8px;}'
    +   '#oferta .rp-stack li{font-size:13px;line-height:1.4;gap:8px;}'
    +   '#oferta .rp-stack li .ck{width:16px;height:16px;background-size:11px;}'
    +   '#oferta .rp-stack li .val{font-size:12px;padding-left:6px;}'
    +   '#oferta .rp-stack .sub{margin:6px 0 2px 24px;gap:5px;font-size:12px;}'
    +   '#oferta .rp-stack hr{margin:9px 0;}'
    +   '#oferta .rp-stack .total{font-size:12.5px;margin-bottom:6px;}'
    +   '#oferta .rp-stack .final{padding:9px 11px;border-radius:10px;gap:8px;}'
    +   '#oferta .rp-stack .final .lbl{font-size:13px;}'
    +   '#oferta .rp-stack .final .price{font-size:32px;}'
    +   '#oferta .rp-stack .save{margin-top:5px;font-size:12px;}'
    +   '#oferta .rp-cta{padding:14px 16px;font-size:15px;border-radius:12px;}'
    + '}'
    + '</style>';

  var CARDS_HTML = CARDS_STYLE
    + '<div class="rp-head">'
    +   '<span class="rp-eyebrow">Compara los planes</span>'
    +   '<h2>Elige tu plan</h2>'
    +   '<div class="rp-social"><span class="ico">👩‍🍳</span><span>Únete a las +2.000 mujeres que ya están generando ingresos con este método</span></div>'
    + '</div>'
    + '<div class="rp-cards">'
    +   '<div data-offer-card class="rp-card"><div class="rp-cover rp-cover-basic rp-generated"><img src="./assets/mockup-plan-inicial.webp" width="1080" height="720" loading="lazy" decoding="async" alt="Bases de Pastelería Profesional: material digital"></div>'
    +     '<div class="rp-kicker"><span class="rp-tag">PLAN INICIAL</span></div>'
    +     '<h3 class="rp-title">Bases de Pastelería Profesional</h3>'
    +     '<p class="rp-sub">Aprende a preparar masas y cremas y a montar pasteles paso a paso.</p>'
    +     '<div class="rp-stack"><p class="rp-receive">Qué recibes</p>'
    +       '<ul>'
    +         '<li><span class="ck"></span><span class="rp-item-text"><strong>Bases de Pastelería Profesional</strong><small>Masas, cremas y técnicas de montaje y acabado, explicadas paso a paso.</small></span><span class="val">valor <s>US$47</s></span></li>'
    +       '</ul>'
    +       '<hr/>'
    +       '<div class="total"><span>Valor total del contenido</span><s>US$47</s></div>'
    +       '<div class="final"><span class="lbl">Precio de hoy</span><span class="price">US$7</span></div>'
    +       '<div class="save">Ahorras US$40 · Pago único</div>'
    +     '</div>'
    +     '<a href="' + URL_7 + '" target="_blank" rel="noopener" data-offer-btn="7" class="rp-cta secondary">Quiero empezar ahora</a>'
    +   '</div>'
    +   '<div data-offer-card class="rp-card pro"><div class="rp-cover rp-cover-pro rp-generated"><img src="./assets/mockup-plan-pro.webp" width="1080" height="720" loading="lazy" decoding="async" alt="Rebanadas de Pastel PRO, Bases de Pastelería Profesional y Método Repostería Rentable"></div>'
    +     '<div class="rp-kicker"><span class="rp-tag">PLAN PRO</span><span class="rp-badge">⭐ MÁS COMPLETO</span></div>'
    +     '<h3 class="rp-title">Rebanadas de Pastel PRO</h3>'
    +     '<p class="rp-sub">Prepara rebanadas para vender desde casa con recetas y guías de precios, producción y marca.</p>'
    +     '<div class="rp-stack"><p class="rp-receive">Qué recibes</p>'
    +       '<ul>'
    +         '<li><span class="ck"></span><span class="rp-item-text"><strong>Bases de Pastelería Profesional <em class="rp-item-bonus">BONO</em></strong><small>Prepara masas y cremas y aprende a montar y terminar tus pasteles.</small></span><span class="val">valor <s>US$47</s></span></li>'
    +         '<li><span class="ck"></span><span class="rp-item-text"><strong>Método Repostería Rentable</strong><small>Tres guías para empezar tu negocio.</small></span><span class="val">valor <s>US$97</s></span></li>'
    +       '</ul>'
    +       '<div class="sub">'
    +         '<span>Cómo Abrir tu Pastelería en Casa</span>'
    +         '<span>Guía Completa de Fijación de Precios</span>'
    +         '<span>Cómo Construir una Marca Millonaria</span>'
    +       '</div>'
    +       '<ul>'
    +         '<li><span class="ck"></span><span class="rp-item-text"><strong>Rebanadas de Pastel PRO</strong><small>Recetas, organización de la producción y estrategias de venta.</small></span><span class="val">valor <s>US$67</s></span></li>'
    +       '</ul>'
    +       '<hr/>'
    +       '<div class="total"><span>Valor total del contenido</span><s>US$211</s></div>'
    +       '<div class="final"><span class="lbl">Precio de hoy</span><span class="price">US$17</span></div>'
    +       '<div class="save">Ahorras US$194 · Pago único</div>'
    +     '</div>'
    +     '<a href="' + URL_17 + '" target="_blank" rel="noopener" data-offer-btn="17" class="rp-cta">Quiero la versión PRO</a>'
    +   '</div>'
    + '</div>';

  function replaceOffer(){
    var sec = document.getElementById('oferta');
    if(!sec || sec.dataset.offerReplaced) return;
    sec.dataset.offerReplaced = '1';
    sec.innerHTML = CARDS_HTML;
  }

  // ========= FAQ =========
  var FAQ_ITEMS = [
    ['¿Necesito experiencia previa en repostería?', 'No, el método está diseñado para principiantes. Aprenderás paso a paso, desde las bases hasta las técnicas profesionales, sin necesidad de conocimiento previo.'],
    ['¿Cuánto tiempo necesito dedicar al día?', 'Con solo 1 hora libre al día es suficiente para avanzar en el método y empezar a preparar tus primeras rebanadas.'],
    ['¿Necesito comprar equipos o ingredientes caros?', 'No. Todas las recetas están pensadas para prepararse con utensilios básicos de cocina e ingredientes accesibles, sin inversión inicial.'],
    ['¿Cómo recibo el curso después de comprar?', 'Recibes acceso inmediato a tu Guía Completa Bases de Pastelería Profesional, con diseño profesional, recetas ilustradas paso a paso y técnicas explicadas con claridad. Todo directo a tu correo electrónico, listo para descargar y consultar cuando quieras — incluso sin conexión a internet.'],
    ['¿Cómo consigo mis primeras clientas si no conozco a nadie?', 'Es más simple de lo que parece. El método te enseña a empezar por tu círculo más cercano — vecinas, familiares, grupos de WhatsApp y redes sociales — usando mensajes simples que generan curiosidad sin sonar a venta forzada. La mayoría de nuestras alumnas consiguió sus primeras clientas mostrando fotos de sus primeras rebanadas en su propio estado de WhatsApp o Instagram, sin gastar en publicidad.'],
    ['¿Funciona en mi país?', 'Sí. Al ser un material digital descargable, puedes acceder desde cualquier país de Latinoamérica y aplicar el método sin importar dónde vivas.'],
    ['¿Cómo puedo pagar?', 'Puedes pagar al contado o con tarjeta de crédito, de forma 100% segura. Tu acceso se libera de inmediato después de confirmado el pago.'],
    ['¿Y si no me gusta? ¿Puedo pedir reembolso?', 'Sí. Cuentas con 7 días de garantía total. Si sientes que el método no es para ti, te devolvemos el 100% de tu dinero, sin preguntas ni complicaciones.']
  ];
  function buildFaqHTML(){
    var css = '<style>'
      + '[data-faq-root]{max-width:760px;margin:0 auto;padding:0 16px;display:flex;flex-direction:column;gap:12px;}'
      + '[data-faq-item]{background:#FFFDF9;border:1px solid rgba(200,130,60,.2);border-radius:14px;overflow:hidden;box-shadow:0 4px 14px -8px rgba(46,20,10,.15);}'
      + '[data-faq-q]{width:100%;text-align:left;background:none;border:none;cursor:pointer;padding:18px 20px;font-size:15px;font-weight:700;color:#2A1B10;display:flex;justify-content:space-between;align-items:center;gap:12px;font-family:inherit;}'
      + '[data-faq-q] .rp-chev{flex-shrink:0;width:26px;height:26px;border-radius:50%;background:rgba(200,130,60,.15);color:#C8823C;display:inline-flex;align-items:center;justify-content:center;font-size:14px;transition:transform .25s ease;}'
      + '[data-faq-item][data-open="true"] [data-faq-q] .rp-chev{transform:rotate(180deg);}'
      + '[data-faq-a]{max-height:0;overflow:hidden;transition:max-height .3s ease;padding:0 20px;font-size:14px;line-height:1.55;color:#4a3a2f;}'
      + '[data-faq-item][data-open="true"] [data-faq-a]{padding:0 20px 18px;max-height:900px;}'
      + '</style>';
    var items = FAQ_ITEMS.map(function(pair, i){
      return '<div data-faq-item data-open="false">'
        + '<button type="button" data-faq-q aria-expanded="false" aria-controls="faq-a-' + i + '">'
        +   '<span>' + pair[0] + '</span>'
        +   '<span class="rp-chev" aria-hidden="true">▾</span>'
        + '</button>'
        + '<div id="faq-a-' + i + '" data-faq-a>' + pair[1] + '</div>'
      + '</div>';
    }).join('');
    return css + '<div data-faq-root>' + items + '</div>';
  }
  function replaceFaq(){
    var hs = document.querySelectorAll('h1,h2,h3');
    for(var i=0;i<hs.length;i++){
      var h = hs[i];
      var t = (h.textContent||'').trim().toLowerCase();
      if(t.indexOf('preguntas frecuentes') === 0){
        var sec = h.closest('section') || h.parentElement;
        if(!sec || sec.dataset.faqReplaced) return;
        sec.dataset.faqReplaced = '1';
        sec.innerHTML = '<div style="text-align:center;margin-bottom:26px;padding:0 16px;"><h2 style="font-family:inherit;font-weight:800;font-size:30px;line-height:1.15;margin:0;">Preguntas frecuentes</h2></div>' + buildFaqHTML();
        return;
      }
    }
  }
  document.addEventListener('click', function(e){
    var q = e.target && e.target.closest && e.target.closest('[data-faq-q]');
    if(!q) return;
    e.preventDefault(); e.stopPropagation();
    var item = q.closest('[data-faq-item]');
    if(!item) return;
    var open = item.getAttribute('data-open') === 'true';
    item.setAttribute('data-open', open ? 'false' : 'true');
    q.setAttribute('aria-expanded', open ? 'false' : 'true');
  }, true);

  // ========= Remove floating bottom CTA =========
  function removeFloating(){
    var candidates = document.querySelectorAll('div,section,aside');
    candidates.forEach(function(el){
      if(el.id === 'lovable-badge' || el.closest('#lovable-badge')) return;
      if(el.closest('#upgrade-popup')) return;
      var cs = getComputedStyle(el);
      if(cs.position !== 'fixed') return;
      var bottom = parseFloat(cs.bottom);
      if(isNaN(bottom) || bottom > 40) return;
      // Must have a clickable descendant, and not be a toast container
      if(el.getAttribute('role') === 'region' && (el.getAttribute('aria-label')||'').toLowerCase().indexOf('notification')!==-1) return;
      if(!el.querySelector('a,button')) return;
      // Skip the badge and popup
      el.style.setProperty('display','none','important');
    });
  }

  // ========= Strip prices / "Solo $9 USD" from generic buttons =========
  function stripPricesText(str){
    var out = str;
    out = out.replace(/\s*[—\-–·|]?\s*Solo\s*\$?\s*9\s*USD[^A-Za-z0-9]*Acceso\s*inmediato\s*/gi, ' ');
    out = out.replace(/\s*[—\-–·|]?\s*Acceso\s*inmediato\s*/gi, ' ');
    out = out.replace(/\s*[—\-–·|]\s*US\$?\s*\d+\s*/g, ' ');
    out = out.replace(/\s*[—\-–·|]\s*\$?\s*\d+\s*USD?\s*/gi, ' ');
    return out.replace(/\s{2,}/g,' ').trim();
  }
  function walkStrip(){
    document.querySelectorAll('a, button, [role="button"]').forEach(function(el){
      if(el.closest('[data-offer-card]')) return;
      if(el.closest('#upgrade-popup')) return;
      if(el.closest('#lovable-badge')) return;
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var n;
      while((n = w.nextNode())){
        var t = n.nodeValue;
        if(!t) continue;
        var nt = stripPricesText(t);
        if(nt !== t) n.nodeValue = nt;
      }
    });
    var w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while((node = w2.nextNode())){
      var p = node.parentElement;
      if(!p) continue;
      if(p.closest('[data-offer-card]') || p.closest('#upgrade-popup') || p.closest('#lovable-badge')) continue;
      if(/Solo\s*\$?\s*9\s*USD/i.test(node.nodeValue)){
        node.nodeValue = node.nodeValue
          .replace(/\s*[—\-–·|]?\s*Solo\s*\$?\s*9\s*USD[^A-Za-z0-9]*Acceso\s*inmediato\s*/gi, ' ')
          .replace(/\s{2,}/g,' ').trim();
      }
    }
  }

  function runAll(){
    replaceOffer();
    replaceFaq();
    removeFloating();
    walkStrip();
  }
  var mo = new MutationObserver(function(){ runAll(); if(document.querySelector('[data-faq-root]') && document.querySelector('.rp-cards')) mo.disconnect(); });
  document.addEventListener('DOMContentLoaded', function(){
    runAll();
    mo.observe(document.body, { childList: true, subtree: true });
  });
})();


(function(){
  var HTML = ''
    + '<section id="quien-ensina-section">'
    + '  <div class="qe-wrap">'
    + '    <div class="qe-photo"><img src="./assets/leticia.webp" alt="Letícia Martinez" loading="lazy" width="768" height="960"></div>'
    + '    <div class="qe-text">'
    + '      <p>Soy Letícia Martinez, y hace 3 años yo también buscaba una forma de generar ingresos extra desde casa.</p>'
    + '      <p>Empecé vendiendo rebanadas de pastel a mis vecinas, sin experiencia, sin equipo profesional y sin dinero para invertir. Hoy ya enseñé a más de 2.000 mujeres a hacer lo mismo — muchas de ellas vendiendo su primer pastel en la primera semana.</p>'
    + '      <p>No soy chef de escuela. Soy alguien que encontró un método simple que funciona, y quiero enseñártelo a ti también.</p>'
    + '    </div>'
    + '  </div>'
    + '</section>';

  function findAnchor(){
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while((node = walker.nextNode())){
      if(/suena familiar alguna de estas situaciones/i.test(node.nodeValue||'')){
        var el = node.parentElement;
        while(el && el.parentElement && el.tagName !== 'SECTION'){
          if(el.parentElement === document.body) break;
          el = el.parentElement;
        }
        return el;
      }
    }
    return null;
  }

  function inject(){
    if(document.getElementById('quien-ensina-section')) return true;
    var anchor = findAnchor();
    if(!anchor || !anchor.parentElement) return false;
    var wrap = document.createElement('div');
    wrap.innerHTML = HTML;
    anchor.parentElement.insertBefore(wrap.firstChild, anchor);
    return true;
  }

  document.addEventListener('DOMContentLoaded', function(){
    if(inject()) return;
    var mo = new MutationObserver(function(){ if(inject()){ mo.disconnect(); } });
    mo.observe(document.body, { childList:true, subtree:true });
  });
})();


(function(){
  // Align the 6 "Presentamos: El Método" icons with the 3 real offer blocks
  var MAP = {
    'Recetas profesionales': {
      title: 'Recetas profesionales paso a paso',
      desc: 'Bases de Pastelería Profesional — masas, cremas y acabados que enamoran',
      icon: '🎂'
    },
    'Lista de ingredientes económicos': {
      title: 'Ingredientes accesibles y económicos',
      desc: 'Bases de Pastelería Profesional — qué comprar y cómo reducir costos',
      icon: '📦'
    },
    'Estrategia de ventas': {
      title: 'Estrategia de ventas y precios',
      desc: 'Rebanadas de Pastel PRO — cómo fijar precios y conseguir tus primeras clientas',
      icon: '💰'
    },
    'Marketing en WhatsApp e Instagram': {
      title: 'Marketing en WhatsApp e Instagram',
      desc: 'Rebanadas de Pastel PRO — scripts para vender sin pagar publicidad',
      icon: '📱'
    },
    'Plan de acción de 7 días': {
      title: 'Plan de acción de 7 días',
      desc: 'Método Repostería Rentable — cronograma diario para lanzar tu negocio',
      icon: '🗓️'
    },
    'Bonos exclusivos': {
      title: 'Bonos exclusivos y plantillas',
      desc: 'Método Repostería Rentable — precios, catálogo y guía de marca',
      icon: '🎁'
    }
  };
  function apply(){
    var els = document.querySelectorAll('h3, h4, p, div, span');
    els.forEach(function(el){
      if(el.children.length !== 0) return;
      var t = (el.textContent||'').trim();
      var m = MAP[t];
      if(!m || el.dataset.methAligned) return;
      el.dataset.methAligned = '1';
      el.textContent = m.title;
      // Try to update the sibling description
      var parent = el.parentElement;
      if(parent){
        var siblings = parent.querySelectorAll('p, div, span');
        for(var i=0;i<siblings.length;i++){
          var s = siblings[i];
          if(s === el) continue;
          if(s.children.length !== 0) continue;
          var st = (s.textContent||'').trim();
          if(st.length > 20 && st !== m.title && !s.dataset.methAlignedDesc){
            s.dataset.methAlignedDesc = '1';
            s.textContent = m.desc;
            break;
          }
        }
      }
    });
  }
  function boot(){
    apply();
    new MutationObserver(apply).observe(document.body, { childList:true, subtree:true });
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }
})();
