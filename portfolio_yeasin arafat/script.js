(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = String(new Date().getFullYear());

  const menuBtn = document.getElementById('menuBtn');
  const menu = document.getElementById('menu');

  if(menuBtn && menu){
    menuBtn.addEventListener('click', function(){
      const isOpen = menu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    menu.addEventListener('click', function(e){
      const t = e.target;
      if(t && t.tagName === 'A'){
        menu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Tabs for publications
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const panels = {
    journals: document.getElementById('journals'),
    confs: document.getElementById('confs'),
    review: document.getElementById('review')
  };

  function setTab(key){
    tabs.forEach(b => {
      const active = b.getAttribute('data-tab') === key;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Object.keys(panels).forEach(k => {
      if(panels[k]) panels[k].classList.toggle('active', k === key);
    });
  }

  tabs.forEach(b => {
    b.addEventListener('click', function(){
      const key = b.getAttribute('data-tab');
      if(key) setTab(key);
    });
  });

  // Publication count
  const pubItems = document.querySelectorAll('#publications .pubItem');
  const pubCount = document.getElementById('pubCount');
  if(pubCount) pubCount.textContent = String(pubItems.length);

  // Close menu on resize
  window.addEventListener('resize', function(){
    if(window.innerWidth > 900 && menu){
      menu.classList.remove('open');
      if(menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
})();


