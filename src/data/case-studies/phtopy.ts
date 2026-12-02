import type { CaseStudyData } from '../projects'

// Source: Figma file — Phtopy campus printing app.
export const phtopy: CaseStudyData = {
  overview: {
    role: 'UI/UX Designer',
    platform: 'Mobile app',
    discipline: ['User Research', 'Information Architecture', 'Branding', 'UI Design', 'Usability Testing'],
  },
  sections: [
    {
      id: 'problem',
      title: 'The problem',
      blocks: [
        {
          type: 'p',
          text: 'At Indus University, students go to Siddhi Store for printing. During exams and on assignment submission days the lines are so long that a single printout can take a long time, and students sometimes miss class or deadlines. Shopkeepers struggle too: files arrive over WhatsApp and they have to keep asking for print settings.',
        },
        {
          type: 'quote',
          label: 'Problem statement',
          text: 'Students at Indus University need a convenient way to get their documents printed at Siddhi Store, because long queues, especially during peak academic periods, make it difficult to get printing done on time.',
        },
      ],
    },
    {
      id: 'research',
      title: 'Research',
      blocks: [
        {
          type: 'p',
          text: 'I ran a Google Form survey with 25 students and reviewed four research papers on campus and mobile printing systems.',
        },
        {
          type: 'list',
          title: 'What the survey asked',
          items: [
            'How long do students wait?',
            'What do they print?',
            'Where do they print?',
            'What did they do when they noticed a mistake in a print?',
          ],
        },
        {
          type: 'stats',
          title: 'Key survey findings',
          note: 'From student survey (25 respondents)',
          items: [
            { value: '96%', label: 'felt overwhelmed by overcrowded print shops' },
            { value: '88%', label: 'reported a problem related to the print shop being closed' },
            { value: '68%', label: 'had experienced receiving a print with a mistake' },
            { value: '48%', label: 'waited more than 10 minutes for printing' },
            { value: '8%', label: 'had paid extra to get a printing mistake corrected' },
          ],
        },
        {
          type: 'list',
          title: 'Themes that came up',
          items: [
            'Most students use the college print shop',
            'Print shops are overcrowded',
            'Waits of 10+ minutes for a single print',
            'The shop is sometimes closed',
            'Prints with mistakes, and paying extra for another print',
          ],
        },
        {
          type: 'list',
          title: 'What students did when a print had a mistake',
          items: [
            'Asked the shopkeeper for a reprint',
            'Pointed out the incorrect print and waited in the queue again',
            'Checked the pages to spot the issue, or asked a friend',
            'Went to another shop, or printed early and came back',
            'Missed class to wait',
          ],
        },
        {
          type: 'cards',
          title: 'Secondary research',
          cols: 3,
          items: [
            {
              title: 'Queues cost class time',
              text: 'Students waste time in long queues near the end of the semester and can miss classes or attendance. One paper proposes an Android app to find nearby shops, check per-page prices, upload PDFs, see the expected ready time, pay online and collect or get delivery.',
            },
            {
              title: 'Online campus printing',
              text: 'Campus printing can be slow and inefficient. An online printing system can manage users, uploaded files, orders, copies, colour settings, payments and bills, and help shops manage their work.',
            },
            {
              title: 'Common print errors',
              text: 'Frequent mistakes are colours that differ from the screen, blurry images, wrong margins, file-preparation errors, missing fonts and not checking the final proof.',
            },
          ],
        },
      ],
    },
    {
      id: 'insights',
      title: 'Insights and how might we',
      blocks: [
        {
          type: 'cards',
          title: 'Key insights',
          items: [
            { title: 'Dependence on the college shop', text: 'Most students rely on the college print shop, so shop availability and service speed matter a lot.' },
            { title: 'Long queues waste time', text: "During busy academic periods, crowded shops and long waits can disrupt students' schedules and even make them miss classes." },
            { title: 'Files should arrive in advance', text: 'Students should be able to upload documents and choose print settings before reaching the shop, which cuts counter waiting and repeated questions.' },
            { title: 'Mistakes create extra work', text: 'Incorrect printing leads to reprints, wasted paper and extra cost. Common causes are blurry images, wrong margins, colour differences and missing fonts.' },
            { title: 'Students need clear order information', text: 'Prices, shop availability, expected completion time and order status should be visible instead of asked at the counter.' },
          ],
        },
        {
          type: 'list',
          title: 'How might we…',
          items: [
            'Help students get their files and print details ready before visiting the shop?',
            'Reduce the time students spend waiting during busy hours?',
            'Help students know whether the shop is open and how busy it is before visiting?',
            'Make it easier for students to share their documents with the shop before they arrive?',
            'Help students understand printing options, settings and costs before placing an order?',
          ],
        },
      ],
    },
    {
      id: 'people',
      title: 'Personas',
      blocks: [
        {
          type: 'persona',
          name: 'Mehul Gohel',
          role: 'Student, 20 years — Ahmedabad',
          facts: [
            'Monthly allowance: ₹0–5,000',
            'Uses smartphone, laptop and UPI',
            'Interests: gaming, YouTube, music and friends',
          ],
          frustrations: [
            'Long queues at the print shop make him miss classes',
            'Unclear print settings lead to mistakes and extra cost',
            'Hard to know if the shop is open before walking over',
          ],
          goals: [
            'Get documents printed quickly without waiting',
            'Know the cost before placing an order',
            'Track order status without visiting the shop',
          ],
        },
        {
          type: 'persona',
          name: 'Tenmay Kalal',
          role: 'Print shop owner, 35 years — Ahmedabad',
          facts: [
            "Bachelor's degree",
            'Monthly income: ₹25,000–40,000',
            'Uses smartphone, WhatsApp, UPI and a basic computer',
          ],
          frustrations: [
            'Files arrive over WhatsApp with no print settings',
            'Managing many walk-in customers at once is overwhelming',
            'Mistakes waste paper and time for both parties',
          ],
          goals: [
            'Receive files and settings digitally before students arrive',
            'Manage the queue and orders more efficiently',
            'Reduce reprints caused by missing information',
          ],
        },
      ],
    },
    {
      id: 'ideation',
      title: 'Ideation and structure',
      blocks: [
        {
          type: 'list',
          title: 'Feature ideas',
          items: [
            'Token system and live token',
            'Single-side and double-side printing',
            'Multiple paper sizes and paper types',
            'Save print settings',
            'Pickup time selection',
            'Payment options and total amount',
            'Order history and printing status',
            'Shop open or closed and order delay',
            'Estimated print-ready time',
            'Language settings',
          ],
        },
        {
          type: 'cards',
          title: 'Information architecture',
          cols: 2,
          items: [
            { title: 'Home', text: 'Start printing · Active order and pickup token · Queue status and now serving · Shop open or closed' },
            { title: 'Upload and settings', text: 'Upload documents · Documents and page count · Default print settings' },
            { title: 'Notifications', text: 'Printing started · Ready for pickup · Payment done · Payment failure' },
            { title: 'History and profile', text: 'Previous orders · Order details · Payment history · Language: English, Hindi, Gujarati · Help and FAQs' },
          ],
        },
      ],
    },
    {
      id: 'identity',
      title: 'Visual identity',
      blocks: [
        {
          type: 'p',
          text: 'The brand uses a printer-inspired wordmark, with the printer built into the letter "t". The interface is dark with Butter Gold (#F4D779) used only where it matters, set in Manrope on a near-black background (#0A0A0A).',
        },
        {
          type: 'palette',
          colors: [
            { name: 'Butter Gold', hex: '#F4D779' },
            { name: 'Background', hex: '#0A0A0A' },
            { name: 'Cards and inputs', hex: '#171717' },
            { name: 'Headings and text', hex: '#F2F3F7' },
          ],
        },
        {
          type: 'list',
          title: 'Brand guidelines',
          items: [
            'Use Butter Gold only for important actions and selected states',
            'Keep text contrast high and readable',
            'Use dark surfaces for cards and input fields',
            'Keep a consistent 12px corner radius',
            'Keep touch targets at least 44×44px',
            'Avoid unnecessary gradients, neon effects and clutter',
          ],
        },
      ],
    },
    {
      id: 'wireframes',
      title: 'Low-fidelity wireframes',
      blocks: [
        {
          type: 'p',
          text: 'Initial low-fidelity wireframes exploring the core workflow: home screen upload, notifications and live order updates, order history status, and user shop preferences.',
        },
        {
          type: 'screens',
          label: 'Low-fidelity wireframes',
          items: [
            { src: '/projects/phtopy/wire-01-home.jpg', alt: 'Low-fidelity wireframe: Home screen with file upload and token status' },
            { src: '/projects/phtopy/wire-02-alerts.jpg', alt: 'Low-fidelity wireframe: Notifications & order queue updates' },
            { src: '/projects/phtopy/wire-03-history.jpg', alt: 'Low-fidelity wireframe: Order history and tracking status' },
            { src: '/projects/phtopy/wire-04-settings.jpg', alt: 'Low-fidelity wireframe: Shop settings & preferences' },
          ],
          captions: ['Home Wireframe', 'Alerts Wireframe', 'Order History Wireframe', 'Settings Wireframe'],
        },
      ],
    },
    {
      id: 'final-ui',
      title: 'Final UI & design decisions',
      blocks: [
        {
          type: 'p',
          text: 'The refined interface uses a dark surface (#0A0A0A) with Butter Gold (#F4D779) reserved for primary actions and active order tokens. Key decisions: placing the live pickup token and shop status directly on Home so students do not have to ask at the counter, separating print preferences into a dedicated Settings tab, and keeping cost estimates visible before payment.',
        },
        {
          type: 'screens',
          label: 'Final UI screens',
          items: [
            { src: '/projects/phtopy/final-01-home.jpg', alt: 'Final UI: Home screen with live token, file upload and print shop status' },
            { src: '/projects/phtopy/final-02-alerts.jpg', alt: 'Final UI: Notifications with payment confirmation, order queue and pickup alerts' },
            { src: '/projects/phtopy/final-03-history.jpg', alt: 'Final UI: Order history with live order tracking and token summary' },
            { src: '/projects/phtopy/final-04-settings.jpg', alt: 'Final UI: Shop & settings with default print preferences and profile' },
          ],
          captions: [
            'Home — Live pickup token & primary print CTA above the fold',
            'Alerts — Separate queue, payment, and ready-for-pickup updates',
            'History — Active token status and past print receipts in one list',
            'Settings — Saved print defaults to speed up repeat orders',
          ],
        },
        {
          type: 'links',
          items: [
            { label: 'Open the live prototype', href: 'https://print-app-kohl.vercel.app/' },
            { label: 'Earlier version', href: 'https://phtopy.vercel.app/' },
          ],
        },
      ],
    },
    {
      id: 'testing',
      title: 'Usability testing & improvements',
      blocks: [
        {
          type: 'p',
          text: 'I tested the earlier version (phtopy.vercel.app) with 5 students. Below are the six issues they ran into and how each one was addressed in the updated Final UI and prototype:',
        },
        {
          type: 'cards',
          title: 'Problems found → Design improvements',
          items: [
            {
              title: '1. Plain, low-contrast UI → Focused visual contrast',
              text: 'Problem: The early UI felt too plain. Improvement: Switched to high-contrast dark surfaces (#0A0A0A / #171717) with clear card borders and spacing.',
            },
            {
              title: '2. Unbalanced colours → Purposeful accent rule',
              text: 'Problem: Colours felt unbalanced across screens. Improvement: Restricted Butter Gold (#F4D779) to primary buttons, active tabs, and selected print options.',
            },
            {
              title: '3. Crowded home layout → Single primary entry point',
              text: 'Problem: Too many options made it unclear where to start. Improvement: Simplified Home around one primary upload/print action and current shop status.',
            },
            {
              title: '4. Confusing navigation → Four clear sections',
              text: 'Problem: Options were hard to find. Improvement: Organised navigation into four distinct destinations: Home, Alerts, History, and Settings.',
            },
            {
              title: '5. Hidden order token → Prominent token card',
              text: 'Problem: The pickup token was poorly placed. Improvement: Surfaced the active pickup token and "now serving" status directly on Home and History.',
            },
            {
              title: '6. Weak hierarchy → Clearer action grouping',
              text: 'Problem: Next steps did not stand out. Improvement: Separated cost estimates, status badges, and primary CTAs using stronger type scale and card grouping.',
            },
          ],
        },
      ],
    },
    {
      id: 'next',
      title: 'Next steps',
      blocks: [
        {
          type: 'list',
          items: [
            'Refine the interface based on the testing feedback',
            'Simplify navigation so the next step is always clear',
            'Test all screens and interactions for usability issues',
            'Add sign-in and registration so each user sees only their own orders and tokens',
            'Connect the app to Firebase for real-time order tracking, file management and payments',
            'Fix identified issues and prepare for final development and handoff',
          ],
        },
      ],
    },
  ],
}
