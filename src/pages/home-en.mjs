// New English landing page, rebuilt from the ligl.kwrk.in build.
import { arrow, icons, eyebrow, photos } from '../layout.mjs';
import { navEn, footerEn, enAreas } from '../layout-en.mjs';

const img = (f) => `assets/img/home/${f}`;
const book = 'kontakt.html#book';

const stats = [
  { icon: icons.gavel, num: '30+ Years', label: 'Leading partners at leading Norwegian law firms.' },
  { icon: icons.bank, num: 'Supreme Court', label: 'Experience level' },
  { icon: icons.chip, num: 'Since 2014', label: 'AI in legal production' },
  { icon: icons.clock, num: '30–40%', label: 'More efficiency in task completion' },
];

const flow = [
  { icon: icons.person, label: 'You' },
  { icon: icons.personStar, label: 'Lawyer', dark: true },
  { icon: icons.chip, label: 'Technology' },
  { icon: icons.doc, label: 'Results' },
];

const steps = [
  { n: '01', icon: icons.person, title: 'You' },
  { n: '02', icon: icons.personStar, title: 'Lawyer' },
  { n: '03', icon: icons.chip, title: 'Technology' },
  { n: '04', icon: icons.doc, title: 'Results' },
];

const pricing = ['No separate technology surcharge', 'Estimates can be provided up front', 'Fixed prices for defined work', 'Client keeps efficiency savings'];

const bio = 'I advise companies when legal judgment needs to be practical, direct and closely connected to the business decision at hand.';

const lawyer = ({ name, href, areas, reverse = false }) => `
      <article class="lawyer-row${reverse ? ' lawyer-row--reverse' : ''}">
        <div class="lawyer-photo"><div class="portrait portrait--photo"><img src="assets/img/${photos[name]}.jpg" alt="Portrait of ${name}"></div></div>
        <div class="lawyer-info">
          <div class="stack" style="gap:12px">
            <h3 class="lawyer-name">${name}</h3>
            <p class="lawyer-role">Partner Lawyers</p>
          </div>
          <div class="chips">${areas.map((a) => `<span class="chip">${a}</span>`).join('')}</div>
          <p class="lawyer-bio">${bio}</p>
          <div class="btn-row btn-row--tight">
            <a class="btn btn-teal" href="${book}">Book a 20-min call ${arrow}</a>
            <a class="text-link" href="${href}"><span>View lawyer ${arrow}</span></a>
          </div>
          <p class="sig-small">Rethinking law®</p>
        </div>
      </article>`;

const articles = [
  { cat: 'ip', n: '01', label: 'IP / Technology', title: 'Why use patent marking? Benefits, requirements and risks', text: 'Patent marking can strengthen the protection of valuable technology — but getting it wrong can create significant legal and commercial risks.', img: 'article-patent.jpg' },
  { cat: 'corporate', n: '02', label: 'Corporate / M&amp;A', title: 'Buying or selling a company: what should you consider?', img: 'article-ma.jpg' },
  { cat: 'disputes', n: '03', label: 'Disputes / Litigation', title: 'When should a business take a dispute to court?', img: 'article-court.jpg' },
];
const filters = [['all', 'All'], ['corporate', 'Corporate / M&amp;A'], ['ip', 'IP / Technology'], ['employment', 'Employment'], ['disputes', 'Disputes / Litigation'], ['business', 'Business Laws']];

const article = (a, lead = false) => `
        <a class="insight insight--light${lead ? ' insight--lead' : ''}" href="innsikt.html" data-cat="${a.cat}">
          <img src="${img(a.img)}" alt="">
          <span class="badge badge--teal">${a.n} — ${a.label}</span>
          <span class="insight-title">${a.title}</span>
          ${a.text ? `<span class="insight-text">${a.text}</span>` : ''}
        </a>`;

const searchIcon = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>`;
const filterIcon = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>`;

