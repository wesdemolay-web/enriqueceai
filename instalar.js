// EnriqueceAí: botão de instalar que funciona em qualquer navegador.
// Se o navegador oferece a instalação automática, instala com um toque.
// Se não, mostra o caminho exato para o navegador em uso (Chrome, Samsung Internet, iPhone, computador)
// e oferece abrir no Chrome já conectado.
(function () {
  'use strict';
  var D = document, UA = navigator.userAgent || '', P = null;
  function $(i) { return D.getElementById(i); }
  function instalado() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function jaInstalou() { try { return localStorage.getItem('eai_inst') === '1'; } catch (e) { return false; } }
  var and = /Android/i.test(UA),
    ios = /iPhone|iPad|iPod/i.test(UA) || (/Macintosh/.test(UA) && 'ontouchend' in D),
    sam = /SamsungBrowser/i.test(UA),
    emb = /; wv\)|GSA\/|Instagram|FBA[NV]|FB_IAB|Line\/|MiuiBrowser|LinkedInApp|WhatsApp/i.test(UA),
    chr = /Chrome\/|CriOS/.test(UA) && !/SamsungBrowser|EdgA|EdgiOS|OPR|OPT\/|YaBrowser|Firefox|FxiOS|DuckDuckGo/i.test(UA) && !emb,
    safari = ios && /Safari/.test(UA) && !/CriOS|FxiOS|EdgiOS|OPT\//.test(UA) && !emb;

  // ---- estilo ----
  var css = D.createElement('style');
  css.textContent =
    '.eaiI{position:fixed;inset:0;z-index:80;visibility:hidden}' +
    '.eaiI.on{visibility:visible}' +
    '.eaiI .f{position:absolute;inset:0;background:rgba(6,20,24,.55);opacity:0;transition:opacity .2s}' +
    '.eaiI.on .f{opacity:1}' +
    '.eaiI .s{position:absolute;left:0;right:0;bottom:0;max-width:520px;margin:0 auto;max-height:92vh;overflow:auto;background:var(--folha);color:var(--tinta);border-radius:22px 22px 0 0;padding:22px 22px calc(22px + env(safe-area-inset-bottom));transform:translateY(100%);transition:transform .28s cubic-bezier(.2,.8,.2,1);font-family:var(--txt)}' +
    '.eaiI.on .s{transform:none}' +
    '.eaiI h4{margin:0 0 6px;font:800 21px/1.2 var(--num);letter-spacing:-.01em}' +
    '.eaiI p{margin:0 0 14px;color:var(--suave);font-size:14.5px;line-height:1.5}' +
    '.eaiI ol{margin:4px 0 14px;padding:0;list-style:none;counter-reset:p}' +
    '.eaiI li{counter-increment:p;display:flex;gap:12px;align-items:flex-start;padding:11px 0;border-top:1px solid var(--linha);font-size:15.5px;line-height:1.45}' +
    '.eaiI li:before{content:counter(p);flex:none;width:26px;height:26px;border-radius:50%;background:var(--cem-escuro);color:#fff;font:700 13px/26px var(--num);text-align:center}' +
    '.eaiI kbd{font:700 15px/1 var(--txt);background:var(--papel);border:1px solid var(--linha);border-radius:7px;padding:2px 8px}' +
    '.eaiI .sub{margin:18px 0 2px;font:700 14px var(--txt);color:var(--tinta)}' +
    '.eaiI .b{display:block;width:100%;border:0;border-radius:14px;padding:15px;font:700 16px var(--txt);background:var(--cem-escuro);color:#fff;text-align:center;text-decoration:none;margin-top:8px;cursor:pointer}' +
    '.eaiI .b.c{background:transparent;color:var(--suave);font-weight:600}' +
    '.eaiI .b:focus-visible,.eaiC:focus-visible{outline:2px solid var(--cem);outline-offset:2px}' +
    '.eaiSeta{position:fixed;top:4px;right:8px;z-index:81;width:58px;height:58px;display:none;pointer-events:none;color:#fff;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}' +
    '.eaiSeta.on{display:block;animation:eaiP 1.1s ease-in-out infinite}' +
    '@keyframes eaiP{50%{transform:translate(4px,-8px)}}' +
    '.eaiC{display:block;width:100%;margin-top:10px;background:none;border:1px solid var(--linha);border-radius:12px;padding:13px;font:600 14.5px var(--txt);color:var(--tinta);cursor:pointer}' +
    '@media (prefers-reduced-motion:reduce){.eaiI .f,.eaiI .s{transition:none}.eaiSeta.on{animation:none}}';
  D.head.appendChild(css);

  var caixa = D.createElement('div');
  caixa.className = 'eaiI'; caixa.id = 'eaiI';
  caixa.setAttribute('role', 'dialog'); caixa.setAttribute('aria-modal', 'true'); caixa.setAttribute('aria-labelledby', 'eaiT');
  caixa.innerHTML = '<div class="f"></div><div class="s" id="eaiS"></div>';
  D.body.appendChild(caixa);
  var seta = D.createElement('div');
  seta.className = 'eaiSeta';
  seta.innerHTML = '<svg viewBox="0 0 58 58" width="58" height="58" aria-hidden="true"><path d="M14 46 L44 16 M24 14 H45 V35" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  D.body.appendChild(seta);
  caixa.querySelector('.f').onclick = fecharGuia;
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharGuia(); });

  function fecharGuia() { caixa.className = 'eaiI'; seta.className = 'eaiSeta'; }
  function abrirGuia(html, comSeta) {
    $('eaiS').innerHTML = html + '<button class="b c" id="eaiX">Fechar</button>';
    $('eaiX').onclick = fecharGuia;
    caixa.className = 'eaiI on'; seta.className = comSeta ? 'eaiSeta on' : 'eaiSeta';
    var f = $('eaiS').querySelector('.b'); if (f) setTimeout(function () { f.focus(); }, 300);
  }

  // código de conexão para abrir o app já conectado em outro navegador
  function codigo() {
    try {
      var c = JSON.parse(localStorage.getItem('eai_conn') || 'null'); if (!c || !c.u || !c.k) return '';
      return btoa(unescape(encodeURIComponent(JSON.stringify({ u: c.u, k: c.k })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } catch (e) { return ''; }
  }
  function linkChrome() {
    var c = codigo();
    return 'intent://' + location.host + location.pathname + (c ? '#c=' + c : '') + '#Intent;scheme=https;package=com.android.chrome;end';
  }
  var BTN_CHROME = function (txt) { return '<a class="b" id="eaiChrome" href="#">' + txt + '</a>'; };
  function ligarChrome() { var a = $('eaiChrome'); if (a) a.onclick = function (e) { e.preventDefault(); location.href = linkChrome(); }; }

  function guia() {
    if (instalado()) { abrirGuia('<h4 id="eaiT">Já está instalado</h4><p>Você já está usando o app instalado. Ele fica na tela inicial com o ícone do EnriqueceAí.</p>'); return; }
    if (and && sam) {
      abrirGuia('<h4 id="eaiT">Instalar no celular</h4><p>Você está no Samsung Internet. O jeito mais garantido é instalar pelo Chrome, que já abre conectado.</p>' +
        BTN_CHROME('Abrir no Chrome e instalar') +
        '<div class="sub">Prefere instalar pelo Samsung Internet?</div><ol>' +
        '<li><span>Toque em <kbd>☰</kbd> na barra de baixo, à direita.</span></li>' +
        '<li><span>Toque em <b>Adicionar página a</b> e depois em <b>Tela inicial</b>.</span></li>' +
        '<li><span>Confirme em <b>Adicionar</b> ou <b>Instalar</b>. O ícone aparece na tela inicial.</span></li></ol>');
      ligarChrome(); return;
    }
    if (and && !chr) {
      abrirGuia('<h4 id="eaiT">Abra no Chrome para instalar</h4><p>Este navegador não instala apps. No Chrome o EnriqueceAí abre já conectado e instala com dois toques.</p>' +
        BTN_CHROME('Abrir no Chrome') +
        '<p style="margin-top:14px">Se nada acontecer, copie o endereço <b>' + location.host + location.pathname + '</b> e cole no Chrome.</p>');
      ligarChrome(); return;
    }
    if (and) {
      abrirGuia('<h4 id="eaiT">Instalar no celular</h4><p>Dois toques e o EnriqueceAí vira um app na tela inicial, com ícone próprio e tela cheia.</p><ol>' +
        '<li><span>Toque em <kbd>⋮</kbd> no canto de cima, à direita da barra de endereço.</span></li>' +
        '<li><span>Toque em <b>Instalar app</b>. Se aparecer <b>Adicionar à tela inicial</b>, toque nele e escolha <b>Instalar</b>.</span></li>' +
        '<li><span>Confirme em <b>Instalar</b>. O ícone aparece na tela inicial em alguns segundos.</span></li></ol>' +
        '<button class="b" id="eaiOk">Entendi</button>', true);
      $('eaiOk').onclick = fecharGuia; return;
    }
    if (ios && !safari) {
      abrirGuia('<h4 id="eaiT">Abra no Safari para instalar</h4><p>No iPhone, só o Safari coloca apps na tela inicial. Copie o endereço <b>' + location.host + location.pathname + '</b> e abra no Safari.</p>'); return;
    }
    if (ios) {
      abrirGuia('<h4 id="eaiT">Instalar no iPhone</h4><ol>' +
        '<li><span>Toque em <b>Compartilhar</b>, o quadrado com a seta para cima.</span></li>' +
        '<li><span>Role e toque em <b>Adicionar à Tela de Início</b>.</span></li>' +
        '<li><span>Toque em <b>Adicionar</b>.</span></li></ol><button class="b" id="eaiOk">Entendi</button>');
      $('eaiOk').onclick = fecharGuia; return;
    }
    abrirGuia('<h4 id="eaiT">Instalar no computador</h4><ol>' +
      '<li><span>Na barra de endereço, clique no ícone de instalar, à direita.</span></li>' +
      '<li><span>Se ele não aparecer, abra o menu <kbd>⋮</kbd>, depois <b>Transmitir, salvar e compartilhar</b> e <b>Instalar página como app</b>.</span></li></ol>' +
      '<p>Para o celular, use o QR em <b>Conectar celular</b>, na planilha.</p><button class="b" id="eaiOk">Entendi</button>', true);
    $('eaiOk').onclick = fecharGuia;
  }

  function instalar() {
    if (P) {
      var ev = P; P = null;
      ev.prompt();
      ev.userChoice.then(function (r) { if (!r || r.outcome !== 'accepted') guia(); }, guia);
      return;
    }
    guia();
  }

  function mostrar() {
    var h = $('hInstalar');
    if (h) h.hidden = instalado() || jaInstalou();
  }
  var b = $('bInstalar'); if (b) b.onclick = instalar;
  var cx = D.querySelector('#conn .cx');
  if (cx && !instalado()) {
    var bc = D.createElement('button'); bc.type = 'button'; bc.className = 'eaiC'; bc.id = 'connInst';
    bc.textContent = 'Instalar o app no celular'; bc.onclick = instalar; cx.appendChild(bc);
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); P = e; mostrar(); });
  window.addEventListener('appinstalled', function () { try { localStorage.setItem('eai_inst', '1'); } catch (e) { } mostrar(); fecharGuia(); });
  mostrar();
  window.eaiInstalar = instalar; window.eaiLinkChrome = linkChrome;
})();
