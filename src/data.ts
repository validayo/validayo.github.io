export const github = 'https://github.com/validayo';
export const linkedin = 'https://www.linkedin.com/in/ayodeji-adigun/';
export const projects = [
  {
    title: 'Counterturn',
    summary:
      'My simulator replays booking and inventory failures from a checkpoint. Running 18 recovery strategies in one worker cut the median wait from 3.53 seconds to 352 milliseconds in a local test.',
    stack: 'Python, TypeScript, React, PostgreSQL',
    image: 'timelines',
    width: 1758,
    height: 511,
    alt: 'Side-by-side timelines of the same simulated failure. Attempts cluster on the left and spread across the clock on the right.',
    caption:
      'Both timelines start from the same checkpoint. Spacing out retries let the service issue 48 refunds, but every reservation had expired.',
    path: '/counterturn/',
    external: github + '/counterturn',
    watch: '/counterturn/watch/',
    action: 'Code',
  },
  {
    title: 'Shoot For Arts',
    summary:
      'I built and deployed the platform I use to run my photography business. It drafts contracts and invoices for my review, manages bookings and reconciles Stripe payments.',
    stack: 'React, TypeScript, PostgreSQL, Supabase, Stripe',
    image: 'schedule',
    width: 1020,
    height: 823,
    alt: 'Document Assistant showing a proposed change to a synthetic agreement. A $5,500 quote splits into a $2,750 retainer and a $2,750 balance.',
    path: '/shoot-for-arts/',
    external: 'https://shootforarts.com/',
    action: 'Visit site',
  },
  {
    title: 'Blackhurst Digital Tour',
    summary:
      'I built this digital tour with Blackhurst Cultural Centre so people can explore Toronto’s Black history from anywhere. Visitors can search and filter 30 historic locations, browse photos and listen to guided narration in English or French.',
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
      'A suit can make someone look like they have everything together, even when nobody knows what they’re carrying. I turned my photographs and short film into a 3D exhibition about Black masculinity, brotherhood and care.',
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
    'A transcript can get the words right and still credit the wrong speaker. Through the Black Founders Network BCAP Talent program, I built a Python prototype that matches speech to speaker turns by timestamp overlap. Reviewers can correct labels in Streamlit without changing the words or timing.',
  ],
  [
    'Shoot For Arts',
    'Independent Full-Stack Developer',
    '2025 to present',
    'I integrated an LLM to extract services, prices and payment terms from a request. My editor flags conflicting amounts for review. After I approve the drafts, one PostgreSQL transaction saves the contract and invoice together.',
  ],
  [
    'Blackhurst Cultural Centre',
    'Web Developer',
    'July to December 2025',
    'I built the interactive map in React and Mapbox and connected the staff editor to location and media APIs. Staff can publish stories, photos and recordings without editing code. In 2026, I added batch loading with a per-stop fallback and refined tablet navigation.',
  ],
  [
    'Interac Corp',
    'Product Management Intern',
    'July to August 2024',
    'I gathered input from business and engineering teams, mapped product workflows and wrote a product requirements document. I also took part in discussions with banking partners.',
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