export default {
  file: 'index.html',
  lang: 'en',
  bodyClass: 'page-en',
  header: navEn,
  footer: footerEn,
  title: 'LIGL Advokater | Top-level legal advice. Without unnecessary layers.',
  description: 'Work directly with a senior lawyer from the first meeting to the final result. Corporate & M&A, IP & Technology, Employment, Disputes & Litigation.',
  body: `
<section class="hero hero--en">
  <img class="hero-bg" src="${img('hero.jpg')}" alt="" fetchpriority="high">
  <div class="wrap hero-inner">
    <h1 class="hero-title">Top-level legal advice.<br>Without unnecessary layers.</h1>
    <div class="hero-foot">
      <div class="hero-actions">
        <a class="btn btn-white" href="${book}">Book a 20-min call ${arrow}</a>
        <a class="text-link text-link--light" href="fagomrader.html"><span>Explore our practice areas ${arrow}</span></a>
      </div>
      <div class="hero-note">
        <span class="hero-kicker">Rethinking law®</span>
        <p>You work directly with a senior lawyer from the first meeting to the final result. We use technology to make document-heavy legal work more efficient—and pass the efficiency on to you.</p>
      </div>
    </div>
  </div>
</section>

<section class="stats-bar" aria-label="Key figures">
  <div class="wrap stats">
    ${stats.map((s) => `
    <div class="stat">
      <span class="stat-icon">${s.icon}</span>
      <span class="stat-text"><span class="stat-num">${s.num}</span><span class="stat-label">${s.label}</span></span>
    </div>`).join('')}
  </div>
</section>

<section class="section section--tint">
  <div class="wrap stack-xl">
    <div class="way">
      <div class="way-copy">
        ${eyebrow('The LIGL way')}
        <h2 class="h2">You don’t need a layer of lawyers between you and the lawyer.</h2>
        <p class="body">The lawyer you meet handles your matter, combining senior legal judgment with technology to streamline the work.</p>
        <div><a class="btn btn-teal" href="${book}">Book a 20-min call ${arrow}</a></div>
      </div>
      <img class="way-img" src="${img('way-team.jpg')}" alt="Two LIGL lawyers reviewing a document on a tablet">
    </div>
    <div class="flow" aria-label="You, your lawyer, technology, results: no layers in between">
      ${flow.map((f, i) => `${i ? '<span class="flow-link" aria-hidden="true"><i></i><b></b><i></i></span>' : ''}<span class="flow-pill${f.dark ? ' flow-pill--dark' : ''}">${f.icon}<span>${f.label}</span></span>`).join('')}
    </div>
  </div>
</section>

<section class="section section--black">
  <div class="wrap stack-xl">
    <div class="center-head">
      ${eyebrow('Practice areas', { center: true })}
      <h2 class="h2">Legal advice for the matters that can change a business.</h2>
    </div>
    <div class="pa-grid pa-grid--en">
      ${enAreas.map((a, i) => `
      <a class="pa-card" href="${a.href}">
        <img src="${img(a.img)}" alt="">
        <span class="pa-num">0${i + 1}</span>
        <span class="pa-foot">
          <span class="pa-title">${a.name}</span>
          <span class="pa-go" aria-hidden="true">${arrow}</span>
        </span>
      </a>`).join('')}
      <div class="pa-card pa-card--cta">
        <div class="stack" style="gap:12px">
          ${eyebrow('Not sure where to start')}
          <h3 class="pa-cta-title">Need a trusted Lawyer</h3>
          <p class="pa-cta-text">Tell us what you’re facing. We’ll connect you with the right legal expertise for your business.</p>
        </div>
        <div><a class="btn btn-white" href="${book}">Book a 20-min call ${arrow}</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap stack-xl">
    <div class="center-head">
      ${eyebrow('The lawyers', { center: true })}
      <h2 class="h2">Start with the lawyer who can solve your problem.</h2>
    </div>
    <div class="lawyer-list">
      ${lawyer({ name: 'Fredny Bade', href: 'fredny-bade.html', areas: ['Corporate / M&amp;A', 'IP / Technology', 'Employment', 'Disputes / Litigation'] })}
      <hr class="rule">
      ${lawyer({ name: 'Morten B. Tidemann', href: 'morten-b-tidemann.html', reverse: true, areas: ['Employment', 'Corporate / M&amp;A', 'IP / Technology', 'Disputes / Litigation'] })}
    </div>
  </div>
</section>

<section class="how-scroll how-scroll--en" data-how aria-labelledby="how-title">
  <div class="how-sticky">
    <div class="wrap how-stage">
      <div class="center-head">
        ${eyebrow('How we work', { center: true })}
        <h2 class="h2" id="how-title">A different<br>way of working.</h2>
      </div>
      <ol class="how-titles">
        ${steps.map((s) => `<li class="how-step"><span class="how-step-title">${s.title}</span></li>`).join('')}
      </ol>
      <div class="iso-stack" aria-hidden="true">
        ${steps.map((s, i) => `<span class="iso-plate" style="--i:${i}"><span class="iso-face">${s.icon}<span class="iso-num">${s.n}</span></span></span>`).join('')}
      </div>
    </div>
  </div>
</section>
<section class="section section--black how-outro">
  <div class="wrap stack-xl">
    <hr class="rule rule--light">
    <p class="how-quote">We don’t promise instant answers.<br>We promise direct access to the person responsible for your matter.</p>
  </div>
</section>

<section class="section">
  <div class="wrap tech">
    <img class="tech-img tech-img--contain" src="${img('tech-justitia-ai.jpg')}" alt="Lady Justice standing on an AI chip">
    <div class="tech-copy">
      ${eyebrow('LIGL technology')}
      <h2 class="h2">Technology for the work that shouldn’t require more lawyers.</h2>
      <p class="body body--sm">LIGL has used AI in legal production since 2014. Our technology supports document-heavy legal work and allows senior lawyers to spend more time on judgment, negotiation and strategy.</p>
      <div class="equation">
        <span class="eq-chip">Human judgment</span><span class="eq-op">+</span>
        <span class="eq-chip">Legal technology</span><span class="eq-op">=</span>
        <span class="eq-chip">More efficient legal work</span>
      </div>
      <p class="small-quote">“AI supports lawyers. Lawyers remain responsible.”</p>
      <div><a class="btn btn-teal" href="slik-jobber-vi.html">How we work ${arrow}</a></div>
    </div>
  </div>
</section>

<section class="section section--grey">
  <div class="wrap stack-xl">
    <div class="split-head">
      <div class="stack" style="gap:24px">
        ${eyebrow('The LIGL way')}
        <h2 class="h2">Same senior expertise.<br>Fewer hours.</h2>
      </div>
      <div class="split-side">
        <p class="body body--sm">We charge hourly at the same rate as before. The difference is the amount of time required for document-heavy work.</p>
      </div>
    </div>
    <div class="stack" style="gap:24px">
      <ol class="price-cards price-cards--4">
        ${pricing.map((t, i) => `<li class="price-card"><span class="price-num">0${i + 1}</span><span class="price-title">${t}</span></li>`).join('')}
      </ol>
      <p class="sig-small sig-small--center">Rethinking law®</p>
    </div>
  </div>
</section>

<section class="section" data-articles>
  <div class="wrap stack-xl">
    <div class="split-head">
      <div class="stack" style="gap:16px">
        ${eyebrow('Selected experience')}
        <h2 class="h2 h2--light">Legal thinking for<br>business decisions.</h2>
      </div>
      <a class="text-link" href="innsikt.html"><span>View all articles ${arrow}</span></a>
    </div>
    <div class="art-tools">
      <div class="art-filters" role="group" aria-label="Filter by practice area">
        ${filters.map(([k, l], i) => `<button type="button" class="chip chip--btn" data-filter="${k}" aria-pressed="${i ? 'false' : 'true'}">${l}</button>`).join('')}
      </div>
      <div class="art-actions">
        <label class="art-search">${searchIcon}<input type="search" placeholder="Search" aria-label="Search articles" data-search></label>
        <a class="btn btn-black" href="innsikt.html">${filterIcon} Filter</a>
      </div>
    </div>
    <div class="insights">
      ${article(articles[0], true)}
      <div class="insight-col">
        ${article(articles[1])}
        ${article(articles[2])}
      </div>
    </div>
    <p class="art-empty" hidden>No articles in this area yet. <a href="innsikt.html">View all articles</a></p>
  </div>
</section>

<section class="cta-left">
  <img src="${img('cta-tablet.jpg')}" alt="">
  <div class="wrap">
    <div class="cta-left-inner">
      <h2 class="cta-title">Ready to speak with <br>one of our legal experts?</h2>
      <p>Tell us what you’re dealing with. We’ll help you understand whether we are the right lawyers for the matter.</p>
      <div><a class="btn btn-teal" href="${book}">Book a 20-min call ${arrow}</a></div>
    </div>
  </div>
</section>
`,
};
