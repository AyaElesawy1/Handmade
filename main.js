(function () {
      var menuBtn = document.getElementById('mobile-menu-btn');
      var mobileMenu = document.getElementById('mobile-menu');
      if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function () {
          var isHidden = mobileMenu.classList.contains('hidden');
          mobileMenu.classList.toggle('hidden', !isHidden);
          menuBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        });
        var links = mobileMenu.querySelectorAll('.mobile-nav-link');
        links.forEach(function (link) {
          link.addEventListener('click', function () {
            mobileMenu.classList.add('hidden');
            menuBtn.setAttribute('aria-expanded', 'false');
          });
        });
      }

      var gallery = document.getElementById('horizontal-gallery');
      var prevBtn = document.getElementById('gallery-prev');
      var nextBtn = document.getElementById('gallery-next');
      if (gallery && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function () {
          gallery.scrollBy({ left: -420, behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', function () {
          gallery.scrollBy({ left: 420, behavior: 'smooth' });
        });
      }

      var parallaxEls = document.querySelectorAll('[data-parallax]');
      if (parallaxEls.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', function () {
          var y = window.scrollY || 0;
          parallaxEls.forEach(function (el) {
            var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
            el.style.transform = 'translateY(' + (y * speed).toFixed(1) + 'px)';
          });
        }, { passive: true });
      }
    })();
