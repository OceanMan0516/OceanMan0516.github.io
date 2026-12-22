// A query parameter keeps language between pages without persistent storage.
const root = document.documentElement
const english = new URLSearchParams(location.search).get('lang') === 'en'
if (english) {
  root.lang = 'en'
  document.title = root.dataset.enTitle
  document.querySelector('nav').setAttribute('aria-label','Main navigation')
  for (const a of document.querySelectorAll('a[data-doc]'))
    a.search = '?lang=en'
}
const toggle = document.querySelector('a.switch')
toggle.href = location.pathname + (english?'?lang=zh-Hant':'?lang=en') + location.hash
toggle.hreflang = english ? 'zh-Hant' : 'en'
if (location.hash === '#contact') document.getElementById('contact')?.scrollIntoView()
