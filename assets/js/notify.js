// "Notify me" form. Sends the form to the Google Apps Script web app without
// leaving the page and shows the result in place. Without this script the
// browser posts the form itself and shows the web app's own reply page.
(function () {
  var form = document.querySelector('[data-notify]');
  if (!form || !window.fetch || !window.URLSearchParams) return;

  var fields = form.querySelector('[data-notify-fields]');
  var status = form.querySelector('[data-notify-status]');
  var button = form.querySelector('button[type="submit"]');

  function say(text, failed) {
    status.textContent = text;
    status.hidden = false;
    status.classList.toggle('notify__status--error', !!failed);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = new URLSearchParams(new FormData(form));
    data.set('ajax', '1');
    button.disabled = true;
    say('Sending…');

    fetch(form.action, { method: 'POST', body: data })
      .then(function (response) {
        return response.json();
      })
      .then(function (result) {
        if (!result || !result.ok) throw new Error('refused');
        fields.hidden = true;
        say('You are on the list. One email, when it goes on sale.');
        status.focus();
        // Counted only when the visitor has accepted analytics.
        if (window.gtag) {
          window.gtag('event', 'notify_signup', { product: data.get('product') });
        }
      })
      .catch(function () {
        button.disabled = false;
        say('That did not go through. Try again, or write to ' + form.dataset.contact + '.', true);
      });
  });
})();
