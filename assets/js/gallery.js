(function () {
  'use strict';

  var viewer = document.querySelector('.gallery-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  var links = Array.from(document.querySelectorAll('.photo-grid figure > a'));
  var image = viewer.querySelector('.gallery-viewer__image');
  var loading = viewer.querySelector('.gallery-viewer__loading');
  var error = viewer.querySelector('.gallery-viewer__error');
  var position = viewer.querySelector('.gallery-viewer__position');
  var caption = viewer.querySelector('.gallery-viewer__caption');
  var currentIndex = 0;
  var trigger;

  var photos = links.map(function (link) {
    var figure = link.parentElement;
    var heading = figure.parentElement.previousElementSibling;
    while (heading && heading.tagName !== 'H2') {
      heading = heading.previousElementSibling;
    }
    var section = heading ? heading.textContent.trim() : 'Workshop photos';
    var label = figure.querySelector('figcaption');
    return {
      src: link.href,
      alt: link.querySelector('img').alt,
      section: section,
      caption: label ? label.textContent.trim() : section
    };
  });

  function loaded() {
    loading.hidden = true;
    error.hidden = true;
    image.hidden = false;
  }

  function show(index) {
    currentIndex = (index + photos.length) % photos.length;
    var photo = photos[currentIndex];
    image.hidden = true;
    error.hidden = true;
    loading.hidden = false;
    image.alt = photo.alt;
    image.src = photo.src;
    position.textContent = photo.section + ' \u00b7 ' + (currentIndex + 1) + ' / ' + photos.length;
    caption.textContent = photo.caption;
    if (image.complete && image.naturalWidth > 0) loaded();
  }

  image.addEventListener('load', loaded);
  image.addEventListener('error', function () {
    loading.hidden = true;
    image.hidden = true;
    error.hidden = false;
  });

  links.forEach(function (link, index) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', function (event) {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      show(index);
      viewer.showModal();
      document.documentElement.classList.add('gallery-open');
    });
  });

  viewer.querySelector('.gallery-viewer__previous').addEventListener('click', function () {
    show(currentIndex - 1);
  });
  viewer.querySelector('.gallery-viewer__next').addEventListener('click', function () {
    show(currentIndex + 1);
  });
  viewer.querySelector('.gallery-viewer__close').addEventListener('click', function () {
    viewer.close();
  });
  viewer.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    } else if (event.key === 'Escape') {
      event.preventDefault();
      viewer.close();
    }
  });
  viewer.addEventListener('close', function () {
    document.documentElement.classList.remove('gallery-open');
    trigger.focus({ preventScroll: true });
  });
})();
