// Generates the site's HTML pages. Edit the details below, then run: node build.js
const fs = require('fs');
// Adds a content hash so browsers fetch a file again whenever it changes.
const asset = f => `${f}?v=${require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0, 8)}`;

const site = {
  name: 'Landmark Constructions',
  url: 'https://landmarkconstruction.in',
  phone: '+91 98494 96441',     // e.g. '+91 98765 43210'
  whatsapp: '919849496441',  // digits only with country code
  email: 'hyder@landmarkgroup.info',
  address: 'SSK Building, Naveen Nagar, Banjara Hills, Hyderabad, Telangana 500034',   // full office address
  ceo: 'Ayub Hyder',
};

// Real client quotes only, with the client's permission. The section appears once there is one.
// { quote: '...', name: '...', project: 'Hostel, Gachibowli' }
const testimonials = [];

const areas = ['Banjara Hills', 'HITEC City', 'Gachibowli', 'Kondapur'];

const categories = [
  {
    file: 'homes.html', nav: 'Homes', title: 'Houses and apartments',
    img: 'villa2', short: 'Independent houses, duplexes and apartment buildings.',
    lead: 'We do a lot of residential work: individual houses for families, and apartment buildings from a few flats to 10 floors.',
    scopeTitle: 'What we build',
    scope: [
      ['Independent houses', 'Single-storey and duplex homes, built on your plot around how your family lives.'],
      ['Apartment buildings', 'Flats with parking, lifts, water storage and power backup planned into the structure.'],
      ['Rebuilds', 'Taking down an older house and building a new home or a small block of flats in its place.'],
      ['Added floors', 'Extra storeys on an existing home, once a structural check shows it can carry them.'],
    ],
    gallery: [['block0', 'Apartment block with balconies'], ['apt0', 'Apartment building'], ['apt3', 'Residential blocks'], ['living0', 'Family living room'], ['block1', 'Mid-rise apartments'], ['kitchen1', 'Kitchen and dining']],
  },
  {
    file: 'plotting.html', nav: 'Plotting', title: 'Plotting ventures',
    img: 'plots0', short: 'Open land turned into laid-out plots, ready to build on.',
    lead: 'Plotting ventures are a major part of our work. We take open land through survey, levelling, roads and drainage, until every plot is marked and ready to build on.',
    scopeTitle: 'What the work includes',
    scope: [
      ['Survey and marking', 'Boundaries, levels and plot lines set out on the ground.'],
      ['Levelling', 'Clearing, cutting, filling and compacting.'],
      ['Roads and drainage', 'Internal roads, kerbs, storm-water drains and culverts.'],
      ['Utilities', 'Water lines, sewer lines, electrical poles and street lighting.'],
    ],
    gallery: [['plots1', 'Internal roads around new plots'], ['plots2', 'Open land beside a main road'], ['workers2', 'Groundwork and services'], ['workers0', 'Foundation work']],
  },
  {
    file: 'interiors.html', nav: 'Interiors', title: 'Offices and interior renovation',
    img: 'office2', short: 'Office fit-outs, reception areas and full home renovations.',
    lead: 'We fit out new offices and renovate homes and commercial spaces. The same team handles civil changes, electrical, plumbing, ceilings, flooring and joinery.',
    scopeTitle: 'What we can change',
    scope: [
      ['Office fit-outs', 'Cabins, glass partitions, meeting rooms, workstations and pantry areas.'],
      ['Reception and lobbies', 'Stone, timber panelling and lighting for the first space visitors see.'],
      ['Home renovation', 'Living rooms, bedrooms, kitchens and bathrooms, one room at a time or the whole house.'],
      ['Building services', 'Rewiring, replumbing, air conditioning points, false ceilings and waterproofing.'],
    ],
    gallery: [['work0', 'Meeting room behind glass'], ['kitchen0', 'Modular kitchen'], ['work2', 'Private office'], ['bath0', 'Bathroom in stone and wood tones'], ['work1', 'Open workspace'], ['office1', 'Reception in stone and timber'], ['living0', 'Living room renovation'], ['living2', 'Light, neutral lounge'], ['office3', 'Double-height lobby']],
  },
  {
    file: 'buildings.html', nav: 'Buildings', title: 'Commercial buildings and hostels',
    img: 'apt1', short: 'Shops, office blocks and hostels, up to 10 floors.',
    lead: 'We build multi-storey commercial buildings up to 10 floors, including office blocks, shops and hostels.',
    scopeTitle: 'What we take on',
    scope: [
      ['Office blocks', 'Office floors built as a finished building, or as a shell ready for tenants.'],
      ['Shops and showrooms', 'Street-level retail with parking, storage and offices above.'],
      ['Hostels', 'Rooms, shared bathrooms, dining and common areas, planned around how many people will live there.'],
      ['Mixed-use buildings', 'Shops below with offices or flats above, with separate access for each.'],
    ],
    gallery: [['hostel2', 'Shared room with fitted lighting'], ['work1', 'Open office floor'], ['workers3', 'Steel fixing for columns'], ['hostel4', 'Hostel room with study desk']],
  },
  {
    file: 'mosques.html', nav: 'Mosques', title: 'Mosques',
    img: 'mosque0', short: 'Prayer halls, domes and minarets for communities across the city.',
    lead: 'We have built many mosques in and around Hyderabad. Each one is shaped by its community: how many people pray there, how the plot faces and how the building may need to grow.',
    scopeTitle: 'What a mosque project covers',
    scope: [
      ['Prayer halls', 'Wide, open halls set out to the qibla, with clear rows, daylight and good airflow.'],
      ['Domes and minarets', 'Structural work and finishing for the parts of the building people see first.'],
      ['Washing areas', 'Wudu areas with proper drainage, non-slip floors and steady water supply.'],
      ['Extensions and repairs', 'Added floors, larger halls and renovation, planned around prayer times where possible.'],
    ],
    note: 'These photos show mosques built by others, to illustrate the style of work.',
    gallery: [['mosque1', 'Neighbourhood mosque'], ['mosque3', 'Carpeted prayer hall and chandelier'], ['mosque2', 'Arcade beside a courtyard'], ['mosque4', 'Dome and minarets']],
  },
  {
    file: 'farmhouses.html', nav: 'Farmhouses', title: 'Farmhouses',
    img: 'farm0', short: 'Weekend homes and family retreats on open land.',
    lead: 'A farmhouse has to work with its land: the shade, the slope, the water and the road in. We build the house and the grounds around it as one job.',
    scopeTitle: 'What a farmhouse project covers',
    scope: [
      ['The house', 'Single or double storey, with verandahs, courtyards and wide openings where the site allows.'],
      ['Water and power', 'Borewell connection, storage, drainage and electrical supply for a plot away from city lines.'],
      ['Boundary and access', 'Compound wall, gate, driveway and parking.'],
      ['Grounds', 'Lawns, planting beds, paved seating and outdoor lighting.'],
    ],
    gallery: [['villa1', 'Upper floor above the garden'], ['farm1', 'Tiled roof and lawn'], ['living1', 'Living room opening to the garden'], ['living3', 'Family lounge']],
  },
];

