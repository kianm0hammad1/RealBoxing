/* ==========================================================================
   REAL BOXING — all editable content lives in this file.
   Empty values ('') show a short grey hint on the site. Fill one in and the hint
   disappears. Photos/videos: drop the file named in the registry below into
   /images or /videos and it replaces its placeholder automatically.
   Full instructions: README.md
   ========================================================================== */
(function () {
  'use strict';

  const assets = {};
  const pad = (n) => String(n).padStart(2, '0');
  /* hint = the one line shown on the site while the file is missing.
     instruction/orientation/ratio/minRes/duration = detail for ASSETS-GUIDE.md only (never shown on the site). */
  function add(key, o) { assets[key] = Object.assign({ kind: 'image', essential: true }, o); }

  /* ---------- Home ---------- */
  add('hero-video', { kind: 'video', file: 'real-boxing-training.mp4', page: 'Home', section: 'Hero', playback: 'ambient', fallback: 'hero-photo',
    hint: 'Gym training video goes here.', instruction: 'Cinematic landscape video of REAL BOXING training — Waleed with a fighter, padwork, heavy bag, gym atmosphere.',
    orientation: 'Landscape', ratio: '16:9', minRes: '1920×1080px (MP4 / H.264, under 8 MB, no audio needed)', duration: '10–20 seconds (loops)', alt: 'REAL BOXING training in Dubai' });
  add('hero-photo', { file: 'real-boxing-hero.jpg', page: 'Home', section: 'Hero (photo instead of video)', essential: false,
    hint: 'Wide gym photo goes here.', instruction: 'Cinematic hero photograph of training — only used if there is no hero video.',
    orientation: 'Landscape', ratio: '16:9', minRes: '2400×1350px', alt: 'Boxing training at REAL BOXING in Dubai' });
  add('intro-portrait', { file: 'waleed-intro.jpg', page: 'Home', section: 'Introduction',
    hint: 'Photo of Waleed in the gym goes here.', instruction: 'Photograph of Waleed in the gym, portrait or three-quarter angle.',
    orientation: 'Portrait', ratio: '4:5', minRes: '1200×1500px', alt: 'Coach Waleed in the REAL BOXING gym' });
  add('coach-portrait', { file: 'waleed-portrait.jpg', page: 'Home', section: 'Meet the coach',
    hint: 'Portrait of Waleed goes here.', instruction: 'Large professional portrait of Waleed — confident, authentic, dark cinematic light.',
    orientation: 'Portrait', ratio: '4:5', minRes: '1600×2000px', alt: 'Waleed, boxing coach and founder of REAL BOXING' });

  /* ---------- Fighters ---------- */
  for (let i = 1; i <= 3; i++) {
    const n = pad(i);
    add('fighter-' + n, { file: 'fighter-' + n + '.jpg', page: 'Home + Our Fighters', section: 'Fighter ' + n + ' — card portrait',
      hint: 'Fighter photo goes here.', instruction: 'Fighter portrait or action photo.', orientation: 'Portrait', ratio: '4:5', minRes: '1200×1500px', alt: 'REAL BOXING fighter ' + n });
    add('fighter-' + n + '-hero', { file: 'fighter-' + n + '-hero.jpg', page: 'Fighter profile page', section: 'Fighter ' + n + ' — hero',
      hint: 'Wide photo of the fighter goes here.', instruction: 'Wide hero photo of the fighter with room around the subject.',
      orientation: 'Landscape (wide)', ratio: '21:9', minRes: '2560×1100px', alt: 'REAL BOXING fighter ' + n + ' in training' });
    for (let g = 1; g <= 3; g++) {
      add('fighter-' + n + '-training-' + pad(g), { file: 'fighter-' + n + '-training-' + pad(g) + '.jpg', essential: false, page: 'Fighter profile page', section: 'Fighter ' + n + ' — training photo ' + g,
        hint: 'Training photo goes here.', instruction: 'Training photo — padwork, bag work or gym atmosphere.', orientation: 'Landscape', ratio: '3:2', minRes: '1600×1067px', alt: 'REAL BOXING fighter ' + n + ' training' });
    }
    add('fighter-' + n + '-video', { kind: 'video', file: 'fighter-' + n + '-video.mp4', essential: false, page: 'Fighter profile page', section: 'Fighter ' + n + ' — video', playback: 'controls',
      hint: 'Training or fight clip goes here.', instruction: 'Training or fight-highlight video.', orientation: 'Landscape', ratio: '16:9', minRes: '1920×1080px (MP4 / H.264)', duration: '15–60 seconds', alt: 'Video of REAL BOXING fighter ' + n });
  }

  /* ---------- Services ---------- */
  [
    ['private', 'service-private.jpg', 'Waleed doing padwork with a client.', 'Padwork photo goes here.'],
    ['group', 'service-group.jpg', 'A group boxing session.', 'Group session photo goes here.'],
    ['competitive', 'service-competitive.jpg', 'Waleed coaching a competitive fighter.', 'Photo of Waleed with a fighter goes here.'],
    ['programmes', 'service-programmes.jpg', 'Coach and client working together on technique.', 'Coaching photo goes here.']
  ].forEach(([id, file, instruction, hint]) => add('service-' + id, { file, page: 'Home + Coaching & Pricing', section: 'Service — ' + id,
    hint, instruction, orientation: 'Landscape', ratio: '3:2', minRes: '1600×1067px', alt: 'REAL BOXING coaching — ' + id }));

  /* ---------- Testimonials ---------- */
  for (let i = 1; i <= 3; i++) {
    add('client-' + pad(i), { file: 'client-' + pad(i) + '.jpg', essential: false, page: 'Home + Our Clients', section: 'Testimonial ' + i + ' — client photo',
      hint: 'Client photo.', instruction: 'Client photo — only with the client’s permission.', orientation: 'Square', ratio: '1:1', minRes: '600×600px', alt: 'Client of REAL BOXING' });
  }

  /* ---------- Gallery ---------- */
  const gallery = [
    ['l', 'Padwork photo goes here.'], ['p', 'Heavy bag photo goes here.'], ['v', 'Short gym clip goes here.'],
    ['l', 'Gym atmosphere photo goes here.'], ['p', 'Close-up of hands and wraps goes here.'], ['l', 'Fighter in training goes here.'],
    ['p', 'Coach and fighter photo goes here.'], ['v', 'Short footwork clip goes here.'], ['l', 'Group session photo goes here.']
  ];
  const galleryKeys = []; let vc = 0;
  gallery.forEach(([t, hint], idx) => {
    const n = pad(idx + 1), key = 'gallery-' + n; galleryKeys.push(key);
    if (t === 'v') { vc++; add(key, { kind: 'video', file: 'boxing-gallery-video-' + pad(vc) + '.mp4', essential: false, page: 'Home', section: 'Gallery — item ' + n, playback: 'ambient',
      hint, instruction: 'Short training clip.', orientation: 'Landscape', ratio: '16:9', minRes: '1280×720px (MP4 / H.264)', duration: '5–15 seconds', alt: 'REAL BOXING training clip' }); }
    else if (t === 'p') add(key, { file: 'boxing-gallery-' + n + '.jpg', essential: false, page: 'Home', section: 'Gallery — item ' + n,
      hint, instruction: 'Portrait training photo.', orientation: 'Portrait', ratio: '4:5', minRes: '1200×1500px', alt: 'REAL BOXING training photograph' });
    else add(key, { file: 'boxing-gallery-' + n + '.jpg', essential: false, page: 'Home', section: 'Gallery — item ' + n,
      hint, instruction: 'Landscape training photo.', orientation: 'Landscape', ratio: '3:2', minRes: '1800×1200px', alt: 'REAL BOXING training photograph' });
  });

  /* ---------- About ---------- */
  add('about-hero', { file: 'waleed-hero.jpg', page: 'About Waleed', section: 'Hero', hint: 'Wide photo of Waleed in the gym goes here.',
    instruction: 'Full-width photo of Waleed in the gym, dark cinematic light.', orientation: 'Landscape (wide)', ratio: '21:9', minRes: '2560×1100px', alt: 'Coach Waleed inside the REAL BOXING gym' });
  [
    ['pads', 'waleed-pads.jpg', 'Waleed holding pads goes here.', 'Waleed holding pads for a boxer.', 'Waleed holding pads', '3:2', '1800×1200px', 'Landscape'],
    ['coaching', 'waleed-coaching.jpg', 'Waleed coaching a fighter goes here.', 'Waleed coaching a fighter.', 'Waleed coaching a fighter', '3:2', '1800×1200px', 'Landscape'],
    ['demonstrating', 'waleed-demonstrating.jpg', 'Waleed showing technique goes here.', 'Waleed demonstrating technique.', 'Waleed demonstrating technique', '4:5', '1200×1500px', 'Portrait'],
    ['with-fighters', 'waleed-with-fighters.jpg', 'Waleed with his fighters goes here.', 'Waleed with his competitive fighters.', 'Waleed with his competitive fighters', '4:5', '1200×1500px', 'Portrait'],
    ['gym', 'waleed-gym.jpg', 'Waleed in the gym goes here.', 'Waleed inside the gym.', 'Waleed inside the gym', '4:5', '1200×1500px', 'Portrait']
  ].forEach(([id, file, hint, instruction, alt, ratio, minRes, orientation], i) => add('about-' + id, { file, essential: i < 3, page: 'About Waleed', section: 'Coaching photo ' + (i + 1),
    hint, instruction, orientation, ratio, minRes, alt }));

  /* ---------- Our Fighters ---------- */
  add('fighters-hero', { file: 'fighters-group.jpg', page: 'Our Fighters', section: 'Hero', hint: 'Group photo of the fighters goes here.',
    instruction: 'Group photo of the competitive fighters in the gym or at an event.', orientation: 'Landscape (wide)', ratio: '21:9', minRes: '2560×1100px', alt: 'REAL BOXING competitive fighters together' });
  [
    ['training', 'Training clip goes here.', 'Training footage.', true], ['padwork', 'Padwork clip goes here.', 'Padwork footage.', true],
    ['highlights', 'Fight highlights clip goes here.', 'Fight highlights (with the fighter’s permission).', false],
    ['preparation', 'Fight camp clip goes here.', 'Competition preparation footage.', false],
    ['behind-the-scenes', 'Behind-the-scenes clip goes here.', 'Behind-the-scenes gym footage.', false]
  ].forEach(([id, hint, instruction, ess]) => add('footage-' + id, { kind: 'video', file: 'fighter-footage-' + id + '.mp4', essential: ess, playback: 'controls', page: 'Our Fighters', section: 'Footage — ' + id,
    hint, instruction, orientation: 'Landscape', ratio: '16:9', minRes: '1920×1080px (MP4 / H.264)', duration: '15–60 seconds', alt: 'REAL BOXING footage — ' + id }));

  /* ---------- Our Clients ---------- */
  add('clients-hero', { file: 'clients-group.jpg', page: 'Our Clients', section: 'Hero', hint: 'Group photo of clients training goes here.',
    instruction: 'Group photo of REAL BOXING clients training together.', orientation: 'Landscape (wide)', ratio: '21:9', minRes: '2560×1100px', alt: 'REAL BOXING clients training together' });
  for (let i = 1; i <= 3; i++) add('client-training-' + pad(i), { file: 'client-training-' + pad(i) + '.jpg', page: 'Our Clients', section: 'Client story ' + i,
    hint: 'Photo of the client training goes here.', instruction: 'Approved photo of the client in a real training session.', orientation: 'Portrait', ratio: '4:5', minRes: '1200×1500px', alt: 'REAL BOXING client training' });
  for (let i = 1; i <= 2; i++) add('client-testimonial-' + pad(i), { kind: 'video', file: 'client-testimonial-' + pad(i) + '.mp4', essential: false, playback: 'controls', page: 'Our Clients', section: 'Video review ' + i,
    hint: 'Short client video review goes here.', instruction: 'Client describing their experience at REAL BOXING (needs written permission).', orientation: 'Vertical or landscape', ratio: '16:9', minRes: '1080p (MP4 / H.264)', duration: '20–45 seconds', alt: 'Video review from a REAL BOXING client' });

  /* ======================================================================
     SITE CONFIGURATION
     ====================================================================== */
  window.RB_CONFIG = {

    site: {
      name: 'REAL BOXING',
      tagline: 'Professional Boxing Coaching in Dubai',
      url: 'https://YOUR-DOMAIN.com',           // or run: node tools/set-domain.js https://your-domain
      assetMode: 'auto',                         // 'auto' tries every file; 'manifest' only loads keys listed below
      liveAssets: []
    },

    contact: {
      whatsappNumber: '',      // digits only, with country code, e.g. 9715XXXXXXXX
      whatsappDefaultMessage: 'Hello REAL BOXING, I am interested in finding out more about your coaching services. Could you please provide further information?',
      email: '',
      phoneDisplay: '',        // how the number should look, e.g. +971 5X XXX XXXX
      location: {
        city: 'Dubai', country: 'United Arab Emirates', countryCode: 'AE',
        venueName: '', streetAddress: '',
        mapEmbedUrl: '',       // Google Maps → Share → Embed a map → copy only the src="…" link
        mapLink: ''
      },
      openingHours: ''
    },

    social: {
      brand: { label: '@realboxingdubai', url: 'https://www.instagram.com/realboxingdubai/' },
      coach: { label: '@waleed9', url: 'https://www.instagram.com/waleed9/' }
    },

    booking: { provider: 'whatsapp', externalUrl: '', confirmationNote: 'An enquiry is not a confirmed booking. We will contact you to agree a time.' },
    form: { endpoint: 'https://formspree.io/f/mdaqlvpj' },    // form service URL — see README
    analytics: { provider: '', id: '', plausibleDomain: '' },

    nav: [
      { label: 'Home', href: 'index.html', page: 'home' },
      { label: 'About', href: 'about.html', page: 'about' },
      { label: 'Our Fighters', href: 'fighters.html', page: 'fighters' },
      { label: 'Our Clients', href: 'clients.html', page: 'clients' },
      { label: 'Coaching & Pricing', href: 'coaching.html', page: 'coaching' },
      { label: 'Contact', href: 'contact.html', page: 'contact' }
    ],

    coach: {
      name: 'Waleed',
      fullName: '', shortBio: '', experience: '', background: '', qualifications: '', philosophy: '', achievements: '',
      /* About page story. Fill `text` (blank line = new paragraph). Empty = grey hint. */
      sections: [
        { title: 'Introduction', hint: 'A few lines introducing Waleed.', text: '' },
        { title: 'Boxing background', hint: 'Waleed’s own boxing career.', text: '' },
        { title: 'Coaching journey', hint: 'How he became a coach and started REAL BOXING.', text: '' },
        { title: 'Experience', hint: 'Years coached and who he has worked with.', text: '' },
        { title: 'Coaching philosophy', hint: 'His approach, in his own words.', text: '' },
        { title: 'Developing fighters', hint: 'How he prepares fighters for competition.', text: '' },
        { title: 'Vision for REAL BOXING', hint: 'Where he wants REAL BOXING to go.', text: '' }
      ],
      credentials: [
        { label: 'Boxing background', value: '', hint: 'Amateur or professional career, if any.' },
        { label: 'Qualifications', value: '', hint: 'Certifications he holds.' },
        { label: 'Years coaching', value: '', hint: 'Number of years.' },
        { label: 'Levels coached', value: '', hint: 'Beginners through to fighters.' },
        { label: 'Achievements', value: '', hint: 'Titles or results, verified.' },
        { label: 'Affiliations', value: '', hint: 'Federations or gyms, if any.' }
      ],
      philosophyConfirmed: false,   // not shown on site; for your own tracking
      philosophyThemes: [
        { title: 'Technical fundamentals', text: 'Stance, guard and punching mechanics first.' },
        { title: 'Defensive responsibility', text: 'Defence is trained as seriously as attack.' },
        { title: 'Ring intelligence', text: 'Reading distance, timing and decisions.' },
        { title: 'Footwork and positioning', text: 'Movement creates angles and options.' },
        { title: 'Consistency', text: 'Regular, focused training over time.' },
        { title: 'Individual development', text: 'Coaching shaped around each boxer.' },
        { title: 'Competitive preparation', text: 'Structured and suited to your level.' }
      ]
    },

    /* Fighters — set permissionConfirmed: true once the fighter has approved their details. */
    fighters: [1, 2, 3].map((i) => ({
      id: 'fighter-' + pad(i), assetKey: 'fighter-' + pad(i),
      name: '', category: '', classification: '', division: '', nationality: '', record: '',
      bioShort: '', bio: '', background: '', careerInfo: '',
      highlights: [], competitionHistory: [], social: '', permissionConfirmed: false
    })),

    /* Services — `short` is the one-line description. Empty suited/duration/price/format show hints. */
    services: [
      { id: 'private', title: 'Private Boxing Coaching', assetKey: 'service-private', short: 'One-to-one coaching built around you.', suited: '', duration: '', price: '' },
      { id: 'group', title: 'Group Boxing Training', assetKey: 'service-group', short: 'Coach-led sessions with a technical focus.', suited: '', duration: '', price: '', format: '' },
      { id: 'competitive', title: 'Competitive Boxing Development', assetKey: 'service-competitive', short: 'Development and preparation for the ring.', suited: '', duration: '', price: '', priceIsEnquiry: true },
      { id: 'programmes', title: 'Personalised Training Programmes', assetKey: 'service-programmes', short: 'A personal plan built around your goals.', suited: '', duration: '', price: '' }
    ],

    packages: [
      { id: 'single', name: 'Single Session', price: '', availability: '' },
      { id: 'five', name: '5-Session Package', price: '', availability: '' },
      { id: 'ten', name: '10-Session Package', price: '', availability: '' },
      { id: 'monthly', name: 'Monthly Coaching', price: '', availability: '' },
      { id: 'group', name: 'Group Training Package', price: '', availability: '' }
    ],

    process: [
      { title: 'Enquire', text: 'Message us on WhatsApp or send the form.' },
      { title: 'Talk', text: 'We reply to agree a time that suits you.' },
      { title: 'Confirm', text: 'Your session is booked once a time is agreed.' }
    ],

    clients: {
      categories: [
        { title: 'Beginners', text: 'Start with the fundamentals, at your pace.' },
        { title: 'Experienced recreational boxers', text: 'Sharpen your technique and consistency.' },
        { title: 'Competitive athletes', text: 'Prepare for the ring with a clear plan.' }
      ],
      stories: [1, 2, 3].map((i) => ({ id: 'story-' + pad(i), assetKey: 'client-training-' + pad(i), name: '', level: '', goals: '', story: '', testimonial: '', permissionConfirmed: false })),
      videoTestimonials: ['client-testimonial-01', 'client-testimonial-02']
    },

    /* Real, client-approved reviews only. */
    testimonials: [1, 2, 3].map((i) => ({ id: 't-' + pad(i), assetKey: 'client-' + pad(i), name: '', trainingType: '', text: '', permissionConfirmed: false })),

    gallery: galleryKeys,
    assets: assets
  };
})();
