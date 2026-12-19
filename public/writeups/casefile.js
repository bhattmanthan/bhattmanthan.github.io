/* shared case-file behaviour: theme toggle, progress meter, copy buttons */
(function(){
  var b = document.getElementById('theme'), r = document.documentElement;
  if (b) {
    var label = function(){ b.textContent = r.classList.contains('dark') ? '[DARK]' : '[LIGHT]'; };
    label();
    b.onclick = function(){ var d = r.classList.toggle('dark'); try { localStorage.setItem('theme', d ? 'dark' : 'light'); } catch(e){} label(); };
  }

  /* progress meter: tracks the current scroll position in both directions */
  var items = document.querySelectorAll('.meter li'), hops = document.querySelectorAll('.hop[data-hop]'), ticking = false;
  function sync(){
    ticking = false;
    var line = innerHeight * 0.45, fill = {};
    hops.forEach(function(h){
      var r = h.getBoundingClientRect();
      fill[h.dataset.hop] = Math.min(1, Math.max(0, (line - r.top) / r.height));
    });
    items.forEach(function(li){
      var p = fill[li.dataset.hop] || 0;
      li.style.setProperty('--p', p);
      li.classList.toggle('on', p > 0);
    });
  }
  if (items.length) {
    addEventListener('scroll', function(){ if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
    addEventListener('resize', sync);
    sync();
  }

  /* copy: lines after a "$ " prompt (plus "\" continuations); no prompts -> whole block */
  document.querySelectorAll('.term .cp').forEach(function(bt){
    bt.onclick = function(){
      var text = bt.closest('.term').querySelector('pre').innerText, out = [], cont = false;
      text.split('\n').forEach(function(l){
        if (/^\$ /.test(l)) { out.push(l.slice(2)); cont = /\\$/.test(l); }
        else if (cont) { out.push(l); cont = /\\$/.test(l); }
      });
      if (!out.length) out = [text];
      if (navigator.clipboard) navigator.clipboard.writeText(out.join('\n')).then(function(){
        bt.textContent = 'copied'; setTimeout(function(){ bt.textContent = 'copy'; }, 1400);
      });
    };
  });
})();
