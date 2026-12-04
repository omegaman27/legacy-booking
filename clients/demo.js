// Settings for one landscaper's booking page.
// Copy this file for each new client (e.g. clients/greenleaf.js), change the values,
// and add a matching row on the Clients tab (same id).
// Their page link: https://omegaman27.github.io/bookings/?c=demo
var CLIENT = {
  id: 'demo',                                   // must match ClientID on the Clients tab
  businessName: 'Demo Landscaping',
  phone: '(555) 555-0100',
  area: 'Wauconda, Lake Zurich and Island Lake', // towns you serve, shown on the page
  headline: 'Holiday lights and snow removal, booked in 60 seconds',
  intro: 'Local, insured crew. Tell us what you need and we\u2019ll call you back fast with a price.',
  color: '#166534',                             // main brand color (dark green works well)
  logo: '',                                     // optional: an image file in this repo, e.g. 'clients/demo-logo.png'
  services: [
    { name: 'Christmas light takedown', note: 'Down, sorted and boxed. January dates available.' },
    { name: 'Christmas light install', note: 'Roofline, bushes and trees. Limited December dates.' },
    { name: 'Gutter cleaning', note: 'Before the hard freeze.' },
    { name: 'Snow removal', note: 'Seasonal driveway contracts or per storm.' }
  ],
  trust: ['Locally owned', 'Fully insured', 'Fast call-back']
};
