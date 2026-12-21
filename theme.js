/* ZkrApp - tema negro con letras blancas y marca "ZkrApp" en lugar del logo de Haxball (mundo aislado). */
(() => {
  if (window.__zkrTheme) return;
  window.__zkrTheme = true;
  const BRAND = 'ZkrApp';

  const CSS = `
html,body,body>div{background:#000!important;background-image:none!important;color:#fff}
body{color:#fff!important}
.dialog:not(.zk){background:#000!important;color:#fff!important;border:1px solid #fff!important;box-shadow:0 10px 50px rgba(0,0,0,.9)!important}
.dialog:not(.zk) h1,.dialog:not(.zk) h2,.dialog:not(.zk) label,.dialog:not(.zk) td,.dialog:not(.zk) th,.dialog:not(.zk) span,.dialog:not(.zk) div,.dialog:not(.zk) p,.dialog:not(.zk) a{color:#fff!important}
.dialog:not(.zk) h1{border-bottom:1px solid #fff!important}
.dialog:not(.zk) hr,.dialog:not(.zk) .separator{border-color:#fff!important;background:#fff!important}
.dialog:not(.zk) button,.dialog:not(.zk) .button,.dialog:not(.zk) .btn{background:#000!important;color:#fff!important;border:1px solid #fff!important;border-radius:6px!important;box-shadow:none!important}
.dialog:not(.zk) button:hover,.dialog:not(.zk) .button:hover,.dialog:not(.zk) .btn:hover{background:#fff!important;color:#000!important}
.dialog:not(.zk) button:disabled,.dialog:not(.zk) button.disabled{opacity:.45}
.dialog:not(.zk) input,.dialog:not(.zk) select,.dialog:not(.zk) textarea{background:#000!important;color:#fff!important;border:1px solid #fff!important;border-radius:6px!important}
.dialog:not(.zk) input::placeholder{color:#aaa!important}
.dialog:not(.zk) .label-input,.dialog:not(.zk) .inputrow>:first-child{background:#000!important;color:#fff!important;border-color:#fff!important}
.dialog:not(.zk) tr:hover,.dialog:not(.zk) tr.selected,.dialog:not(.zk) .selected{background:#1c1c1c!important}
.dialog:not(.zk) ::-webkit-scrollbar-thumb{background:#555}
#zkr-logo{display:block;text-align:center;color:#fff;font:900 64px/1.1 "Arial Black",Arial,sans-serif;letter-spacing:.04em;margin:0 auto;padding:6px 0;text-shadow:none;user-select:none}
#zkr-brand-nav{background:#000!important;color:#fff!important}
`;

  function inject() {
    if (document.getElementById('zkr-theme-style')) return;
    const st = document.createElement('style'); st.id = 'zkr-theme-style'; st.textContent = CSS;
    (document.documentElement || document).appendChild(st);
  }
  inject();

  /* logo grande: se oculta y se pone el texto */
  function swapLogo() {
    const cand = new Set();
    document.querySelectorAll('img[src*="logo" i],img[class*="logo" i],img[id*="logo" i],[class*="logo" i],[id*="logo" i]').forEach((e) => cand.add(e));
    cand.forEach((e) => {
      if (!e.isConnected || e.dataset.zkrDone || e.id === 'zkr-logo' || e.closest('#zkr-logo')) return;
      /* si un ancestro ya fue cambiado, no repetir */
      if ([...cand].some((o) => o !== e && o.dataset.zkrDone && o.contains(e))) return;
      e.dataset.zkrDone = '1';
      const r = e.getBoundingClientRect();
      const t = document.createElement('div'); t.id = 'zkr-logo'; t.textContent = BRAND;
      if (r.width > 0) t.style.width = Math.max(r.width, 240) + 'px';
      e.style.display = 'none';
      e.parentNode.insertBefore(t, e);
      /* un solo logo por pagina */
      document.querySelectorAll('#zkr-logo').forEach((x, i) => { if (i > 0) x.remove(); });
    });
  }

  /* texto "HaxBall" de la barra superior */
  function swapNav() {
    const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeValue.trim().toLowerCase() !== 'haxball') continue;
      const p = n.parentElement;
      if (!p || p.closest('.dialog,table,.settings-view,select,option,script,style')) continue;
      const r = p.getBoundingClientRect();
      if (r.top > 80) continue;
      n.nodeValue = n.nodeValue.replace(/haxball/i, BRAND);
      p.id = p.id || 'zkr-brand-nav'; p.style.setProperty('background', '#000', 'important'); p.style.setProperty('color', '#fff', 'important');
      let q = p; for (let i = 0; i < 3 && q; i++, q = q.parentElement) { if (q.tagName !== 'BODY' && q.tagName !== 'HTML') q.style.setProperty('background-color', '#000', 'important'); }
    }
  }

  /* fondos con rayas/imagen en contenedores grandes (fuera del juego) */
  function blackBg() {
    const W = innerWidth, H = innerHeight;
    document.querySelectorAll('body *').forEach((e) => {
      if (e.tagName === 'CANVAS' || e.closest('.dialog,.zk,#zkr-host')) return;
      const r = e.getBoundingClientRect();
      if (r.width < W * 0.9 || r.height < H * 0.5) return;
      const cs = getComputedStyle(e);
      if (cs.backgroundImage !== 'none' || (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'rgb(0, 0, 0)')) {
        if (e.querySelector('canvas')) return;               /* contenedor del juego: no tocar */
        e.style.setProperty('background', '#000', 'important');
      }
    });
  }

  let tm = 0;
  const run = () => { tm = 0; try { inject(); if (document.querySelector('canvas')) return; swapLogo(); swapNav(); blackBg(); } catch (e) {} };
  const sched = () => { if (!tm) tm = setTimeout(run, 120); };
  const start = () => {
    run();
    new MutationObserver(sched).observe(document.documentElement, { childList: true, subtree: true });
    addEventListener('resize', sched);
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start, { once: true });
})();
