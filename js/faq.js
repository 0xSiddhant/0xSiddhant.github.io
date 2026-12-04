/* FAQ accordion for the project pages.
   The HTML is plain question headings and answers, so without JavaScript (and for crawlers)
   every answer is visible. This turns each heading into a button that shows or hides its answer. */
(function () {
  document.querySelectorAll('.faq').forEach(function (faq, f) {
    faq.classList.add('is-accordion');
    faq.querySelectorAll('.faq-item').forEach(function (item, i) {
      var heading = item.querySelector('h3');
      var answer = item.querySelector('.ans');
      if (!heading || !answer) return;

      answer.id = answer.id || 'faq-' + f + '-' + i;
      var button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-controls', answer.id);
      while (heading.firstChild) button.appendChild(heading.firstChild);
      heading.appendChild(button);

      function setOpen(open) {
        button.setAttribute('aria-expanded', String(open));
        // "until-found" keeps a closed answer reachable by the browser's find in page.
        if (open) answer.removeAttribute('hidden');
        else answer.setAttribute('hidden', 'until-found');
      }

      setOpen(false);
      button.addEventListener('click', function () {
        setOpen(button.getAttribute('aria-expanded') !== 'true');
      });
      answer.addEventListener('beforematch', function () { setOpen(true); });
    });
  });
})();
