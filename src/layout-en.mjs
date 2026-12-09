// English header and footer for the new landing page (matches the ligl.kwrk.in build).

export const flagUk = `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><clipPath id="uk-c"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#uk-c)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>`;

export const enAreas = [
  { name: 'Corporate &amp; M&amp;A', short: 'Corporate / M&amp;A', href: 'corporate-ma.html', img: 'pa-corporate.jpg' },
  { name: 'IP &amp; Technology', short: 'IP / Technology', href: 'immaterialrett-og-teknologi.html', img: 'pa-ip.jpg' },
  { name: 'Employment', short: 'Employment', href: 'arbeidsrett.html', img: 'pa-employment.jpg' },
  { name: 'Disputes &amp; Litigation', short: 'Disputes / Litigation', href: 'tvistelosning-og-prosedyre.html', img: 'pa-disputes.jpg' },
  { name: 'Business Laws', short: 'Business Laws', href: 'fagomrader.html', img: 'pa-business.jpg' },
];

export const navEn = () => `
<header class="site-header site-header--overlay site-header--en">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="LIGL Advokater, home"><img src="assets/img/logo-white.png" alt="LIGL Advokater" width="95" height="30"></a>
    <button class="menu-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="main-menu"><span></span></button>
    <nav class="nav" id="main-menu" aria-label="Main menu">
      <ul>
        <li class="has-sub">
          <button class="nav-link nav-link--plain" type="button" aria-expanded="false">Practice areas</button>
          <div class="sub">
            ${enAreas.map((a) => `<a href="${a.href}">${a.name}</a>`).join('')}
            <div class="sub-sep"></div>
            <a href="fagomrader.html">All practice areas</a>
          </div>
        </li>
        <li><a class="nav-link" href="slik-jobber-vi.html">How we work</a></li>
        <li><a class="nav-link" href="advokatene.html">The lawyers</a></li>
        <li><a class="nav-link" href="innsikt.html">Insights</a></li>
        <li><a class="nav-link" href="kontakt.html">About</a></li>
      </ul>
      <div class="nav-actions">
        <div class="has-sub lang">
          <button class="nav-link nav-link--plain lang-btn" type="button" aria-expanded="false" aria-label="Language: English">EN <span class="flag" aria-hidden="true">${flagUk}</span></button>
          <div class="sub sub--right">
            <span class="sub-item is-active" aria-current="true">English</span>
            <a href="forside.html" lang="nb">Norsk</a>
          </div>
        </div>
        <a class="btn btn-white" href="kontakt.html#book">Book a 20-min call</a>
      </div>
    </nav>
  </div>
</header>`;

const kv = (k, v) => `<span><span class="k">${k}:</span> ${v}</span>`;

export const footerEn = () => `
<footer class="site-footer site-footer--teal">
  <div class="wrap">
    <div class="footer-top">
      <a class="footer-logo" href="index.html" aria-label="LIGL Advokater, home"><img src="assets/img/logo-white.png" alt="LIGL Advokater" width="292" height="91"></a>
      <div class="footer-cols">
        <div class="footer-col">
          <h4>Navigate</h4>
          <a href="advokatene.html">Find a lawyer</a>
          <a href="fagomrader.html">Practice areas</a>
          <a href="slik-jobber-vi.html">How we work</a>
          <a href="advokatene.html">The lawyers</a>
          <a href="innsikt.html">Insights</a>
        </div>
        <div class="footer-col">
          <h4>Offices Oslo</h4>
          ${kv('Besøksadresse', 'Øvre Vollgate 9')}
          ${kv('Postadresse', 'Øvre Vollgate 9, 0158 Oslo')}
          ${kv('Sentralbord', '<a href="tel:+4722172219">+47 22 17 22 19</a>')}
          ${kv('Kontaktperson', 'Fredny Bade')}
        </div>
        <div class="footer-col">
          <h4>Offices Stavanger</h4>
          ${kv('Besøksadresse', 'Grenseveien 21 (FOMO)')}
          ${kv('Postadresse', 'Grenseveien 21, 4313 Sandnes')}
          ${kv('Sentralbord', '<a href="tel:+4722172219">+47 22 17 22 19</a>')}
          ${kv('Kontaktperson', 'Morten B. Tidemann')}
        </div>
        <div class="footer-col">
          <h4>Legal</h4>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Accessibility</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </div>
    <p class="signature">Rethinking law®</p>
    <div class="footer-bottom">
      <span>© 2026 LIGL Advokater</span>
      <span class="footer-lang">EN <span class="flag" aria-hidden="true">${flagUk}</span></span>
      <span>Powered by KILOWOTT</span>
    </div>
  </div>
</footer>`;
