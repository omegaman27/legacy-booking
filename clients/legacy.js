// Legacy Landscapes: spring project request page (free pilot tool)
// Page link: https://omegaman27.github.io/bookings/?c=legacy
// Matching row on the Clients tab: ClientID = legacy
var CLIENT = {
  id: 'legacy',
  businessName: 'Legacy Landscapes',
  phone: '(224) 944-4027',
  area: 'Lake County and the North Shore: Antioch, Gurnee, Libertyville, Lake Forest, Highland Park, Winnetka and nearby',
  headline: 'Plan your spring patio, wall or outdoor kitchen now',
  intro: 'Spring schedules fill up over the winter. Tell us about your project and we’ll set up a free design consultation.',
  color: '#1E4D2B',          // deep green; change to match Legacy's logo
  logo: '',
  trust: ['Google 5-star rated', 'Free consultations', 'Built for North Shore winters'],

  servicesTitle: 'What are you planning?',
  services: [
    { name: 'Paver patio', note: 'Patios, seating areas and outdoor living spaces' },
    { name: 'Retaining wall', note: 'Slopes, terraces and raised beds, built to last' },
    { name: 'Outdoor kitchen', note: 'Grill islands, counters and entertaining areas' },
    { name: 'Fire pit or fireplace', note: 'Gas or wood, built into your patio or standalone' },
    { name: 'Walkway or stone steps', note: 'Front entries, garden paths and steps' },
    { name: 'Landscape design and planting', note: 'New beds, trees, shrubs and full designs' },
    { name: 'Landscape renovation', note: 'Clear out the old, redesign beds, fresh mulch and stone' },
    { name: 'Spring cleanup and property care', note: 'Cleanups, pruning, mulch and ongoing maintenance' },
    { name: 'Something else', note: 'Tell us about it below' }
  ],

  questionsTitle: 'About your project',
  questions: [
    { label: 'Budget range', required: true,
      options: ['Under $5,000', '$5,000 to $15,000', '$15,000 to $30,000', '$30,000 to $60,000', '$60,000+', 'Not sure yet'] },
    { label: 'When would you like it done?', required: true,
      options: ['As early as possible in spring', 'Late spring or early summer', 'Summer or fall', 'Just planning for now'] },
    { label: 'Best time for a consultation', required: true,
      options: ['Weekday morning', 'Weekday afternoon', 'Weekday evening (phone call)', 'Saturday'] },
    { label: 'How did you hear about us?', required: false,
      options: ['Google', 'Facebook', 'A neighbor or friend', 'Saw your work or trucks', 'Other'] }
  ],

  dateLabel: 'Earliest consultation date',
  notesPlaceholder: 'e.g., about 400 sq ft paver patio off the back door with a seating wall and fire pit; yard slopes toward the house',
  photosLabel: 'Photos of the area',
  buttonText: 'Request my free consultation',
  fineText: 'Free, no-obligation consultation. Legacy Landscapes will reach out to set up a time.',
  responseTime: 'shortly'
};
