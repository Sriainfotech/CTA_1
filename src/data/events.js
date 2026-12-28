export const events = [
  {
    slug: 'bathukamma-sambaralu-2026',
    title: 'CTA Bathukamma Sambaralu 2026',
    img: '/events/24092026130134WhatsAppImage2026-09-21at3.02.45PM.jpeg',
    date: '2026-10-17',
    dateLong: 'Saturday, October 17, 2026',
    time: '1:00 PM – 5:00 PM',
    location: 'Olentangy Berlin Middle School, 2500 Piatt Road, Delaware, OH 43015',
    regUrl: '',
    summary: 'Get ready to celebrate the vibrant festival of flowers “Saddula Bathukamma” with family, friends, joy, music and our beautiful Telangana traditions!',
    highlights: ['Jammi Pooja', 'Prizes for Best Bathukamma', 'DJ & Music', 'Kolatam', 'Vendor Stalls', 'Food Available for Purchase'],
    after: 'May this beautiful festival of flowers bring health, happiness, prosperity and togetherness into your lives! Let’s come together as a community and celebrate Saddula Bathukamma with vibrant colors, traditional attire, music and cherished memories.',
  },
  {
    slug: 'pickleball-2026',
    title: 'CTA Pickleball 2026',
    img: '/events/21092026075737WhatsAppImage2026-09-20at6.48.36PM.jpeg',
    date: '2026-09-26',
    dateLong: 'Saturday, September 26, 2026',
    time: '9:00 AM',
    location: 'NewGen Racquet Club, 6853 Green Meadows Dr, Lewis Center, OH 43035',
    regUrl: 'https://www.zeffy.com/en-US/ticketing/pickleball-tournament-58',
    summary: 'The never-ending entertainment & sports programs from CTA are back! We’re excited to bring you the CTA 2026 Pickleball Tournament for our beloved Columbus community! Are you ready to play? Don’t wait—register now and secure your spot! Let’s make it another amazing CTA event!',
  },
]

export const isPast = (e) => new Date(`${e.date}T23:59:59`) < new Date()
