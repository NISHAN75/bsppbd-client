document.addEventListener('DOMContentLoaded', function () {

  // Close the mobile menu after a nav link is tapped
  var navCollapseEl = document.getElementById('mainNav');
  if (navCollapseEl) {
    var navLinks = navCollapseEl.querySelectorAll('.nav-link, .btn');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapseEl.classList.contains('show') && window.bootstrap) {
          var collapseInstance = window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
          collapseInstance.hide();
        }
      });
    });
  }

  // Highlight the active section link while scrolling
  var sections = document.querySelectorAll('main section[id]');
  var menuLinks = document.querySelectorAll('.main-menu .nav-link');

  function setActiveLink() {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var id = section.getAttribute('id');
      var link = document.querySelector('.main-menu .nav-link[href="#' + id + '"]');
      if (!link) return;
      if (scrollPos >= top && scrollPos < bottom) {
        menuLinks.forEach(function (l) { l.classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }

  // Show/hide the scroll-to-top button
  var scrollTopBtn = document.getElementById('scrollTopBtn');
  function toggleScrollTopBtn() {
    if (!scrollTopBtn) return;
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', function () {
    setActiveLink();
    toggleScrollTopBtn();
  }, { passive: true });

  setActiveLink();
  toggleScrollTopBtn();
});
