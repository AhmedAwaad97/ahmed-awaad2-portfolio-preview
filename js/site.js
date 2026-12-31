/* Site behaviour. Every block checks that its elements exist, so the same file
   works on the home page and on the case-study pages. Links and forms still work
   without JavaScript. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header rule appears after the first scroll */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile menu */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    };
    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) { setOpen(false); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* Figures in the summary count up once, when they come into view */
  var counters = document.querySelectorAll('[data-count]');
  var countUp = function (el) {
    var target = Number(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion) { el.textContent = target + suffix; return; }
    var duration = 900;
    var start = null;
    var step = function (now) {
      if (start === null) { start = now; }
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) { window.requestAnimationFrame(step); }
    };
    window.requestAnimationFrame(step);
  };
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            countUp(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { counterObserver.observe(el); });
    } else {
      counters.forEach(countUp);
    }
  }

  /* Project filter: changes which rows are shown, announces the choice with aria-pressed */
  var filterButtons = document.querySelectorAll('[data-filter]');
  var projects = document.querySelectorAll('.project[data-category]');
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var choice = button.getAttribute('data-filter');
      filterButtons.forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === button));
      });
      projects.forEach(function (project) {
        project.hidden = !(choice === 'all' || project.getAttribute('data-category') === choice);
      });
    });
  });

  /* Certificate viewer: a native dialog, so focus is trapped and Escape closes it */
  var viewer = document.getElementById('viewer');
  var frame = document.getElementById('viewer-frame');
  var viewerTitle = document.getElementById('viewer-title');
  var viewerOpen = document.getElementById('viewer-open');
  if (viewer && typeof viewer.showModal === 'function') {
    document.querySelectorAll('[data-viewer]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        var href = link.getAttribute('href');
        viewerTitle.textContent = link.getAttribute('data-title') || 'Certificate';
        frame.src = href;
        viewerOpen.href = href;
        viewer.showModal();
      });
    });
    var closeButton = viewer.querySelector('[data-close]');
    if (closeButton) { closeButton.addEventListener('click', function () { viewer.close(); }); }
    viewer.addEventListener('click', function (event) {
      if (event.target === viewer) { viewer.close(); }
    });
    viewer.addEventListener('close', function () { frame.src = 'about:blank'; });
  }

  /* Video section: shown only when data/videos.json lists at least one video */
  var videoSection = document.getElementById('videos');
  var videoList = document.getElementById('video-list');
  if (videoSection && videoList && window.fetch) {
    fetch('data/videos.json', { cache: 'no-cache' })
      .then(function (response) { return response.ok ? response.json() : []; })
      .then(function (items) {
        if (!Array.isArray(items) || items.length === 0) { return; }
        items.forEach(function (video) {
          var item = document.createElement('li');
          item.className = 'video';
          if (video.youtubeId) {
            var embed = document.createElement('iframe');
            embed.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.youtubeId);
            embed.title = video.title || 'Video';
            embed.loading = 'lazy';
            embed.allowFullscreen = true;
            embed.referrerPolicy = 'strict-origin-when-cross-origin';
            embed.setAttribute('allow', 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
            item.appendChild(embed);
          }
          var heading = document.createElement('h3');
          heading.textContent = video.title || 'Video';
          item.appendChild(heading);
          if (video.summary) {
            var text = document.createElement('p');
            text.textContent = video.summary;
            item.appendChild(text);
          }
          videoList.appendChild(item);
        });
        videoSection.hidden = false;
      })
      .catch(function () { /* keep the section hidden */ });
  }

  /* Contact form: posts to Formspree and reports the result in the page */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  var submit = document.getElementById('submitBtn');
  if (form && status && submit && window.fetch) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (form.elements._gotcha && form.elements._gotcha.value) { return; }
      submit.disabled = true;
      submit.textContent = 'Sending…';
      status.textContent = '';
      status.className = 'form-status';
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) { throw new Error('HTTP ' + response.status); }
          form.reset();
          status.textContent = 'Message sent.';
          status.className = 'form-status is-ok';
        })
        .catch(function () {
          status.textContent = 'The message did not send. Email ahmed.m.awaad1@outlook.com directly.';
          status.className = 'form-status is-error';
        })
        .finally(function () {
          submit.disabled = false;
          submit.textContent = 'Send message';
        });
    });
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
