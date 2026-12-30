// src/data/profile.js: page copy. Facts only (rule 36). Source: docs/CONTENT.md.
export const nav = [['#work', 'Work'], ['#services', 'Services'], ['#automation', 'Automation'], ['#about', 'About'], ['#contact', 'Contact']];

// The two ways into the page, shown in the hero. [link, title, text]
export const paths = [
  ['#services', 'I need work done', 'Brand, print, signage, interiors, web and automation.'],
  ['#about', 'I am hiring', 'Experience, skills and the software I build.'],
];

// Case studies. images: [file in public/work, width, height, caption, optional size factor (below 1 shows it smaller)]
export const cases = [
  { name: 'Dr KA Molefi', text: 'A gynaecology and obstetrics practice, carried from printed flyers to the rooms patients sit in.', tags: 'Print, display boards, interiors',
    images: [
      ['molefi-waiting', 1059, 1200, 'Waiting room'], ['molefi-lounge', 881, 1200, 'Lounge and wall art'],
      ['molefi-print', 555, 765, 'Flyers and folded brochures'], ['molefi-boards', 750, 1200, 'Anatomy display boards'],
      ['molefi-corridor', 900, 1200, 'Corridor'], ['molefi', 768, 1024, 'Reception wall lettering'],
    ] },
  { name: 'AfriTech Solutions', text: 'One brand on the paperwork, the vehicle and the staff shirt.', tags: 'Stationery, vehicle, apparel',
    images: [['afritech-slip', 920, 1050, 'Contractor slip book'], ['afritech-vehicle', 858, 600, 'Vehicle door sign'], ['afritech-shirt', 576, 768, 'Embroidered staff shirt']] },
  { name: 'VSC Mining', text: 'A mining contractor on screen, on paper and at the front desk.', tags: 'Web, print, signage',
    images: [['vsc', 1400, 665, 'Website'], ['vsc-poster', 936, 1200, 'Company poster'], ['vsc-office', 1400, 1050, 'Reception window graphics and signage']] },
  { name: 'Ayana', text: 'Campaign graphics, an event poster and a magazine cover, from 2015 to 2018.', tags: 'Campaigns, posters, editorial',
    images: [['ayana-cover', 516, 753, 'Magazine cover, 2018'], ['ayana-talk', 564, 797, 'Conversation event poster, 2018'], ['ayana-wcw', 514, 453, 'Campaign graphic, 2015', 0.6]] },
  { name: 'Software', text: 'Ubuveil UMS is a desktop management system with compliance document tracking, in progress. iSentinel News is an Android community news app, in beta.', tags: 'Desktop, Android',
    images: [['ums', 802, 850, 'Ubuveil UMS compliance screen, client details blurred'], ['isentinel-alerts', 574, 783, 'iSentinel News alerts screen']] },
];

// [name, description, matching option in the enquiry form]
export const services = [
  ['Brand', 'Logos, company profiles and brand material.', 'Logo and brand'],
  ['Print', 'Flyers, brochures, posters, books, cards and labels.', 'Printing'],
  ['Signage and apparel', 'Shop fronts, receptions, vehicle signs and branded clothing.', 'Signage and apparel'],
  ['Interiors', 'Reception and waiting room design.', 'Interiors'],
  ['Web and apps', 'Websites, WordPress, web, desktop and Android apps.', 'Website or app'],
  ['Automation', 'Agents and workflows that take repeat work off your desk.', 'AI and automation'],
  ['Tenders and compliance', 'Tender documents and compliance packs, ready to submit.', 'Tender and compliance'],
];

export const facts = [['2015', 'Designing since'], ['2017', 'Web design since'], ['5+ yrs', 'Software deployment and support'], ['2023', 'Software Engineering certificate']];

export const skills = [
  ['Design', 'Brand, logo, shop front, reception and interior design, UI/UX, Adobe'],
  ['Build', 'Web, WordPress, Android and Windows apps, APIs, Java, Python, Rust'],
  ['Automate', 'AI agents and workflows'],
  ['Run', 'Deployment, support, training, procurement and compliance'],
];
// [when, title, description]. Add dates only once confirmed against the CV.
export const roles = [
  ['Design from 2015, web from 2017', 'Own design agency', 'Illustration, branding and web design.'],
  ['Over 5 years', 'eLearning deployment and support', 'Intern, deployment technician, then customer support: deployment, troubleshooting, training and online help.'],
  ['Operations', 'Operations management', 'Day to day operations for smaller companies.'],
  ['Accounts and IT', 'VSC Mining', 'Accounts and IT management.'],
  ['Procurement', 'Tenders and compliance', 'Tendering, procurement, tender documents and compliance.'],
  ['2023', 'Certificate in Software Engineering', 'ALX Africa.'],
];
