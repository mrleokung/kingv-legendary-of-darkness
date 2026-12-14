document.addEventListener('DOMContentLoaded', function () {

  /* ===== ปีใน footer ===== */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ===== เมนู: เปลี่ยนสีเมื่อเลื่อน + ปุ่มกลับขึ้นบน ===== */
  var nav = document.getElementById('nav');
  var toTop = document.getElementById('toTop');

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    toTop.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== เมนูมือถือ ===== */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');

  function closeMenu() {
    toggle.classList.remove('open');
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* ===== ข้อความพิมพ์ทีละตัวในหน้าแรก ===== */
  var words = ['ผู้ครองความมืด', 'นักสร้างสรรค์', 'ราชาแห่งราตรี', 'KingV'];
  var typedEl = document.getElementById('typed');
  var w = 0, c = 0, deleting = false;

  function type() {
    var word = words[w];
    typedEl.textContent = word.substring(0, c);

    if (!deleting && c < word.length) {
      c++;
      setTimeout(type, 110);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1500);
    } else if (c > 0) {
      c--;
      setTimeout(type, 55);
    } else {
      deleting = false;
      w = (w + 1) % words.length;
      setTimeout(type, 300);
    }
  }
  type();

  /* ===== แสดงองค์ประกอบเมื่อเลื่อนมาถึง ===== */
  var reveals = document.querySelectorAll('.reveal');

  function animateCounter(el) {
    var target = parseInt(el.dataset.count, 10);
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1400, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('visible');

        el.querySelectorAll('.bar i').forEach(function (bar) {
          bar.style.width = bar.dataset.level + '%';
        });
        el.querySelectorAll('[data-count]').forEach(animateCounter);

        io.unobserve(el);
      });
    }, { threshold: 0.15 });

    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('visible');
      el.querySelectorAll('.bar i').forEach(function (bar) {
        bar.style.width = bar.dataset.level + '%';
      });
      el.querySelectorAll('[data-count]').forEach(function (n) {
        n.textContent = n.dataset.count;
      });
    });
  }

  /* ===== พื้นหลังดวงดาวเคลื่อนไหว ===== */
  var canvas = document.getElementById('stars');
  var ctx = canvas.getContext('2d');
  var stars = [];
  var mouse = { x: 0, y: 0 };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var count = Math.min(160, Math.floor((canvas.width * canvas.height) / 9000));
    stars = [];
    for (var i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        s: Math.random() * 0.25 + 0.05,
        t: Math.random() * Math.PI * 2,
        red: Math.random() < 0.12
      });
    }
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', function (e) {
    mouse.x = (e.clientX / window.innerWidth - 0.5) * 20;
    mouse.y = (e.clientY / window.innerHeight - 0.5) * 20;
  });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      s.y -= s.s;
      s.t += 0.02;
      if (s.y < -5) { s.y = canvas.height + 5; s.x = Math.random() * canvas.width; }

      var alpha = 0.35 + Math.abs(Math.sin(s.t)) * 0.65;
      ctx.beginPath();
      ctx.arc(s.x + mouse.x * s.r * 0.4, s.y + mouse.y * s.r * 0.4, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.red
        ? 'rgba(255, 80, 90, ' + alpha + ')'
        : 'rgba(220, 215, 255, ' + alpha + ')';
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    draw();
  }

  console.log('KingV — Legendary of Darkness พร้อมแล้ว!');
});
