export const practices = [
  [
    "Corporate & Commercial",
    "We help boards, founders and management teams shape the agreements that govern their business.",
    "From a first shareholder agreement to a change in leadership, we trace who can make a decision, how it will be funded and what the business needs from its commercial partners.",
    "Board governance|Joint ventures|Commercial contracts",
    "board",
  ],
  [
    "Mergers & Acquisitions",
    "We guide buyers, sellers and investors through changes of ownership.",
    "We work with deal teams to test the assumptions behind a valuation. Our lawyers coordinate diligence, negotiate price adjustments and plan for the transfer of control on closing day.",
    "Private acquisitions|Divestitures|Post-closing integration",
    "stairs",
  ],
  [
    "Complex Litigation",
    "We represent businesses and individuals in disputes that put important relationships at risk.",
    "Working back from the remedy a client needs, we build a factual record, assess early settlement opportunities and prepare witnesses for proceedings in court or arbitration.",
    "Contract disputes|Shareholder litigation|Commercial arbitration",
    "hall",
  ],
  [
    "Intellectual Property",
    "We advise creators and businesses on the rights behind their products, brands and technology.",
    "We map the path from a contributor’s first draft to commercial release. That record helps our clients negotiate licenses, resolve competing claims and prepare portfolios for investment.",
    "Licensing|Brand strategy|Ownership reviews",
    "chair",
  ],
  [
    "Real Estate",
    "We counsel owners, developers and tenants on the changing use of urban property.",
    "Our team brings financing, operations and design into the same conversation. We pay particular attention to the timing of approvals, construction access and the handover of space.",
    "Property acquisitions|Development agreements|Commercial leasing",
    "stone",
  ],
  [
    "Privacy & Cybersecurity",
    "We help organizations make deliberate choices about the information they hold.",
    "We follow data through products and supplier networks, working with engineers and executives to assign responsibility and rehearse decisions under pressure.",
    "Product privacy|Vendor assessment|Incident planning",
    "board",
  ],
  [
    "Regulatory Compliance",
    "We translate regulatory questions into clear responsibilities for operating teams.",
    "We interview the people who carry out a process, examine its records and help leadership identify where supervision or escalation needs to change.",
    "Internal reviews|Compliance programs|Regulatory inquiries",
    "hall",
  ],
  [
    "Private Client Services",
    "We work with individuals and families to plan for transitions in wealth and leadership.",
    "We bring family members, business managers and outside advisers together to separate questions of ownership from the day-to-day responsibilities of running a family enterprise.",
    "Succession planning|Family governance|Trust administration",
    "chair",
  ],
].map(([name, summary, overview, services, image]) => ({
  name,
  summary,
  overview,
  services: services.split("|"),
  image,
}));
export const people = [
  {
    name: "Eleanor Whitmore",
    position: "Managing Partner",
    areas: [0, 1, 7],
    bio: "Eleanor advises independent boards and families at moments of transition. She often works with several generations of owners to define what each hopes to preserve in a sale.",
    background:
      "Before joining the firm in 2004, Eleanor served as corporate secretary to a privately held publishing group. She studied law at Columbia.",
    focus: "Board deliberations, succession and negotiated sales",
  },
  {
    name: "Marcus Bennett",
    position: "Partner",
    areas: [2, 6],
    bio: "Marcus represents companies in disputes between owners and in investigations of executive conduct. His first conversation with a client often starts with a handwritten chronology.",
    background:
      "A former trial lawyer in municipal service, Marcus joined the litigation group in 2009 after eight years in the courtroom. He earned his JD at Fordham.",
    focus: "Commercial trials, internal investigations and arbitration",
  },
  {
    name: "Vivian Chen",
    position: "Partner",
    areas: [3, 5, 1],
    bio: "Vivian works with product teams and investors on the ownership and use of software. She leads technology reviews for buyers acquiring engineering teams across borders.",
    background:
      "Vivian began her career as a systems analyst before studying law at NYU. She later led commercial negotiations for a software publisher.",
    focus: "Software licensing, data use and technology acquisitions",
  },
  {
    name: "Julian Mercer",
    position: "Partner",
    areas: [4, 0, 2],
    bio: "Julian works with owners and tenants on the reinvention of older buildings. He stays involved from the first site visit through the resolution of construction and occupancy disputes.",
    background:
      "Julian trained in urban planning before earning his JD at Georgetown. He joined the firm from a regional development company in 2015.",
    focus: "Adaptive reuse, complex leases and development partnerships",
  },
  {
    name: "Anika Rao",
    position: "Counsel",
    areas: [5, 6, 3],
    bio: "Anika helps organizations prepare for difficult decisions about customer information. She designs tabletop exercises that bring technical teams and business leaders together.",
    background:
      "After law school at Cornell, Anika worked in the privacy office of a national retailer. She joined Sterling & Cole in 2020.",
    focus: "Incident response, product reviews and supplier oversight",
  },
  {
    name: "Rafael Ortiz",
    position: "Associate",
    areas: [7, 4, 1],
    bio: "Rafael advises closely held businesses and their owners on transfers of property and equity. He coordinates the details of closing with family offices and lenders.",
    background:
      "A Brooklyn Law School graduate, Rafael began in a community business clinic and joined the firm’s transactions practice in 2022.",
    focus: "Family enterprises, diligence and real estate transfers",
  },
];
export const articles = [
  {
    title: "The decisions that belong in the boardroom",
    category: "Governance",
    areas: [0, 7, 6],
    author: 0,
    intro:
      "A crowded agenda can obscure the one question directors have been asked to decide.",
    body: [
      "A family business considering a second location might send its directors a property survey, a revenue model and a draft lease. Each document answers a different question. Together they can leave a director wondering whether the meeting concerns the expansion itself or permission to sign.",
      "One useful exercise is to write two possible resolutions before assembling the papers. In one, management receives a budget to explore sites. In the other, the business commits to a specific address. The difference reveals which assumptions directors need to examine today.",
      "The same distinction matters a month later. A short record of the decision, its limits and the event that brings it back to the board gives the next meeting a clear starting point.",
    ],
  },
  {
    title: "What changes hands at closing?",
    category: "Transactions",
    areas: [1, 0, 4],
    author: 5,
    intro:
      "An acquisition can close on Friday while the practical transfer of a business stretches well into Monday.",
    body: [
      "Consider a buyer taking over a small distribution business. The warehouse and inventory appear on the asset schedule. The dispatch system runs through an account shared with the seller’s other divisions.",
      "Walking through the first order after closing exposes that dependency. Someone must receive the request, authorize shipment and print a label. Each step has a person, a system and a cost attached to it.",
      "Deal teams can use that walk-through to give a transition arrangement a concrete endpoint. The buyer tests a shipment on its own account, both teams reconcile the invoice and the shared service ends.",
    ],
  },
  {
    title: "A second life for a commercial building",
    category: "Transactions",
    areas: [4, 2],
    author: 3,
    intro:
      "A proposed conversion often turns on the few hours a building can afford to be offline.",
    body: [
      "In an occupied office tower, replacing a freight elevator can determine the pace of an entire renovation. Contractors, existing tenants and new arrivals may all have planned around the same narrow window.",
      "Putting the access schedules side by side can uncover a conflict buried across separate documents. A tenant expects overnight deliveries while the construction plan reserves evenings for demolition.",
      "A shared calendar gives negotiators a way to price competing uses. It can also make a later disagreement easier to reconstruct by showing which dates were firm and which depended on earlier work.",
    ],
  },
  {
    title: "Reading the history of a software product",
    category: "Technology",
    areas: [3, 1],
    author: 2,
    intro:
      "A product demonstration shows what software does. Its release history can tell a buyer who made it.",
    body: [
      "An early prototype may have started at a design studio, moved to a contractor and finally reached an internal engineering team. A current employee roster captures only the last chapter.",
      "A release-by-release review pairs the major additions to the product with the people who contributed them. In one column sits the feature. In another sits the agreement that governed the work at the time.",
      "The resulting gaps are often quite specific. An old export tool might have disappeared years ago, while a small piece of its code still runs every night. That distinction helps a buyer decide where further investigation is worth the time.",
    ],
  },
  {
    title: "The quiet cost of keeping data",
    category: "Privacy",
    areas: [5, 6],
    author: 4,
    intro:
      "A forgotten export can outlive the purpose that justified collecting the information in the first place.",
    body: [
      "A service team exports a month of customer conversations to study delivery delays. The study ends in March. By June the spreadsheet lives in three project folders and a training deck.",
      "An inventory organized around systems might miss these working copies. Asking the analyst to retrace the project brings the copies into view and explains why each was created.",
      "That history makes a retention discussion more precise. The team might still need a chart showing delays by region. Whether it needs the original conversations is a separate question for the people responsible for the records.",
    ],
  },
  {
    title: "When business partners disagree on value",
    category: "Governance",
    areas: [2, 7, 0],
    author: 1,
    intro:
      "Two owners looking at the same accounts can be valuing very different futures.",
    body: [
      "One partner expects a long-standing customer to renew. The other expects the founder’s departure to put that relationship in doubt. Their spreadsheets disagree on price because their stories about the customer diverge.",
      "In a negotiation, holding every other assumption constant can reveal the amount attributable to that single renewal. The parties can then examine the customer correspondence and the cost of finding replacement work.",
      "Even where the uncertainty remains, the discussion has changed. Both owners can now describe the event that separates their positions and consider how much time they are prepared to give it.",
    ],
  },
];
