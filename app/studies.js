export const studies = [
  {
    "slug": "runtiva",
    "name": "Runtiva",
    "title": "From a contest lobby to a live leaderboard",
    "role": "Lead UI/UX · BigTapp Analytics",
    "date": "Oct 2024 – present · BigTapp",
    "intro": "I led mobile, web and operations design for a US fantasy sports product. Players need to understand what they are entering before they commit a lineup.",
    "context": "Players can enter an open contest or follow an invitation into a private group. The destination has to match the invitation.",
    "challenge": "A player can finish selecting a team just as a contest closes. A generic error leaves them unsure whether they entered.",
    "process": "I designed contest discovery, team creation, verification and live standings with product and engineering teams. Reusable components carried those decisions across sports.",
    "evidence": "The App Store screens show contest cards, league chat, a shareable pool invitation and weekly standings. Each answers a different question about participation.",
    "insight": "A shared link should keep the pool name visible through sign-in so a player can verify the destination.",
    "flow": [
      "Find a contest",
      "Check format and deadline",
      "Build a lineup",
      "Confirm entry",
      "Follow standings"
    ],
    "feature": "Entry receipt",
    "priority": "Show the contest name and entry state before routing to standings.",
    "recovery": "If entry closes, preserve the team for review and offer another eligible contest.",
    "test": "A friend has invited you to a pool. Find out whether you joined and which week is active.",
    "alternative": "A single feed mixing open contests with active entries",
    "direction": "Separate discovery from active entries, at the cost of an extra navigation choice.",
    "measure": "successful joins from invitations",
    "ref": "draft",
    "image": "runtiva",
    "url": "https://runtiva.com/",
    "color": "#a7dfcf"
  },
  {
    "slug": "myinternship",
    "name": "MyInternship",
    "title": "What happens after you apply?",
    "role": "Mobile app & web design",
    "date": "Jan – Jun 2023",
    "intro": "I worked on mobile and web design for students applying to internships in Japan. The focus here is the time between submitting an application and meeting an employer.",
    "context": "A student tracking several companies needs to distinguish a scheduled interview from a result that is still pending.",
    "challenge": "A recent notification may describe an old deadline. Sorting by arrival time can bury tomorrow’s interview.",
    "process": "The design scope spans the website and app. This walkthrough follows an application from discovery to interview scheduling.",
    "evidence": "The public site describes progress tracking, interview schedules and notifications. A status update and an appointment have different timing needs.",
    "insight": "Show the nearest required action alongside the company, even when the application was submitted weeks ago.",
    "flow": [
      "Choose a company",
      "Submit application",
      "Check status",
      "Review interview time"
    ],
    "feature": "Next appointment",
    "priority": "Pair date and time with the company and application stage.",
    "recovery": "When an employer reschedules, replace the old appointment and explain the change.",
    "test": "You applied to three companies. Which interview happens next, and what changed?",
    "alternative": "A chronological notification inbox",
    "direction": "Put upcoming commitments first and retain the full history inside each application.",
    "measure": "correct identification of the next appointment",
    "ref": "status",
    "image": "internship",
    "url": "https://myinternship.jp/en",
    "color": "#c6e9ff"
  },
  {
    "slug": "myresource",
    "name": "MyResource",
    "title": "Starting a search for the right hire",
    "role": "Mobile app & web design",
    "date": "Kenya · Employer platform",
    "intro": "I worked on the employer-facing website and mobile experience. A hiring manager may arrive with one vacancy or a longer-term workforce plan.",
    "context": "The first decision is whether to fill an immediate opening or build a pipeline for later.",
    "challenge": "Both tasks start with finding people. Identical calls to action can send an employer into the wrong onboarding path.",
    "process": "The work covered both platforms. This analysis starts with the website navigation and follows the route toward company registration.",
    "evidence": "The website separates hiring from workforce development and offers company registration. The labels give employers multiple entry points.",
    "insight": "Explain the result of each path before asking for company information.",
    "flow": [
      "Choose hiring goal",
      "Describe a role",
      "Review talent",
      "Request contact"
    ],
    "feature": "Hiring objective",
    "priority": "Use the opening question to choose which information to collect.",
    "recovery": "If registration is pending, keep the draft role and show what the employer can do meanwhile.",
    "test": "Find the route for hiring one graduate this month, then find the route for a future intake.",
    "alternative": "One registration form for every employer",
    "direction": "Ask about hiring intent first. The extra choice makes it possible to shorten the form that follows.",
    "measure": "employers choosing the intended path on the first try",
    "ref": "hire",
    "image": "resource",
    "url": "https://myresource.co.ke/",
    "color": "#ffdbbd"
  },
  {
    "slug": "myuniversity",
    "name": "MyUniversity",
    "title": "Following a student cohort beyond graduation",
    "role": "Mobile app & web design",
    "date": "Dec 2022 – Feb 2023",
    "intro": "I worked on mobile and web design for a Kenyan university platform. Career services staff need to understand what happens as students move into employment.",
    "context": "A career officer reviewing a graduating class needs to know which students are included in a reported outcome.",
    "challenge": "An employment figure is hard to interpret when the reporting period or number of responses changes.",
    "process": "This review connects the university website’s alumni and employability topics to a proposed cohort review task.",
    "evidence": "The public site presents career readiness and alumni impact together. A useful report would distinguish current students from graduates.",
    "insight": "A cohort label should stay visible when a staff member moves from an overview into individual outcomes.",
    "flow": [
      "Select cohort",
      "Check response coverage",
      "Review outcomes",
      "Identify follow-ups"
    ],
    "feature": "Cohort selector",
    "priority": "Keep graduation year and response coverage beside every result.",
    "recovery": "If no responses exist, show a missing-data state rather than a zero employment rate.",
    "test": "Compare two graduating classes and explain which class has more missing responses.",
    "alternative": "One institution-wide headline percentage",
    "direction": "Keep the population and reporting period beside the figure, even if that leaves less room for charts.",
    "measure": "correct interpretation of cohort coverage",
    "ref": "role",
    "image": "university",
    "url": "https://myuniversity.co.ke/",
    "color": "#e4ddff"
  },
  {
    "slug": "young-brain",
    "name": "Young Brain",
    "title": "Connecting campus life with career opportunities",
    "role": "Mobile app & web design",
    "date": "Nov 2022 – Jun 2023",
    "intro": "I worked on the website and mobile design for a student platform in Kenya. Students can explore campus activities and prepare to meet employers.",
    "context": "A student may discover a career event before their university has joined the platform.",
    "challenge": "An unavailable university in a sign-up list can look like a dead end, even when independent registration is possible.",
    "process": "The design work spanned mobile and web. This walkthrough focuses on the transition from an event listing into registration.",
    "evidence": "The website explicitly invites students from unconnected universities to join and separates campus activities from career services.",
    "insight": "Keep the invitation visible at the point where someone searches for a university.",
    "flow": [
      "Find an event",
      "Check eligibility",
      "Choose sign-up route",
      "Return to the event"
    ],
    "feature": "Independent registration",
    "priority": "Explain who can join without a connected institution.",
    "recovery": "When a university search returns nothing, offer independent sign-up and retain the event.",
    "test": "Your university is missing. Can you still join and get back to the event you selected?",
    "alternative": "An institution-only sign-up gate",
    "direction": "Offer independent registration alongside institutional access and explain any differences in eligibility.",
    "measure": "students returning to the intended event after sign-up",
    "ref": "role",
    "image": "youngbrain",
    "url": "https://youngbrain.co.ke/",
    "color": "#f8d888"
  }
]
export const references = {
  "draft": [
    "DraftKings",
    "https://support.draftkings.com/dk/en-us/how-do-i-enter-a-fantasy-sports-contest?id=kb_article_view&sysparm_article=KB0010661",
    "Players filter the contest lobby before choosing a contest and building a lineup."
  ],
  "status": [
    "Handshake",
    "https://support.joinhandshake.com/hc/en-us/articles/115000757708-Definitions-Application-Statuses",
    "Applicants can check individual application statuses for jobs and interviews."
  ],
  "hire": [
    "Handshake",
    "https://support.joinhandshake.com/hc/en-us/articles/14851774446615-Invite-Students-to-Apply-to-a-Job-Posting",
    "Employers can source candidates from a job posting and invite them to apply."
  ],
  "role": [
    "Handshake",
    "https://support.joinhandshake.com/hc/en-us/articles/360033943893-About-Job-Roles-EDU-Partners",
    "Career teams use job roles to connect students with relevant opportunities."
  ],
  "power": [
    "Power BI",
    "https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards",
    "A single dashboard combines visual tiles from reports for an overview."
  ],
  "crm": [
    "HubSpot",
    "https://knowledge.hubspot.com/records/work-with-records?content_language=English",
    "The record timeline collects interactions and lets staff filter by activity."
  ],
  "wave": [
    "Wave",
    "https://support.waveapps.com/hc/en-us/articles/4416930325396-Find-an-invoice",
    "Invoice search includes filters for unpaid and overdue items."
  ],
  "home": [
    "Student.com",
    "https://www.student.com/compare",
    "The comparison view puts room type and transit time alongside each property."
  ]
}