const alt = {
  mosque0: 'White mosque with a central dome and two minarets', mosque1: 'Small mosque with green domes among palm trees', mosque2: 'Row of arches and columns beside a garden',
  mosque3: 'Prayer hall with a patterned carpet and large chandelier', mosque4: 'Mosque with a green dome and white minarets',
  block0: 'White apartment block with recessed balconies', block1: 'Brick mid-rise apartments with balconies', work0: 'Meeting room with a long table and glass walls',
  work1: 'Open-plan office with rows of desks', work2: 'Private office with wood panelling', kitchen0: 'Kitchen with an island and lit cabinets', kitchen1: 'Dark kitchen with a dining table',
  bath0: 'Bathroom with a lit mirror and stone wall', villa0: 'Two-storey house lit up at dusk', villa1: 'Modern house among palm trees', villa2: 'White two-storey house with a lawn',
  plots0: 'Aerial view of a plotted layout with new roads', plots1: 'New roads and marked plots from above', plots2: 'Aerial view of open land along a road', plans0: 'Hand resting on building plans',
  site0: 'Mid-rise concrete building under construction with scaffolding', site2: 'Workers on a building frame at sunset',
  site5: 'Multi-storey concrete frame under construction', apt0: 'White multi-storey residential building',
  apt1: 'Tall residential tower', apt3: 'Residential blocks seen from above', hostel1: 'Room with timber bunk beds',
  hostel2: 'Shared room with a row of made beds', hostel4: 'Hostel room with bunk bed and desk', farm0: 'White farmhouse with a tiled roof at dusk',
  farm1: 'House with a tiled roof beside a lawn', farm2: 'House front covered in greenery', living0: 'Living room with grey sofa and wooden tables',
  living1: 'Living room with tall windows and a fireplace', living2: 'Cream living room with round mirrors', living3: 'White living room with large windows',
  living4: 'Yellow armchair beside a floor lamp', office0: 'Open office with a long meeting table', office1: 'Reception desk with marble and timber panelling',
  office2: 'Office corridor with glass partitions', office3: 'Double-height lobby with stone floor', workers0: 'Site team standing beside a large foundation',
  workers2: 'Workers fixing reinforcement on a slab', workers3: 'Workers tying steel columns', workers4: 'Workers on a concrete slab',
  workers5: 'Worker on an unfinished concrete floor', hyd2: 'Glass towers and a flyover in Hyderabad',
};

