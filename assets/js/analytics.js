// Analytics, behind the visitor's consent. Google Analytics is loaded only
// after the visitor chooses Accept in the banner (layouts/_partials/consent.html).
// Before that, and after Decline, nothing is sent to Google and no cookie is
// set. The answer is kept in this browser's local storage.
(function () {
  var banner = document.getElementById('consent');
  if (!banner) return;

  var id = banner.getAttribute('data-analytics-id');
  // Only the published build talks to Google. In the local preview the banner
  // works, but a visit is never counted.
  var live = banner.hasAttribute('data-analytics-live');
  var KEY = 'analytics-consent';
  var KEEP = 182 * 24 * 60 * 60 * 1000; // the answer is kept for six months
  var status = banner.querySelector('[data-consent-status]');
  var loaded = false;
  var opener = null;

  function stored() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && (saved.choice === 'granted' || saved.choice === 'denied') && Date.now() - saved.at < KEEP) {
        return saved.choice;
      }
    } catch (error) {}
    return null;
  }

  function store(choice) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ choice: choice, at: Date.now() }));
    } catch (error) {}
  }

  function start() {
    if (!live) return;
    window['ga-disable-' + id] = false;
    if (loaded) {
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    // Counting visits only: Google's advertising features stay off.
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);
  }

  function stop() {
    // Google's own switch: while it is true, the tag sends nothing.
    window['ga-disable-' + id] = true;
    if (loaded) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) remove(name);
    });
  }

  // Google Analytics sets its cookies on the widest domain it can, so a cookie
  // is expired on every level of the host name.
  function remove(name) {
    var parts = location.hostname.split('.');
    var expired = name + '=; Max-Age=0; path=/';
    document.cookie = expired;
    for (var i = 0; i < parts.length - 1; i++) {
      document.cookie = expired + '; domain=.' + parts.slice(i).join('.');
    }
  }

  // "from" is the control that opened the banner again, if any.
  function show(from) {
    var choice = stored();
    opener = from || null;
    status.textContent = choice ? status.getAttribute(choice === 'granted' ? 'data-on' : 'data-off') : '';
    status.hidden = !choice;
    banner.hidden = false;
    if (from) banner.focus();
  }

  function hide() {
    banner.hidden = true;
    if (opener) opener.focus();
    opener = null;
  }

  banner.addEventListener('click', function (event) {
    var button = event.target.closest('[data-consent]');
    if (!button) return;
    var choice = button.getAttribute('data-consent');
    store(choice);
    if (choice === 'granted') start();
    else stop();
    hide();
  });

  // Esc closes a banner that was opened again and keeps the earlier answer.
  banner.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && stored()) hide();
  });

  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-consent-open]');
    if (button) show(button);
  });

  // Controls that need this script stay hidden until it runs.
  Array.prototype.forEach.call(document.querySelectorAll('[data-consent-show]'), function (element) {
    element.hidden = false;
  });

  var choice = stored();
  if (choice === 'granted') start();
  else if (!choice) show();
})();
