(function(){
  // nav solid on scroll
  var nav = document.getElementById('siteNav');
  function onScroll(){
    if(!nav) return;
    if(window.scrollY > 40){ nav.classList.add('solid'); } else { nav.classList.remove('solid'); }
  }
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  // mobile drawer
  var burger = document.getElementById('navBurger');
  var drawer = document.getElementById('mobileDrawer');
  var scrim = document.getElementById('drawerScrim');
  function closeDrawer(){ if(drawer) drawer.classList.remove('open'); if(scrim) scrim.classList.remove('open'); }
  if(burger){
    burger.addEventListener('click', function(){
      drawer.classList.toggle('open');
      scrim.classList.toggle('open');
    });
  }
  if(scrim) scrim.addEventListener('click', closeDrawer);
  if(drawer) drawer.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closeDrawer); });

  // scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.12, rootMargin:'0px 0px -40px 0px' });
  revealEls.forEach(function(el){ io.observe(el); });

  // custom "View Study" cursor on work cards (desktop only)
  var isTouch = window.matchMedia('(hover: none), (max-width: 820px)').matches;
  var follower = document.getElementById('cursorFollow');
  if(!isTouch && follower){
    var cards = document.querySelectorAll('[data-cursor]');
    cards.forEach(function(card){
      card.addEventListener('mouseenter', function(){ follower.classList.add('show'); });
      card.addEventListener('mouseleave', function(){ follower.classList.remove('show'); });
      card.addEventListener('mousemove', function(e){
        follower.style.left = '0px';
        follower.style.top = '0px';
        follower.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px) translate(-50%,-50%) scale(1)';
      });
    });
  }
})();