const pic = (id, sizes = '100vw', eager = false) =>
  `<img src="images/${id}-1600.webp" srcset="images/${id}-800.webp 800w, images/${id}-1600.webp 1600w" sizes="${sizes}" width="1600" height="1066" alt="${alt[id]}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

const art = c => `<path d="M9 45A27 27 0 0 1 47 11" fill="none" stroke="#c4964a" stroke-width="2" stroke-linecap="round"/><g fill="${c}"><rect x="14" y="21" width="26" height="4.5" rx="2.2"/><circle cx="16.8" cy="26" r="2.8"/><circle cx="37.2" cy="26" r="2.8"/><path d="M19.5 27.500h4V50h-4zM25 27.500h4V49h-4zM30.500 27.500h4V49h-4zM43 16l12-5v40l-12-2z"/></g><path d="M46.500 20h5v3h-5zM46.500 27h5v3h-5zM46.500 34h5v3h-5zM46.500 41h5v3h-5zM3 58Q32 43 61 58Q32 50 3 58z" fill="#c4964a"/>`;
const mark = `<svg viewBox="0 0 64 64" aria-hidden="true">${art('currentColor')}</svg>`;
const lockup = `${mark}<span class="word">Landmark<small>Constructions</small></span>`;
fs.writeFileSync('assets/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -4 76 76"><rect x="-6" y="-4" width="76" height="76" rx="10" fill="#06213f"/>${art('#fff')}</svg>\n`);
const nav = [['projects.html', 'Projects'], ...categories.map(c => [c.file, c.nav]), ['journey.html', 'Our journey'], ['ventures.html', 'Our group'], ['about.html', 'About']];

