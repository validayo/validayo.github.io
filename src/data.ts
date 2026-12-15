export const github = 'https://github.com/validayo';
export const linkedin = 'https://www.linkedin.com/in/ayodeji-adigun/';
export const projects = [
  {
    title: 'Counterturn',
    summary:
      'I built a simulator to test how booking systems recover from outages. I replay the same failure with different retry delays, then check the predictions against PostgreSQL.',
    stack: 'Python, TypeScript, React, PostgreSQL',
    image: 'timelines',
    width: 1758,
    height: 511,
    alt: 'Side-by-side timelines of the same simulated failure. Attempts cluster on the left and spread across the clock on the right.',
    caption:
      'In this simulation, spacing out retries let all 48 refunds go through. By then, every reservation had expired.',
    path: '/counterturn/',
    external: github + '/counterturn',
    watch: '/counterturn/watch/',
    action: 'Code',
  },
  {
    title: 'Shoot For Arts',
    summary:
      'I built the booking system for my photography business. PostgreSQL checks for overlapping sessions. In Stripe’s sandbox, I verified that a repeated payment notification counted as one deposit.',
    stack: 'React, TypeScript, Supabase, Stripe',
    image: 'schedule',
    width: 1240,
    height: 963,
    alt: 'Shoot For Arts session calendar with available times, a service summary and a retainer estimate.',
    path: '/shoot-for-arts/',
    external: 'https://shootforarts.com/contact/book',
    action: 'Booking flow',
  },
  {
    title: 'Blackhurst Digital Tour',
    summary:
      'I built a map of Toronto’s Black history with Blackhurst Cultural Centre. Visitors can explore in English or French, filter stops and play audio. The editor I built lets staff publish stories and update photos and audio.',
    stack: 'React, TypeScript, Mapbox GL JS, Supabase',
    image: 'blackhurst',
    width: 1106,
    height: 800,
    alt: 'A Different Booklist selected on the Blackhurst tour with a storefront photograph, historical context and audio controls.',
    external: 'https://welcometoblackhurst.ca/tour',
    action: 'Explore the tour',
  },
  {
    title: 'Suits & Struggles',
    summary:
      'I photographed a basketball game, a haircut and a phone call to explore Black masculinity, brotherhood and care. I rebuilt each setting in 3D so visitors can discover the photographs, move through the gallery and watch the film.',
    stack: 'Three.js, React Three Fiber, GSAP, Web Audio',
    image: 'exhibition',
    width: 1360,
    height: 816,
    alt: 'Three men in suits stand on a reconstructed basketball court. The ball is at the shooter’s feet.',
    path: '/suits-and-struggles/',
    external: 'https://suits.shootforarts.com/',
    action: 'Enter the exhibition',
  },
];
export const roles = [
  [
    'Statera',
    'Software Developer',
    'July 2026 to October 2026',
    'Through the Black Founders Network BCAP Talent program, I built a Python prototype that transcribed recorded meetings and let reviewers correct who said what.',
  ],
  [
    'Shoot For Arts',
    'Founder, Developer & Creative Director',
    '2023 to present',
    'I build the booking flow clients use to schedule shoots and the tools I use to organize galleries and track invoices.',
  ],
  [
    'Blackhurst Cultural Centre',
    'Web Developer',
    'July to December 2025',
    'I worked with staff to connect stories, street views and audio to stops on the map. I documented the publishing APIs and release process, then continued contributing to the tour after the role ended.',
  ],
  [
    'Interac Corp',
    'Product Management Intern',
    'July to August 2024',
    'I mapped product workflows and wrote requirements so business and engineering teams could agree on what to build and flag open questions.',
  ],
];
export const additional = [
  [
    'Blackhurst Cultural Centre',
    'Youth Program Coordination & Supervision',
    'July to August 2026',
    'As Summer Youth Assistant, I coordinated activities for the Arts & Culture and Transportation & Technology cohorts. I supervised and mentored young people in both groups.',
  ],
  ['NSBE Ontario Tech University', 'VP of Marketing', 'November 2025 to present'],
  ['First Baptist Church Toronto', 'Lead Livestream Director', 'May 2024 to present'],
  ['Blackhurst Cultural Centre', 'Photography and media', 'February 2024 to April 2025'],
  ['Toronto District School Board', 'Labour Relations Intern', 'July to August 2023'],
];
export const skills = [
  ['Languages', 'Python, TypeScript, JavaScript, C++, Java, SQL, HTML5, CSS3'],
  [
    'Interfaces',
    'React, Next.js, Vite, Tailwind CSS, GSAP, Framer Motion, Mapbox GL JS, Three.js, React Three Fiber, WebGL, Figma',
  ],
  [
    'Backend',
    'Node.js, Express, Django, FastAPI, Deno, Supabase Edge Functions, Stripe, OpenAI API',
  ],
  ['Databases', 'PostgreSQL, Redis, SQLite'],
  ['Scientific computing & analysis', 'NumPy, SciPy, Matplotlib, Plotly'],
  ['Infrastructure', 'Docker, Azure, Cloudflare R2, Git, GitHub Actions, Bash, PowerShell'],
  ['Testing & monitoring', 'Playwright, Vitest, unittest, Hypothesis, Sentry'],
];
export const education = 'Bachelor of Engineering in Software Engineering';
