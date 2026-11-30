/* Module 4: Internationalization and Localization */
(function () {
  'use strict';
  let dictionary = null;
  let language = 'en';
  try { language = localStorage.getItem('cgcg-language') === 'pt' ? 'pt' : 'en'; } catch (error) { /* localStorage may be unavailable */ }
  const initialEnglish = {};
  document.addEventListener('DOMContentLoaded', async function () {
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      initialEnglish[node.dataset.i18n] = node.textContent;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
      initialEnglish[node.dataset.i18nPlaceholder] = node.getAttribute('placeholder');
    });
    try {
      const response = await fetch('translations.json');
      if (!response.ok) throw new Error('Translation file unavailable');
      dictionary = await response.json();
    } catch (error) {
      // file:// pages cannot reliably fetch JSON; the bundled fallback works offline.
      dictionary = window.CG_TRANSLATIONS || {en:initialEnglish,pt:{}};
    }
    document.querySelectorAll('.language-option').forEach(function (button) {
      button.addEventListener('click', function () { setLanguage(button.dataset.lang); });
    });
    setLanguage(language);
  });
  function setLanguage(next) {
    language = next === 'pt' ? 'pt' : 'en';
    try { localStorage.setItem('cgcg-language',language); } catch (error) {}
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en-US';
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      const key = node.dataset.i18n;
      node.textContent = (dictionary[language] && dictionary[language][key]) || (dictionary.en && dictionary.en[key]) || initialEnglish[key] || node.textContent;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
      const key = node.dataset.i18nPlaceholder;
      node.setAttribute('placeholder', (dictionary[language] && dictionary[language][key]) || (dictionary.en && dictionary.en[key]) || initialEnglish[key]);
    });
    document.querySelectorAll('.language-option').forEach(function (button) {
      const active = button.dataset.lang === language;
      button.setAttribute('aria-pressed',String(active));
      button.classList.toggle('selected',active);
    });
    const date = document.querySelector('#localized-date');
    if (date) {
      const now = new Date();
      date.dateTime = now.toISOString().slice(0,10);
      date.textContent = new Intl.DateTimeFormat(language === 'pt' ? 'pt-BR' : 'en-US', {dateStyle:'long'}).format(now);
      document.querySelectorAll('[data-date-label]').forEach(function (label) {label.textContent = language === 'pt' ? 'Hoje: ' : 'Today: ';});
    }
    const status = document.querySelector('#form-message');
    if (status && status.dataset.submittedName) {
      status.textContent = window.countryGirlFormMessage(status.dataset.submittedName);
    }
  }
  window.countryGirlFormMessage = function (name) {
    return language === 'pt' ? 'Obrigada, ' + name + '! Sua mensagem está pronta. Este formulário de demonstração não envia dados a um servidor.' : 'Thanks, ' + name + '! Your message is ready. This demo form does not send data to a server.';
  };
})();
