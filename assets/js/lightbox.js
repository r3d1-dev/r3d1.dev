// Photo viewer. Every photo link marked data-lightbox on the page opens in one
// full-screen dialog, with previous and next. Without this script, or in a
// browser without <dialog>, the links open the image file instead.
(function () {
  var dialog = document.getElementById('lightbox');
  var links = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox]'));
  if (!dialog || !links.length || typeof dialog.showModal !== 'function') return;

  var stage = dialog.querySelector('[data-lightbox-stage]');
  var caption = dialog.querySelector('[data-lightbox-caption]');
  var label = dialog.querySelector('[data-lightbox-label]');
  var indexEl = dialog.querySelector('[data-lightbox-index]');
  var totalEl = dialog.querySelector('[data-lightbox-total]');
  var status = dialog.querySelector('[data-lightbox-status]');
  var prev = dialog.querySelector('[data-lightbox-prev]');
  var next = dialog.querySelector('[data-lightbox-next]');

  var img = document.createElement('img');
  img.className = 'lightbox__img';
  img.decoding = 'async';
  stage.appendChild(img);

  var current = 0;
  var opener = null;

  // A photo link points to a JPEG and names a WebP copy beside it. The viewer
  // shows the WebP once the browser has taken a WebP file for a photo on the
  // page, which shows that it reads them.
  var webp = false;

  function readsWebp() {
    return links.some(function (link) {
      var small = link.querySelector('img');
      return !!small && /\.webp$/.test(small.currentSrc || '');
    });
  }

  function file(link) {
    return (webp && link.dataset.webp) || link.href;
  }

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function show(i) {
    current = (i + links.length) % links.length;
    var link = links[current];
    var small = link.querySelector('img');
    var alt = small ? small.alt : '';

    // The size is known before the file arrives, so the layout does not jump.
    if (link.dataset.width && link.dataset.height) {
      img.width = Number(link.dataset.width);
      img.height = Number(link.dataset.height);
    } else {
      img.removeAttribute('width');
      img.removeAttribute('height');
    }
    img.alt = alt;
    img.src = file(link);

    caption.textContent = link.dataset.caption || '';
    caption.hidden = !link.dataset.caption;
    // The word printed on the photo, such as "Prototype".
    var name = link.dataset.label || '';
    label.textContent = name;
    label.hidden = !name;
    indexEl.textContent = pad(current + 1);
    status.textContent = 'Photo ' + (current + 1) + ' of ' + links.length + (name ? ', ' + name : '') + (alt ? ': ' + alt : '');

    // Fetch the neighbours ahead of the next press.
    if (links.length > 1) {
      new Image().src = file(links[(current + 1) % links.length]);
      new Image().src = file(links[(current - 1 + links.length) % links.length]);
    }
  }

  function open(i, from) {
    opener = from;
    webp = readsWebp();
    totalEl.textContent = pad(links.length);
    prev.hidden = next.hidden = links.length < 2;
    show(i);
    document.documentElement.classList.add('has-lightbox');
    dialog.showModal();
  }

  links.forEach(function (link, i) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', function (event) {
      // A modified click keeps its usual meaning, such as "open in a new tab".
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(i, link);
    });
  });

  prev.addEventListener('click', function () {
    show(current - 1);
  });

  next.addEventListener('click', function () {
    show(current + 1);
  });

  dialog.querySelector('[data-lightbox-close]').addEventListener('click', function () {
    dialog.close();
  });

  // A click on the empty area around the photo closes the viewer.
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog || event.target === stage) dialog.close();
  });

  dialog.addEventListener('keydown', function (event) {
    if (links.length < 2) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(current - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + 1);
    }
  });

  // A sideways swipe on a touch screen turns the page.
  var startX = null;
  var startY = null;

  stage.addEventListener('touchstart', function (event) {
    if (event.touches.length === 1) {
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    } else {
      startX = null;
    }
  }, { passive: true });

  stage.addEventListener('touchend', function (event) {
    if (startX === null || links.length < 2) return;
    var dx = event.changedTouches[0].clientX - startX;
    var dy = event.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // The close button, the Esc key and a click outside the photo all end here.
  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('has-lightbox');
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
