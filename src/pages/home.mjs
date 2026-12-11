import { ph, arrow, icons, eyebrow, practiceCards, lawyerRow, ctaBand } from '../layout.mjs';

const stats = [
  { icon: icons.gavel, num: `${ph('30')} år`, label: 'med forretningsjuss på øverste nivå' },
  { icon: icons.bank, num: 'Høyesterett', label: 'prosedert i alle instanser' },
  { icon: icons.chip, num: 'Siden 2014', label: 'med AI i juridisk produksjon' },
  { icon: icons.clock, num: 'Minst <span class="nw">30–50&nbsp;%</span>', label: 'færre timer på dokumenttungt arbeid' },
];

const flow = [
  { icon: icons.person, label: 'Du' },
  { icon: icons.personStar, label: 'Partner', dark: true },
  { icon: icons.chip, label: 'Teknologi' },
  { icon: icons.doc, label: 'Resultat' },
];

// Layers in the rendered glass stack (assets/glass): label shows from the frame its plate starts to fall
const layers = [
  { name: 'Teknologi', from: 1 },
  { name: 'Juridisk ekspertise', from: 32 },
  { name: 'Forretningsforståelse', from: 61 },
  { name: 'Samarbeid', from: 90 },
  { name: 'Resultat', from: 119 },
];

const pricing = ['Ingen teknologitillegg', 'Anslag i forkant', 'Fastpris der oppdraget lar seg avgrense', 'Fast månedlig beløp som alternativ', 'Innsparingen er din'];

const faq = [
  ['Hvilke fagområder jobber dere med?', 'Fire felt: Corporate og M&amp;A, immaterialrett og teknologi, arbeidsrett, og tvisteløsning og prosedyre. Vi har valgt bort bredden bevisst, slik at vi kan gå dypere.'],
  ['Hvem håndterer saken min?', 'Advokaten du møter i første samtale er advokaten som skriver avtalen, forhandler den og eventuelt fører saken i retten – med mindre vi har avtalt noe annet med deg.'],
  ['Hva bør jeg ha med til første samtale?', ph('Svar mangler i dokumentet. Fylles inn av LIGL.')],
  ['Hvordan fungerer prisene?', 'Vi fakturerer etter medgått tid, til samme sats som før, uten teknologitillegg. På dokumenttungt arbeid bruker vi minst <span class="nw">30–50&nbsp;%</span> færre timer. Du får gjerne et anslag i forkant, og fastpris der oppdraget lar seg avgrense.'],
  ['Fører dere saker for retten?', 'Ja. Vi har ført saker i alle instanser, opp til og med Høyesterett, og vi sier tidlig fra hvis vi mener saken ikke holder.'],
  ['Hvordan endrer teknologi måten dere jobber på?', 'Det repetitive arbeidet – gjennomgang av dokumentmengder, første utkast, kryssjekk mot kilder – gjøres på en brøkdel av tiden. Det som blir igjen, er vurderingene. Og de gjør vi selv.'],
  ['Jobber dere med gründerselskaper?', 'Ja. Vi bistår blant annet gründerselskaper som gjør sin første emisjon, og vi har selv bygget selskap.'],
];

const caseCard = (img, area, reverse = false) => `
      <article class="case${reverse ? ' case--reverse' : ''}">
        <div class="case-body">
          <div class="case-logo">${ph('Kundelogo')}</div>
          <div class="stack" style="gap:16px">
            <h3 class="case-title">${ph(`Oppdrag innen ${area}`)}</h3>
            <p class="case-text">${ph('Kort, anonymisert beskrivelse av oppdraget og resultatet. Krever kundens samtykke.')}</p>
            <a class="text-link" href="advokatene.html"><span>Les mer ${arrow}</span></a>
          </div>
        </div>
        <img class="case-img" src="assets/img/${img}" alt="">
      </article>`;

export default {
  file: 'index.html',
  title: 'LIGL advokater',
  description: 'Tung forretningsjuss rett fra partner. Corporate og M&A, immaterialrett og teknologi, arbeidsrett, tvisteløsning og prosedyre.',
  bare: true,
  body: `
<section class="glass-scroll" data-glass data-frames="219" aria-labelledby="how-title">
  <div class="glass-sticky">
    <canvas class="glass-canvas" aria-hidden="true"></canvas>
    <img class="glass-still" src="assets/glass/d/0219.webp" alt="Fem glassplater stablet med ikoner for teknologi, juridisk ekspertise, forretningsforståelse, samarbeid og resultat, toppet med LIGL-logoen" width="1600" height="900" loading="lazy">
    <div class="wrap glass-ui">
      <div class="center-head">
        ${eyebrow('Slik jobber vi', { center: true })}
        <h2 class="h2" id="how-title">En annen måte å jobbe på.</h2>
      </div>
      <ol class="glass-labels">
        ${layers.map((l, i) => `<li class="glass-label" data-from="${l.from}"><span class="glass-num">0${i + 1}</span><span class="glass-name">${l.name}</span></li>`).join('')}
      </ol>
      <p class="glass-quote" data-from="170">Vi lover ikke umiddelbare svar. Vi lover direkte tilgang til den som er ansvarlig for saken din.</p>
    </div>
  </div>
</section>
`,
};