const page = (file, title, desc, body) => {
  const path = file === 'index.html' ? '/' : '/' + file;
  const links = nav.map(([h, t]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  fs.writeFileSync(file, `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${site.url}${path}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}/images/og.jpg">
<meta name="theme-color" content="#06213f">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Marcellus&family=Archivo:wdth,wght@100..125,400..700&display=swap">
<link rel="stylesheet" href="${asset('assets/style.css')}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="index.html">${lockup}</a>
<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${links}<a class="btn" href="contact.html"${file === 'contact.html' ? ' aria-current="page"' : ''}>Contact us</a></nav>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap">
<div><a class="brand" href="index.html">${lockup}</a><p>Building in Hyderabad for more than 35 years.</p></div>
<nav aria-label="Footer">${links}<a href="contact.html">Contact</a></nav>
<div><p>Sister companies<br><a href="https://lemoraglobal.com/">Lemora Global</a><br><a href="https://landmarkitstaffing.com/">LandmarkIT</a></p><p>${site.address || 'Banjara Hills, Hyderabad, Telangana'}</p></div>
<p class="fine">Photographs on this site illustrate the types of work we do and are not pictures of specific completed projects.</p>
</div></footer>
<script src="${asset('assets/site.js')}" defer></script>${file === 'index.html' ? `\n<script src="${asset('assets/hero.js')}" defer></script>` : ''}
</body>
</html>
`);
};

const cta = `<section class="cta"><div class="wrap"><h2>Have a site or a space in mind?</h2><p>Tell us where it is, how big it is and what you want built.</p><a class="btn" href="contact.html">Contact us</a></div></section>`;
const tiles = list => `<div class="tiles">${list.map(c => `<a class="tile" href="${c.file}">${pic(c.img, '(max-width:700px) 100vw, 50vw')}<span><strong>${c.title}</strong>${c.short}</span></a>`).join('')}</div>`;
const floors = Array.from({ length: 10 }, (_, i) => `<g style="--i:${i}"><rect x="20" y="${380 - i * 38}" width="200" height="34"/>${[0, 1, 2, 3, 4].map(n => `<rect class="win" x="${32 + n * 37}" y="${388 - i * 38}" width="26" height="18"/>`).join('')}<text x="236" y="${402 - i * 38}">${i + 1}</text></g>`).join('');
const care = `<section class="care"><div class="wrap"><div class="intro"><h2>How we make sure you’re happy with the work</h2><p>A building is a big decision. This is how we look after you from the first visit to handover.</p></div><dl>${[
  ['We listen first', 'We start with how you will use the building, your budget and your dates. The plan follows from that.'],
  ['You approve the plan', 'You see the scope, the materials and the estimate before work begins.'],
  ['You stay informed', 'We share progress and site photos as the work moves from one stage to the next.'],
  ['No surprise changes', 'If something needs to change, we explain why and what it costs, and wait for your approval.'],
  ['We check every stage', 'The structure, the services and the finishes are each checked before the next stage starts.'],
  ['We finish the list', 'At handover we walk through the building together, write down anything that isn’t right and put it right.'],
].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>`;
const steps = `<ol><li><strong>Site visit</strong>We look at the land or the space and talk through what you want.</li><li><strong>Plan and estimate</strong>You get a scope of work and an estimate to review before anything starts.</li><li><strong>Construction</strong>Structure first, then services, then finishes.</li><li><strong>Handover</strong>We walk through the finished work with you and note anything left to fix.</li></ol>`;
const quotes = testimonials.length ? `<section class="wrap block"><h2>What our clients say</h2><div class="quotes">${testimonials.map(t => `<figure><blockquote>${t.quote}</blockquote><figcaption><strong>${t.name}</strong>${t.project}</figcaption></figure>`).join('')}</div></section>` : '';

page('index.html', 'Landmark Constructions | Builders in Hyderabad', 'Construction, commercial interiors and renovation in Hyderabad. 35+ years in business and 100+ projects, including houses, apartments, plotting ventures, offices and interiors.', `
<section class="hero anim"><canvas id="build" role="img" aria-label="Animation of an apartment building in Hyderabad going up floor by floor"></canvas><noscript>${pic('site0', '100vw', true)}</noscript><div class="wrap"><h1>We build Hyderabad, from the plot up.</h1><p>Houses, apartments, plotting ventures, offices and interiors. More than 35 years in the business.</p><div class="acts"><a class="btn" href="contact.html#planner">Plan your project</a><a class="btn ghost" href="projects.html">See what we build</a></div></div><button class="pause" type="button">Pause animation</button></section>
<section class="wrap block"><div class="intro"><h2>From open land to finished rooms</h2><p>Landmark Constructions works across the whole job: preparing the land, raising the structure and finishing the interiors.</p></div>${tiles(categories)}</section>
<section class="record"><div class="wrap">
<svg class="tower" viewBox="0 0 270 430" role="img" aria-label="Drawing of a ten-floor building">${floors}<path d="M0 418h270" stroke="currentColor" stroke-width="3"/></svg>
<div><h2>Three and a half decades of building</h2><dl><div><dt>35+ years</dt><dd>in the construction business</dd></div><div><dt>100+ projects</dt><dd>completed</dd></div><div><dt>10 floors</dt><dd>our tallest buildings</dd></div></dl></div>
</div></section>
<section class="wrap block split"><div><h2>Where we work</h2><p>Our office is in Banjara Hills. We build homes, offices and commercial buildings across the city, and take on plotting ventures and interior work.</p><ul class="areas">${areas.map(a => `<li>${a}</li>`).join('')}</ul></div>${pic('hyd2', '(max-width:800px) 100vw, 50vw')}</section>
<section class="wrap block scope flush"><div><h2>Simple from the first call</h2><p class="note">You always know which stage your project is at and what comes next.</p><a class="btn" href="contact.html#planner">Plan your project</a></div>${steps}</section>
${care}${quotes}${cta}`);

page('projects.html', 'Projects | Landmark Constructions', 'The kinds of projects Landmark Constructions builds in Hyderabad: houses, apartments, plotting ventures, offices, interiors, commercial buildings, mosques and farmhouses.', `
<section class="wrap head"><h1>What we build</h1><p>We have completed more than 100 projects around Hyderabad. They fall into six kinds of work.</p></section>
<section class="wrap block flush">${tiles(categories)}</section>${cta}`);

for (const c of categories) page(c.file, `${c.title} | Landmark Constructions`, c.lead.split('. ')[0].replace(/\.$/, '') + '. Landmark Constructions, Hyderabad.', `
<section class="wrap head"><h1>${c.title}</h1><p>${c.lead}</p></section>
<div class="banner">${pic(c.img, '100vw', true)}</div>
<section class="wrap block scope"><h2>${c.scopeTitle}</h2><dl>${c.scope.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section class="wrap block flush"><h2>The kind of work we do</h2><p class="note">${c.note || 'Representative photos, not specific completed projects.'}</p><div class="gallery">${c.gallery.map(([i, t]) => `<figure>${pic(i, '(max-width:700px) 100vw, 50vw')}<figcaption>${t}</figcaption></figure>`).join('')}</div></section>
<section class="wrap block flush"><h2>Other work</h2><ul class="more">${categories.filter(o => o !== c).map(o => `<li><a href="${o.file}">${o.title}</a></li>`).join('')}</ul></section>${cta}`);

page('about.html', 'About | Landmark Constructions', 'Landmark Constructions has been building in Hyderabad for more than 35 years, from its office in Banjara Hills.', `
<section class="wrap head"><h1>More than 35 years on Hyderabad’s building sites</h1><p>Landmark Constructions is based in Banjara Hills. We have completed more than 100 projects, from interior renovations to buildings of 10 floors.</p></section>
<div class="banner">${pic('workers3', '100vw', true)}</div>
<section class="wrap block scope"><h2>Who leads the company</h2><div class="leader"><p class="who">${site.ceo}</p><p>Founder and CEO</p><p>${site.ceo} started the business more than 35 years ago. Under the same leadership it has completed over 100 projects in Hyderabad and grown into <a href="ventures.html">two staffing companies</a>.</p><p><a href="journey.html">Read the full journey</a></p></div></section>
<section class="wrap block scope flush"><h2>How a project runs</h2>${steps}</section>
<section class="wrap block split flush"><div><h2>One company for the whole job</h2><p>Land development, structure and interiors usually mean three contractors. We do all three, so there is one team to call.</p><ul class="areas">${areas.map(a => `<li>${a}</li>`).join('')}</ul></div>${pic('site2', '(max-width:800px) 100vw, 50vw')}</section>${care}${cta}`);

const journey = [
  ['1989', 'A degree in civil engineering', `${site.ceo} graduates as a civil engineer.`, 'plans0'],
  ['The first sites', 'Learning on multi-storey projects', 'The first work is assisting on multi-storey buildings: seeing how a structure is planned, poured and finished, one floor at a time.', 'workers4'],
  ['1990', 'Starting the business', `${site.ceo} starts a construction business in Hyderabad. It is the beginning of Landmark Constructions.`, 'site0'],
  ['Homes for families', 'Houses and apartments', 'Residential work becomes a steady part of the business: individual houses for families, and apartment buildings with several floors of homes. <a href="homes.html">See our residential work</a>.', 'villa2'],
  ['Across the city', 'Building mosques', 'The company builds many mosques in and around Hyderabad. They bring wide prayer halls, domes and minarets, and a whole community that will use the finished building. <a href="mosques.html">See our mosque work</a>.', 'mosque2'],
  ['From open land', 'Plotting ventures', 'The company moves a step earlier in the process, turning open land into laid-out ventures with roads, drainage and marked plots. <a href="plotting.html">See our plotting work</a>.', 'plots0'],
  ['Going west', 'Offices, interiors and taller buildings', 'As HITEC City and Gachibowli grow, so does the work there: office interiors, renovations, commercial buildings and hostels, up to 10 floors.', 'work0'],
  ['New ventures', 'From building sites to building teams', 'Every building depends on finding the right people. The business carries that into staffing, with <a href="https://landmarkitstaffing.com/">LandmarkIT</a> and <a href="https://lemoraglobal.com/">Lemora Global</a>.', 'work1'],
  ['Today', '100+ projects completed', 'After more than 35 years, the company still works from Banjara Hills and still builds floor by floor.', 'hyd2'],
];
page('journey.html', 'Our journey | Landmark Constructions', 'How civil engineer ' + site.ceo + ' started Landmark Constructions in Hyderabad, and how it grew from multi-storey buildings to homes, plotting ventures, interiors and staffing.', `
<section class="wrap head"><h1>One engineer, one city, 100+ projects</h1><p>How Landmark Constructions began, what it builds and why it grew into new businesses.</p></section>
<ol class="wrap block flush journey">${journey.map(([w, h, t, i]) => `<li><p class="when">${w}</p><div><h2>${h}</h2><p>${t}</p></div>${i ? pic(i, '(max-width:800px) 100vw, 40vw') : ''}</li>`).join('')}</ol>
<section class="record deliver"><div class="wrap"><h2>What we deliver</h2><dl><div><dt>One team</dt><dd>for land, structure and interiors</dd></div><div><dt>A clear plan</dt><dd>with an estimate you review before work starts</dd></div><div><dt>A proper handover</dt><dd>walking through the finished work together</dd></div></dl></div></section>${cta}`);

page('ventures.html', 'Our ventures | Landmark Constructions', 'Landmark Constructions and its sister companies: LandmarkIT in IT staffing and software, and Lemora Global in staffing and workforce solutions.', `
<section class="wrap head"><h1>From building sites to building teams</h1><p>Landmark began in construction. Over the years the business has grown into IT staffing and wider workforce hiring, through two sister companies.</p></section>
<section class="wrap block flush ventures">
<article><div class="vlogo"><img src="images/landmarkit-logo.png" alt="LandmarkIT" loading="lazy"></div><h2>LandmarkIT</h2><p>IT staffing and software development. LandmarkIT helps companies hire for cloud, cybersecurity, DevOps, QA and data roles, serving clients across the United States with support from Hyderabad.</p><a class="btn" href="https://landmarkitstaffing.com/">Visit landmarkitstaffing.com</a></article>
<article><div class="vlogo dark"><img src="images/lemora-logo.png" alt="Lemora Global" loading="lazy"></div><h2>Lemora Global</h2><p>Staffing and workforce solutions. Lemora Global recruits for healthcare, administrative, logistics, manufacturing and business support roles, on permanent and contract terms.</p><a class="btn" href="https://lemoraglobal.com/">Visit lemoraglobal.com</a></article>
</section>${cta}`);

const opts = (name, list) => list.map(o => `<label><input type="radio" name="${name}" value="${o}" required><span>${o}</span></label>`).join('');
const planner = `<section class="planner"><div class="wrap"><div><h2>Plan your project</h2><p>Answer a few questions and we’ll turn them into a clear message you can send us. Nothing is sent or stored until you choose to send it.</p></div>
<form id="planner" data-wa="${site.whatsapp}" data-email="${site.email}">
<fieldset><legend>What do you need?</legend><div class="opts">${opts('Work', ['Independent house', 'Apartments', 'Plotting venture', 'Office or interiors', 'Commercial building', 'Hostel', 'Mosque', 'Farmhouse', 'Something else'])}</div></fieldset>
<fieldset><legend>When would you like to start?</legend><div class="opts">${opts('Start', ['As soon as possible', 'Within 3 months', 'Later', 'Just exploring'])}</div></fieldset>
<div class="fields"><label>Location<input name="Location" autocomplete="off" required placeholder="For example, Gachibowli"></label><label>Approximate size<input name="Size" autocomplete="off" placeholder="For example, 300 sq yards"></label><label>Your name<input name="Name" autocomplete="name" required></label><label>Your phone<input name="Phone" type="tel" autocomplete="tel" required></label></div>
<button class="btn">Prepare my message</button>
<div id="result" hidden><h3 tabindex="-1">Your message is ready</h3><pre></pre><div class="acts"></div><p role="status"></p></div>
</form></div></section>`;
const todo = t => `<span class="todo">${t} to be added</span>`;
page('contact.html', 'Contact | Landmark Constructions', 'Contact Landmark Constructions in Banjara Hills, Hyderabad, about a construction, renovation or plotting project.', `
<section class="wrap head"><h1>Tell us about your project</h1><p>We work across Banjara Hills, HITEC City, Gachibowli and Kondapur.</p></section>
<section class="wrap block flush split top-align"><dl class="contact">
<div><dt>Phone</dt><dd>${site.phone ? `<a href="tel:${site.phone.replace(/\s/g, '')}">${site.phone}</a>` : todo('Phone number')}</dd></div>
${site.whatsapp ? `<div><dt>WhatsApp</dt><dd><a href="https://wa.me/${site.whatsapp}">Message us on WhatsApp</a></dd></div>` : ''}
<div><dt>Email</dt><dd>${site.email ? `<a href="mailto:${site.email}">${site.email}</a>` : todo('Email address')}</dd></div>
<div><dt>Office</dt><dd>${site.address}<br><a class="map" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(site.address)}">Open in Google Maps</a></dd></div></dl>
<div class="ready"><h2>Helpful to have ready</h2><ul><li>Where the site or space is</li><li>Plot size or floor area</li><li>What you want built or changed</li><li>When you would like to start</li><li>Drawings or photos, if you have them</li></ul></div></section>${planner}`);

page('404.html', 'Page not found | Landmark Constructions', 'This page could not be found.', `<section class="wrap head"><h1>We can’t find that page</h1><p>It may have moved. The home page is a good place to start again.</p><a class="btn" href="/">Go to the home page</a></section>`);
console.log('Built', fs.readdirSync('.').filter(f => f.endsWith('.html')).length, 'pages');
