// IDs link profiles to related roles and existing Academy courses.
export const careers = [
  {
    id: 1,
    field: "Security operations",
    title: "SOC Analyst",
    summary:
      "Review alerts in a security operations center (SOC). Compare sign-ins with normal activity, document what the evidence supports and hand urgent cases to responders during shift changes.",
    route: "IT support → learn event timelines and practice concise handoffs",
    project:
      "Use Friday’s synthetic logs to write a handoff with two observations and one unanswered question.",
    course: 12,
    next: 7,
    stage: "Starting point",
  },
  {
    id: 2,
    field: "Security operations",
    title: "Security Monitoring Technician",
    summary:
      "Keep monitoring tools receiving reliable data. When a dashboard goes quiet, check whether systems stopped reporting before declaring the environment healthy.",
    route: "Service desk → study log delivery and basic troubleshooting",
    project:
      "Draw a log delivery diagram and mark how you would notice delays at each stage.",
    course: 11,
    next: 3,
    stage: "Starting point",
  },
  {
    id: 3,
    field: "Security operations",
    title: "SIEM Engineer",
    summary:
      "Bring records from different services into a security information and event management system. Standardize fields so analysts can compare events without losing the original evidence.",
    route:
      "Monitoring technician → practice structured data processing and time conversion",
    project:
      "Map three fictional log formats into a shared table and document how missing values appear.",
    course: 12,
    next: 4,
    stage: "Specialist",
  },
  {
    id: 4,
    field: "Security operations",
    title: "Detection Engineer",
    summary:
      "Turn recurring signs of trouble into reliable alerts. Evaluate candidate rules against labeled examples and balance missed incidents against the time analysts spend reviewing false alarms.",
    route: "SOC analyst → learn querying and basic statistics",
    project:
      "Classify ten fictional sign-ins and compare two alert thresholds in a confusion matrix.",
    course: 11,
    next: 5,
    stage: "Specialist",
  },
  {
    id: 5,
    field: "Security operations",
    title: "Threat Hunter",
    summary:
      "Investigate questions that existing alerts might miss. Compare patterns across approved internal telemetry and document plausible routine explanations before recommending a new detection.",
    route: "Detection engineering → study baseline design and evidence quality",
    project:
      "Use a fictional shift calendar to explain which after-hours events need follow-up and why.",
    course: 11,
    next: 9,
    stage: "Specialist",
  },
  {
    id: 6,
    field: "Security operations",
    title: "Security Automation Engineer",
    summary:
      "Build workflows that collect context and route cases to the right team. Design approval steps and failure handling so a mistaken alert cannot trigger a disruptive change on its own.",
    route:
      "SOC work or software development → practice workflow design and testing",
    project:
      "Sketch a ticket routing flow that handles duplicate alerts, incomplete records and human review.",
    course: 17,
    next: 29,
    stage: "Specialist",
  },
  {
    id: 7,
    field: "Investigations",
    title: "Incident Responder",
    summary:
      "Coordinate the first actions after a suspected compromise. Validate the report, limit harm with authorized teams and verify that affected services work again before closing the case.",
    route: "SOC triage → rehearse response plans and evidence handling",
    project:
      "Turn the school portal capstone into a timestamped response journal with decision owners.",
    course: 13,
    next: 8,
    stage: "Specialist",
  },
  {
    id: 8,
    field: "Investigations",
    title: "Digital Forensics Examiner",
    summary:
      "Reconstruct events from authorized evidence copies. Preserve originals, record who handled each item and explain which conclusions remain uncertain when timestamps conflict.",
    route:
      "IT support or incident response → study file systems and evidence procedures",
    project:
      "Create an evidence register and timeline for a fictional laptop loss with two conflicting reports.",
    course: 2,
    next: 12,
    stage: "Specialist",
  },
  {
    id: 9,
    field: "Investigations",
    title: "Cyber Threat Intelligence Analyst",
    summary:
      "Read advisories and incident reports to identify developments relevant to an organization. Brief decision makers on likely impact, source reliability and gaps in available reporting.",
    route:
      "Research or SOC work → learn source evaluation and analytical writing",
    project:
      "Write a one-page briefing that separates confirmed facts from estimates in a fictional incident.",
    course: 10,
    next: 10,
    stage: "Specialist",
  },
  {
    id: 10,
    field: "Investigations",
    title: "Strategic Intelligence Lead",
    summary:
      "Translate longer-term security trends into planning choices. Work with leadership to identify essential services and explain how changing conditions could affect investment priorities.",
    route:
      "Intelligence analysis → practice scenario planning and executive briefings",
    project:
      "Compare two possible futures for a school moving to cloud services and identify one investment useful in both.",
    course: 19,
    next: 60,
    stage: "Leadership & design",
  },
  {
    id: 11,
    field: "Investigations",
    title: "Fraud Operations Analyst",
    summary:
      "Review unusual account activity and customer reports for possible fraud. Balance the cost of delaying a legitimate request against the consequences of approving a suspicious one.",
    route:
      "Customer support → learn independent verification and case documentation",
    project:
      "Write a decision guide for three fictional requests to change account contact details.",
    course: 6,
    next: 9,
    stage: "Starting point",
  },
  {
    id: 12,
    field: "Investigations",
    title: "Incident Commander",
    summary:
      "Lead a coordinated response when several teams must act at once. Assign decision rights, resolve conflicting priorities and keep stakeholders informed while facts are changing.",
    route:
      "Incident response → lead tabletop exercises and practice crisis communication",
    project:
      "Run a paper exercise with three timed updates and draft a decision log and closing brief.",
    course: 20,
    next: 58,
    stage: "Leadership & design",
  },
  {
    id: 13,
    field: "Network and infrastructure",
    title: "Network Support Technician",
    summary:
      "Help users reach approved services. Distinguish local device issues from shared network failures and record what changed so engineers can resolve recurring problems.",
    route: "Computer fundamentals → study addressing, DNS and support tickets",
    project:
      "Draw a classroom network and explain why a shared outage differs from a single device failure.",
    course: 3,
    next: 14,
    stage: "Starting point",
  },
  {
    id: 14,
    field: "Network and infrastructure",
    title: "Network Security Engineer",
    summary:
      "Design boundaries between groups of devices. Translate business needs into permitted connections, review exceptions and plan how to reverse a change if essential services break.",
    route: "Network support → learn routing, segmentation and change control",
    project:
      "Create a guest and staff network diagram with an access table for a fictional library.",
    course: 8,
    next: 18,
    stage: "Specialist",
  },
  {
    id: 15,
    field: "Network and infrastructure",
    title: "Firewall Administrator",
    summary:
      "Maintain rules governing traffic between networks. Ask owners why exceptions exist, track expiry dates and coordinate removal of obsolete rules without interrupting legitimate work.",
    route:
      "Network administration → practice policy review and change documentation",
    project:
      "Review a fictional rule register and flag entries missing a business purpose, owner or expiry.",
    course: 8,
    next: 14,
    stage: "Specialist",
  },
  {
    id: 16,
    field: "Network and infrastructure",
    title: "Endpoint Security Engineer",
    summary:
      "Protect laptops and workstations through managed settings, encryption and updates. Roll changes out in stages and investigate when a safeguard interferes with work or accessibility.",
    route: "Desktop support → learn device management and staged deployment",
    project:
      "Design a pilot update plan covering test users, success criteria and rollback decisions.",
    course: 7,
    next: 17,
    stage: "Specialist",
  },
  {
    id: 17,
    field: "Network and infrastructure",
    title: "Systems Security Engineer",
    summary:
      "Maintain consistent operating system settings across servers. Review privileged access, track deviations from approved configurations and coordinate maintenance with service owners.",
    route:
      "Systems administration → study permissions and configuration management",
    project:
      "Compare two invented server inventories and propose a maintenance order with reasons.",
    course: 2,
    next: 20,
    stage: "Specialist",
  },
  {
    id: 18,
    field: "Network and infrastructure",
    title: "Network Security Architect",
    summary:
      "Plan how sites, remote workers and hosted services connect. Specify trust boundaries and alternate routes so a single outage does not isolate critical teams.",
    route:
      "Network engineering → practice architectural review and resilience planning",
    project:
      "Design two connection layouts for a clinic and explain each layout’s failure points.",
    course: 8,
    next: 59,
    stage: "Leadership & design",
  },
  {
    id: 19,
    field: "Cloud and platforms",
    title: "Cloud Support Associate",
    summary:
      "Investigate why users cannot reach cloud resources or why a shared file is visible too widely. Explain service responsibilities and route changes to the correct owner.",
    route: "Help desk → learn cloud service models and access policies",
    project:
      "Write a support reply explaining how to restrict a fictional folder to a class group.",
    course: 15,
    next: 20,
    stage: "Starting point",
  },
  {
    id: 20,
    field: "Cloud and platforms",
    title: "Cloud Security Engineer",
    summary:
      "Build secure defaults for hosted services. Coordinate identity, storage and logging settings so teams can launch projects with predictable protection and clear ownership.",
    route:
      "Cloud operations → practice access reviews and infrastructure configuration",
    project:
      "Create a launch checklist for a student portal covering ownership, log retention and private storage.",
    course: 15,
    next: 24,
    stage: "Specialist",
  },
  {
    id: 21,
    field: "Cloud and platforms",
    title: "Container Security Engineer",
    summary:
      "Help teams package applications with only the components they need. Track where images come from, review runtime permissions and coordinate updates across deployed versions.",
    route:
      "Linux administration → learn container lifecycles and release controls",
    project:
      "Prepare an inventory linking three fictional images to owners, versions and update dates.",
    course: 17,
    next: 22,
    stage: "Specialist",
  },
  {
    id: 22,
    field: "Cloud and platforms",
    title: "Platform Security Engineer",
    summary:
      "Build reusable deployment tools that make safe choices straightforward for developers. Collect feedback and improve defaults when teams repeatedly need the same exception.",
    route:
      "Software or cloud engineering → study developer experience and shared tooling",
    project:
      "Design a project template with safe defaults and a documented exception process.",
    course: 17,
    next: 24,
    stage: "Specialist",
  },
  {
    id: 23,
    field: "Cloud and platforms",
    title: "Site Reliability Engineer, Security",
    summary:
      "Keep important security services dependable during outages and sudden demand. Set reliability targets for sign-in or logging and investigate why users experienced delays.",
    route:
      "Operations engineering → practice service metrics and recovery drills",
    project:
      "Chart fictional login availability for seven days and explain the most disruptive outage.",
    course: 13,
    next: 48,
    stage: "Specialist",
  },
  {
    id: 24,
    field: "Cloud and platforms",
    title: "Cloud Security Architect",
    summary:
      "Set design standards for cloud environments across teams. Decide where to separate workloads, how administrators get access and which records must survive a service failure.",
    route:
      "Cloud engineering → lead cross-team design reviews and compare tradeoffs",
    project:
      "Diagram a school’s cloud environments and mark who can access each data store.",
    course: 15,
    next: 59,
    stage: "Leadership & design",
  },
  {
    id: 25,
    field: "Software and product",
    title: "Secure Software Developer",
    summary:
      "Build applications that protect user data by design. Implement access checks, handle sensitive errors carefully and write tests that keep privacy requirements intact as features change.",
    route:
      "Programming fundamentals → build small applications and learn automated testing",
    project:
      "Create a fictional reading list app with separate reader and editor views and document permission tests.",
    course: 17,
    next: 26,
    stage: "Starting point",
  },
  {
    id: 26,
    field: "Software and product",
    title: "Application Security Engineer",
    summary:
      "Work with developers to translate design risks into engineering tasks. Review how sensitive information moves through a feature and help teams verify that planned safeguards work.",
    route:
      "Software development → learn secure design reviews and risk communication",
    project:
      "Draw a data flow for a classroom upload form and add three privacy acceptance criteria.",
    course: 14,
    next: 30,
    stage: "Specialist",
  },
  {
    id: 27,
    field: "Software and product",
    title: "Product Security Manager",
    summary:
      "Coordinate security decisions throughout a product’s life. Prioritize fixes alongside feature work, agree release criteria with engineers and communicate support commitments to customers.",
    route:
      "Product management or application security → practice release planning and prioritization",
    project:
      "Draft a release decision memo for a fictional app with one unresolved privacy concern.",
    course: 19,
    next: 56,
    stage: "Leadership & design",
  },
  {
    id: 28,
    field: "Software and product",
    title: "Software Supply Chain Analyst",
    summary:
      "Track third-party components and their origins. Maintain a software bill of materials, identify unsupported dependencies and help owners plan replacements without disrupting releases.",
    route:
      "Development or IT inventory → learn package metadata and dependency lifecycles",
    project:
      "Build a sample component register with version, source, license, owner and support status.",
    course: 17,
    next: 29,
    stage: "Starting point",
  },
  {
    id: 29,
    field: "Software and product",
    title: "DevSecOps Engineer",
    summary:
      "Integrate repeatable security checks into software delivery. Help teams understand failed checks and make sure approved releases are traceable to reviewed changes.",
    route:
      "Build engineering → study continuous integration and release evidence",
    project:
      "Draw a release pipeline showing test results, approvals and recovery from a failed release.",
    course: 17,
    next: 22,
    stage: "Specialist",
  },
  {
    id: 30,
    field: "Software and product",
    title: "Product Security Architect",
    summary:
      "Guide complex product designs before implementation. Decide where trust changes, define protections for sensitive operations and document tradeoffs for future engineering teams.",
    route:
      "Application security → practice design facilitation and architecture decision records",
    project:
      "Compare two designs for sharing a private class report and justify a preferred approach.",
    course: 14,
    next: 59,
    stage: "Leadership & design",
  },
  {
    id: 31,
    field: "Identity and access",
    title: "Identity and Access Management Analyst",
    summary:
      "Process requests for accounts and permissions. Confirm approvals, check whether old access still fits a person’s role and coordinate timely removal when someone leaves.",
    route:
      "Service desk → practice access reviews and identity lifecycle tracking",
    project:
      "Build a joiner, mover and leaver checklist for a fictional robotics club.",
    course: 16,
    next: 32,
    stage: "Starting point",
  },
  {
    id: 32,
    field: "Identity and access",
    title: "Identity Engineer",
    summary:
      "Connect applications to a shared sign-in system. Plan how identity attributes move between services and test account recovery so legitimate users can regain access safely.",
    route:
      "Identity administration → learn single sign-on and directory services",
    project:
      "Map a new student’s journey from enrollment to first sign-in and recovery.",
    course: 5,
    next: 36,
    stage: "Specialist",
  },
  {
    id: 33,
    field: "Identity and access",
    title: "Privileged Access Specialist",
    summary:
      "Manage temporary access to sensitive administrative functions. Review approvals, expiry and accountability so urgent repairs can happen without leaving unnecessary standing permissions.",
    route: "Systems administration → study elevated roles and approval design",
    project:
      "Create a one-hour maintenance request form with approval, expiry and review fields.",
    course: 16,
    next: 36,
    stage: "Specialist",
  },
  {
    id: 34,
    field: "Identity and access",
    title: "Access Governance Analyst",
    summary:
      "Work with managers to certify permissions periodically. Resolve conflicting duties and explain why an access review can miss problems when reviewers lack business context.",
    route:
      "Identity support or audit → learn role design and evidence sampling",
    project:
      "Review a mock purchase workflow and separate the requester, approver and reviewer roles.",
    course: 16,
    next: 38,
    stage: "Specialist",
  },
  {
    id: 35,
    field: "Identity and access",
    title: "Digital Certificate Administrator",
    summary:
      "Keep an inventory of certificates that identify services. Coordinate renewals with system owners and confirm that replacements work before earlier certificates expire.",
    route:
      "IT operations → learn certificate lifecycles and service dependencies",
    project:
      "Build a fictional renewal calendar with reminder dates, backup owners and validation checks.",
    course: 9,
    next: 32,
    stage: "Specialist",
  },
  {
    id: 36,
    field: "Identity and access",
    title: "Identity Architect",
    summary:
      "Design how employees, partners and customers prove identity and receive access. Balance strong authentication with accessibility, recovery and reliable service across many applications.",
    route: "Identity engineering → lead policy design and usability reviews",
    project:
      "Compare sign-in and recovery options for students, staff and visiting tutors.",
    course: 16,
    next: 59,
    stage: "Leadership & design",
  },
  {
    id: 37,
    field: "Risk and assurance",
    title: "GRC Analyst",
    summary:
      "Connect governance, risk and compliance (GRC) requirements to everyday tasks. Collect evidence, identify missing owners and track whether promised improvements actually happen.",
    route:
      "Administration or IT support → practice evidence organization and policy mapping",
    project:
      "Map three school policies to responsible people, evidence and review dates.",
    course: 19,
    next: 39,
    stage: "Starting point",
  },
  {
    id: 38,
    field: "Risk and assurance",
    title: "IT Auditor",
    summary:
      "Independently assess whether controls work as described. Choose a sample of records, explain exceptions and report findings clearly enough for managers to act on them.",
    route:
      "Accounting, GRC or IT operations → study audit sampling and objective reporting",
    project:
      "Sample five fictional access approvals and write a finding that states the limits of your sample.",
    course: 16,
    next: 42,
    stage: "Specialist",
  },
  {
    id: 39,
    field: "Risk and assurance",
    title: "Cyber Risk Analyst",
    summary:
      "Estimate how security events could affect an organization. Discuss likelihood and impact with service owners, compare safeguards and record the uncertainty behind recommendations.",
    route:
      "GRC or business analysis → practice risk registers and scenario estimates",
    project:
      "Rank three school portal disruptions by impact and explain what information might change the order.",
    course: 19,
    next: 58,
    stage: "Specialist",
  },
  {
    id: 40,
    field: "Risk and assurance",
    title: "Third-Party Risk Analyst",
    summary:
      "Evaluate how suppliers handle information and maintain services. Review evidence against the intended use, ask about gaps and plan what happens if a supplier becomes unavailable.",
    route:
      "Procurement or compliance → learn supplier reviews and data flow mapping",
    project:
      "Compare two imaginary classroom software providers on retention, service recovery and data export.",
    course: 18,
    next: 39,
    stage: "Starting point",
  },
  {
    id: 41,
    field: "Risk and assurance",
    title: "Cybersecurity Policy Analyst",
    summary:
      "Turn broad requirements into guidance that staff can understand and follow. Interview affected teams, resolve ambiguous wording and define a fair process for exceptions.",
    route:
      "Writing or public administration → study security principles and consultation",
    project:
      "Rewrite a vague device policy into three measurable rules with an exception route.",
    course: 1,
    next: 56,
    stage: "Specialist",
  },
  {
    id: 42,
    field: "Risk and assurance",
    title: "Security Assurance Manager",
    summary:
      "Coordinate independent reviews across business units. Resolve disagreements about evidence quality and track whether teams corrected the underlying issue before closing a finding.",
    route: "IT audit → lead reviews and mentor assessors",
    project:
      "Design a follow-up plan for an overdue review, including what would count as proof of correction.",
    course: 19,
    next: 58,
    stage: "Leadership & design",
  },
  {
    id: 43,
    field: "Privacy and resilience",
    title: "Privacy Analyst",
    summary:
      "Trace how personal information is collected, shared and deleted. Check that each field serves a clear purpose and help teams explain those choices to the people affected.",
    route:
      "Records administration or customer support → practice data inventories and plain-language notices",
    project:
      "Review a fictional sign-up form and remove fields unnecessary for registration.",
    course: 18,
    next: 44,
    stage: "Starting point",
  },
  {
    id: 44,
    field: "Privacy and resilience",
    title: "Privacy Engineer",
    summary:
      "Translate privacy commitments into product behavior. Design ways to collect less information, limit retention and verify deletion across copies without losing necessary functionality.",
    route:
      "Data or software engineering → study minimization and data lifecycles",
    project:
      "Design an attendance report using totals and explain how you would protect very small groups.",
    course: 18,
    next: 30,
    stage: "Specialist",
  },
  {
    id: 45,
    field: "Privacy and resilience",
    title: "Data Protection Officer",
    summary:
      "Advise leadership on privacy duties and provide independent oversight where this role applies. Review impact assessments and liaise with relevant authorities. Legal duties vary by jurisdiction.",
    route:
      "Privacy operations or law → build experience advising on local obligations and handling conflicts",
    project:
      "Draft an impact assessment outline for a fictional school attendance service.",
    course: 18,
    next: 58,
    stage: "Leadership & design",
  },
  {
    id: 46,
    field: "Privacy and resilience",
    title: "Data Loss Prevention Analyst",
    summary:
      "Review alerts about sensitive information leaving approved locations. Confirm the business purpose with owners and adjust handling guidance to reduce disruption to legitimate sharing.",
    route:
      "IT support or privacy analysis → learn classification and exception review",
    project:
      "Classify six invented documents and specify an appropriate audience for each.",
    course: 18,
    next: 43,
    stage: "Specialist",
  },
  {
    id: 47,
    field: "Privacy and resilience",
    title: "Business Continuity Planner",
    summary:
      "Identify which services must keep running during disruption. Interview teams about dependencies, agree recovery priorities and rehearse temporary ways to deliver essential work.",
    route:
      "Operations coordination → study business impact analysis and exercise design",
    project:
      "Write a fallback plan for student registration during a one-day portal outage.",
    course: 19,
    next: 48,
    stage: "Specialist",
  },
  {
    id: 48,
    field: "Privacy and resilience",
    title: "Disaster Recovery Engineer",
    summary:
      "Build and rehearse technical recovery plans. Translate acceptable downtime and data loss into restore targets, then measure whether a recovered service actually meets them.",
    route:
      "Systems administration → practice backup validation and recovery sequencing",
    project:
      "Create a timed restore checklist for fictional student records, including a test submission.",
    course: 13,
    next: 23,
    stage: "Specialist",
  },
  {
    id: 49,
    field: "Specialist systems",
    title: "Operational Technology Security Specialist",
    summary:
      "Protect industrial systems that control physical processes. Work with operators to schedule maintenance around safety constraints and document which services must stay available.",
    route:
      "Industrial automation or networking → study safety procedures and operational change control",
    project:
      "Draw a fictional production line and identify who must approve planned downtime.",
    course: 8,
    next: 18,
    stage: "Specialist",
  },
  {
    id: 50,
    field: "Specialist systems",
    title: "Medical Device Security Specialist",
    summary:
      "Coordinate device inventories, vendor support and maintenance with clinical engineers. Weigh patient care needs when a device update could interrupt treatment.",
    route:
      "Biomedical engineering or healthcare IT → learn clinical workflows and equipment lifecycles",
    project:
      "Prepare a mock hospital device replacement plan with clinical approval and continuity checks.",
    course: 7,
    next: 49,
    stage: "Specialist",
  },
  {
    id: 51,
    field: "Specialist systems",
    title: "Automotive Cybersecurity Engineer",
    summary:
      "Work with vehicle engineering teams to keep software changes traceable throughout a vehicle’s life. Review update requirements and coordinate validation evidence with suppliers.",
    route:
      "Embedded software or automotive engineering → study safety and release assurance",
    project:
      "Create a fictional vehicle software release record linking components to approvals and test results.",
    course: 17,
    next: 30,
    stage: "Specialist",
  },
  {
    id: 52,
    field: "Specialist systems",
    title: "Internet of Things Security Engineer",
    summary:
      "Plan how connected devices receive identities, updates and support. Account for long device lifetimes and protect information when a device changes owner or reaches retirement.",
    route:
      "Embedded development → study device provisioning and lifecycle management",
    project:
      "Design an onboarding and retirement checklist for classroom temperature sensors.",
    course: 16,
    next: 51,
    stage: "Specialist",
  },
  {
    id: 53,
    field: "Specialist systems",
    title: "AI Security Engineer",
    summary:
      "Help teams protect data used by AI applications and limit what automated systems can do. Define human approval points and monitor unexpected behavior after deployment.",
    route:
      "Machine learning or platform engineering → practice data governance and evaluation design",
    project:
      "Map an imaginary tutoring assistant’s data sources and mark actions requiring teacher review.",
    course: 17,
    next: 30,
    stage: "Specialist",
  },
  {
    id: 54,
    field: "Specialist systems",
    title: "Security Data Scientist",
    summary:
      "Analyze security data to improve prioritization. Evaluate how often a model misses important events or overwhelms reviewers and communicate where sample quality limits conclusions.",
    route:
      "Statistics or data analysis → learn security telemetry and model evaluation",
    project:
      "Use a synthetic alert table to calculate precision and recall and describe which mistakes matter most.",
    course: 11,
    next: 53,
    stage: "Specialist",
  },
  {
    id: 55,
    field: "Education and leadership",
    title: "Security Awareness Specialist",
    summary:
      "Design short learning activities for staff with different levels of technical confidence. Measure whether learners make safer decisions and adapt messaging based on feedback.",
    route:
      "Teaching or communications → practice scenario writing and learner assessment",
    project:
      "Create a three-question verification exercise and explain the reasoning behind each answer.",
    course: 6,
    next: 57,
    stage: "Starting point",
  },
  {
    id: 56,
    field: "Education and leadership",
    title: "Cybersecurity Program Manager",
    summary:
      "Bring several security projects into one delivery plan. Resolve dependency conflicts, track budgets and explain how each milestone reduces a specific risk.",
    route:
      "Project coordination → learn security risk reporting and cross-team planning",
    project:
      "Build a six-week rollout plan for stronger account protection with milestones and owners.",
    course: 19,
    next: 60,
    stage: "Leadership & design",
  },
  {
    id: 57,
    field: "Education and leadership",
    title: "Cybersecurity Instructor",
    summary:
      "Teach technical and nontechnical learners through demonstrations, guided practice and feedback. Adapt lessons for accessibility and check whether students can apply ideas to new scenarios.",
    route:
      "Tutoring or IT support → study instructional design and build subject expertise",
    project:
      "Turn an Academy lesson into a ten-minute workshop with one new example and a scoring rubric.",
    course: 1,
    next: 55,
    stage: "Specialist",
  },
  {
    id: 58,
    field: "Education and leadership",
    title: "Cybersecurity Consultant",
    summary:
      "Help clients make a specific security decision. Interview stakeholders, compare realistic options and present a prioritized roadmap that accounts for budget and staffing constraints.",
    route:
      "Risk analysis or engineering → practice client discovery and recommendation writing",
    project:
      "Prepare a two-page proposal comparing three ways a small charity could protect volunteer accounts.",
    course: 19,
    next: 56,
    stage: "Specialist",
  },
  {
    id: 59,
    field: "Education and leadership",
    title: "Enterprise Security Architect",
    summary:
      "Connect identity, network, cloud and data designs across an organization. Document common design principles and help teams resolve conflicting technical requirements during major changes.",
    route:
      "Domain architecture → practice cross-system planning and executive communication",
    project:
      "Create a roadmap for combining two fictional school systems while keeping student records private.",
    course: 15,
    next: 60,
    stage: "Leadership & design",
  },
  {
    id: 60,
    field: "Education and leadership",
    title: "Chief Information Security Officer",
    summary:
      "Lead an organization’s security strategy. Advise executives on risks they must own, allocate resources across competing needs and communicate clearly when a major incident disrupts operations.",
    route:
      "Security leadership → build experience managing budgets, people and crisis decisions",
    project:
      "Write a board memo choosing two security investments and explaining which risks would remain.",
    course: 19,
    next: 58,
    stage: "Leadership & design",
  },
];
