export const courses = [
  {
    id: 1,
    title: "Introduction to Cybersecurity",
    summary: "Decide what needs protection in a school portal.",
    lessons: [
      {
        title: "The CIA triad",
        body: "Confidentiality limits who can see information. Integrity protects accuracy and prevents unauthorized changes. Availability keeps services usable when needed. A single incident can affect several of these goals.",
        question:
          "Grades are visible only to teachers, but a sync error replaces every mark with zero. Which goal clearly failed?",
        answer: "Integrity",
        alternative: "Confidentiality",
        feedback:
          "The values changed. There is no evidence anyone outside the teaching staff saw them.",
      },
      {
        title: "Threats and safeguards",
        body: "An asset is something valuable. A threat can harm it, and a vulnerability is a weakness that makes harm possible. Risk depends on likelihood and impact. Least privilege gives people only the access their tasks require.",
        question:
          "Student volunteers need to count submissions. Which access should they get?",
        answer: "A totals-only view",
        alternative: "Editing rights to submissions",
        feedback:
          "A count answers the question without exposing individual work. Backups add a second layer if editors make mistakes.",
      },
      {
        title: "Who handles an alert?",
        body: "Security analysts interpret alerts. Engineers design controls, while incident responders coordinate action during suspected harm. Governance specialists help translate obligations into policy. These roles often overlap in small teams.",
        question:
          "The login system repeatedly alerts on scheduled maintenance. Who should first compare alerts with the maintenance record?",
        answer: "A monitoring analyst",
        alternative: "A policy writer revising next year’s rules",
        feedback:
          "An analyst can validate the pattern before an engineer adjusts the rule. Preserve visibility into unexpected activity.",
      },
    ],
  },
  {
    id: 2,
    title: "Computer and Operating System Fundamentals",
    summary: "Trace how an app uses memory, files and permissions.",
    lessons: [
      {
        title: "Hardware and software",
        body: "A processor executes instructions, RAM holds active work and persistent storage keeps saved files. The operating system allocates these resources to applications. A fast processor cannot recover an unsaved document after power loss.",
        question:
          "A laptop loses power during editing. Which copy usually survives?",
        answer: "The version saved to disk",
        alternative: "The latest changes held only in RAM",
        feedback:
          "Persistent storage retains data without power. Autosave helps by moving changes to storage sooner.",
      },
      {
        title: "Processes",
        body: "A program is stored code. A process is a running instance with memory and an identity. One browser can use many processes. Resource usage shows activity but rarely explains intent on its own.",
        question:
          "A video call temporarily consumes most CPU time. What evidence helps interpret this?",
        answer: "Compare usage before and after the call",
        alternative: "Count installed applications",
        feedback:
          "A change tied to a known workload is more informative than a list of programs that might never run.",
      },
      {
        title: "File systems and permissions",
        body: "File systems organize folders, names and metadata. Read allows viewing a file, write allows changes and execute can permit running it. Access may also come through group membership or inherited folder rules.",
        question:
          "An intern can change a read-only report through a shared team account. What deserves review?",
        answer: "Effective access across accounts and groups",
        alternative: "The report’s filename extension",
        feedback:
          "An extension describes a format. The identity and its combined permissions determine what actions are allowed.",
      },
    ],
  },
  {
    id: 3,
    title: "Networking Fundamentals",
    summary: "Follow a request from your device to a website.",
    lessons: [
      {
        title: "Names and addresses",
        body: "An IP address identifies a network interface for delivery. DNS maps names to records such as IPv4 and IPv6 addresses. Cached answers can avoid a fresh lookup, and one name can map to many addresses.",
        question:
          "A browser reports a name resolution error before a connection starts. Which stage should support review first?",
        answer: "DNS lookup",
        alternative: "Page rendering",
        feedback:
          "The browser needs a destination before it can request the page. Rendering comes after content arrives.",
      },
      {
        title: "TCP/IP and ports",
        body: "Protocols are agreed rules. IP routes packets, TCP provides an ordered reliable stream and UDP carries datagrams without guaranteed delivery. Port numbers distinguish services. HTTPS often uses TCP 443, while HTTP/3 uses QUIC over UDP.",
        question:
          "Two applications contact the same server address using different TCP services. Which field distinguishes their destination services?",
        answer: "Destination port",
        alternative: "Screen resolution",
        feedback:
          "A port is a delivery label. Its number alone does not prove a service is secure or even identify it conclusively.",
      },
      {
        title: "Network layouts",
        body: "A switch connects devices within a local network. A router forwards traffic between networks. In a star topology devices connect to a central point. A mesh offers multiple paths at the cost of more links to manage.",
        question:
          "Every workstation on one star loses local connectivity at once. What shared dependency fits?",
        answer: "The central switch",
        alternative: "One workstation’s keyboard",
        feedback:
          "A shared failure point can explain simultaneous disruption. Check power and link status before drawing a final conclusion.",
      },
    ],
  },
  {
    id: 4,
    title: "Digital Privacy and Online Safety",
    summary: "Reduce what apps and websites learn about you.",
    lessons: [
      {
        title: "Digital footprints",
        body: "Posts form an active footprint. Location metadata and service logs can leave a less visible one. A private audience limits initial access, but recipients may copy material. Minimize sensitive details before publishing.",
        question:
          "A photo clearly shows a home address. What reduces exposure even if a friend reposts it?",
        answer: "Crop the address and remove location metadata",
        alternative: "Limit comments on the post",
        feedback:
          "Comments control replies. Removing the information protects it in later copies too.",
      },
      {
        title: "App privacy",
        body: "Permissions can expose contacts, location or audio. Choose access that matches a specific feature and review it after updates. Protect account recovery channels with multifactor authentication and revoke obsolete sessions.",
        question:
          "A weather app accepts a town name. Which setting provides a forecast with less disclosure?",
        answer: "Enter a town and decline precise location",
        alternative: "Allow precise location all day",
        feedback:
          "A town forecast rarely needs continuous movement history. Narrow access preserves the useful feature.",
      },
      {
        title: "Cookies and safe browsing",
        body: "Cookies let sites remember preferences and signed-in sessions. Some support tracking across sites. Private windows limit local history after closure, but websites still receive requests. Check the domain and respect browser warnings.",
        question:
          "After a private browsing session, could a service still have a record of your visit?",
        answer: "Yes, its own logs may remain",
        alternative: "No, private mode clears server logs",
        feedback:
          "The browser controls local storage. It cannot erase records held by the service.",
      },
    ],
  },
  {
    id: 5,
    title: "Password Security and Authentication",
    summary: "Choose strong sign-in and recovery methods.",
    lessons: [
      {
        title: "Password managers",
        body: "Reusing passwords connects the fate of different accounts. A manager generates and stores long unique passwords. Protect its vault with a strong unique passphrase, an additional factor and a secure recovery plan.",
        question:
          "Two services have similar names. Should their passwords share a base phrase with different endings?",
        answer: "Use independent generated passwords",
        alternative: "Change only the suffix",
        feedback:
          "Independent secrets limit the impact of disclosure at either service.",
      },
      {
        title: "Authentication factors",
        body: "Authentication verifies identity. Authorization determines allowed actions. Factors include something you know, possess or are. Two knowledge checks do not provide the same independence as combining different categories.",
        question: "Which pairing uses distinct factor categories?",
        answer: "A password and a physical security key",
        alternative: "A password and a memorized PIN",
        feedback:
          "Both memorized answers are knowledge factors. A physical key adds possession.",
      },
      {
        title: "Passkeys and recovery",
        body: "A passkey uses a public key registered with the service and a private key managed by your device or provider. Your device verifies you locally. The credential is scoped to the relying party, which helps resist lookalike sites.",
        question: "Before replacing your only phone, what should you check?",
        answer: "Whether a second sign-in or recovery method works",
        alternative: "Whether the old phone’s wallpaper is synced",
        feedback:
          "Some passkeys sync and others are device-bound. Verify recovery while you still have access.",
      },
    ],
  },
  {
    id: 6,
    title: "Phishing and Fraud Prevention",
    summary: "Verify messages without relying on the sender’s claims.",
    lessons: [
      {
        title: "Email impersonation",
        body: "A display name and logo are easy to imitate. Pressure to ignore normal checks is a social engineering cue. Assess what the sender wants and verify sensitive requests through a channel you already trust.",
        question:
          "An urgent invoice announces new bank details. What verifies the change independently?",
        answer: "Contact the supplier using an existing directory",
        alternative: "Reply to the invoice email",
        feedback:
          "A reply may return to the same compromised mailbox. An established contact breaks that dependency.",
      },
      {
        title: "Text message scams",
        body: "A parcel text may create urgency with a small fee. Caller ID and familiar message threads are weak evidence. Avoid unexpected links and check the original order record directly.",
        question:
          "You receive a delivery warning while expecting a parcel. Where should you check?",
        answer: "The retailer’s app opened independently",
        alternative: "A tracking page linked in the text",
        feedback:
          "A real delivery does not authenticate a particular message. An independent order record can confirm its status.",
      },
      {
        title: "After a mistake",
        body: "If you disclose a credential, use the official service on a trusted device to secure the account. Notify support, review recovery settings and invalidate unknown sessions. Preserve the message for reporting without forwarding it widely.",
        question:
          "A friend entered a password on an unverified page. Is deleting the message enough?",
        answer: "No, secure the account and report the incident",
        alternative: "Yes, deletion reverses disclosure",
        feedback:
          "Deleting a local message cannot retract information already sent. Address reused passwords on other services too.",
      },
    ],
  },
  {
    id: 7,
    title: "Cybersecurity for Everyday Life",
    summary: "Build a practical routine for devices, travel and backups.",
    lessons: [
      {
        title: "Device hygiene",
        body: "Use a short automatic screen lock, device encryption and supported software. Updates repair known defects. A device that no longer receives fixes needs a replacement or retirement plan even if it appears to work.",
        question:
          "A tablet still runs apps but no longer gets security patches. What belongs in the plan?",
        answer: "Move sensitive tasks to a supported device",
        alternative: "Rely on an updated wallpaper app",
        feedback:
          "Individual app updates cannot repair unsupported operating system components.",
      },
      {
        title: "Public Wi-Fi",
        body: "Confirm a network name with staff, avoid auto-joining and keep sharing disabled when unnecessary. HTTPS protects traffic to the named site. A certificate warning means that identity check may have failed.",
        question:
          "A public hotspot shows a certificate warning on a school login page. What next?",
        answer: "Stop and try later on a trusted connection",
        alternative: "Continue because the hotspot has a familiar name",
        feedback:
          "A network name is not proof of site identity. Report persistent warnings to support.",
      },
      {
        title: "Recoverable backups",
        body: "The 3-2-1 guideline suggests three copies, two storage types and one off-site copy. Keep a version protected from accidental deletion and test restoration. Sync alone can spread changes immediately.",
        question:
          "A synced project folder is accidentally erased everywhere. Which feature helps most?",
        answer: "Protected version history",
        alternative: "Faster synchronization",
        feedback:
          "A retained earlier version can restore the folder. Test with a disposable sample before depending on it.",
      },
    ],
  },
  {
    id: 8,
    title: "Network Security",
    summary: "Plan boundaries and safe routes for a small office.",
    lessons: [
      {
        title: "Firewall policy",
        body: "Firewalls apply rules to network traffic. A policy can limit connections by source, destination, protocol and service. Start from documented requirements, deny unneeded paths and review exceptions with owners.",
        question:
          "A kiosk needs only the booking service. Which policy matches least privilege?",
        answer: "Allow the required service and log rejected exceptions",
        alternative: "Allow every internal destination",
        feedback:
          "Limiting destinations reduces unintended reach. Validate required supporting services such as DNS before rollout.",
      },
      {
        title: "Segmentation",
        body: "Segmentation places systems into zones based on purpose and trust. Boundaries need enforced access rules. Separate names alone do not guarantee isolation. Monitor permitted paths for unexpected use.",
        question:
          "Visitors need internet access at a clinic. What protects patient systems?",
        answer: "An isolated guest zone with enforced restrictions",
        alternative: "A guest network name on the unrestricted staff network",
        feedback:
          "A label communicates intent. Enforced separation determines whether guest traffic can reach sensitive resources.",
      },
      {
        title: "Secure channels",
        body: "TLS protects application traffic and authenticates the server when properly validated. A VPN creates a protected tunnel to a gateway. Traffic beyond that gateway still needs appropriate protection, and endpoint health matters.",
        question:
          "Does an approved VPN make a website certificate error safe to ignore?",
        answer: "No, verify the destination separately",
        alternative: "Yes, the tunnel authenticates every website",
        feedback:
          "The VPN authenticates its peer. The browser still needs to verify the website.",
      },
    ],
  },
  {
    id: 9,
    title: "Cryptography Fundamentals",
    summary:
      "Match confidentiality, integrity and identity needs to standard tools.",
    lessons: [
      {
        title: "Two kinds of keys",
        body: "Symmetric encryption uses a shared secret and efficiently protects bulk data. Public-key systems use related public and private keys for tasks such as signatures or key establishment. Modern TLS combines these approaches through established libraries.",
        question:
          "Which secret should remain under the sole control of a signing service?",
        answer: "Its private signing key",
        alternative: "Its public verification key",
        feedback:
          "Verifiers need the public key. The private key authorizes creation of signatures and requires restricted storage.",
      },
      {
        title: "Hashes and signatures",
        body: "A cryptographic hash gives a fixed-length digest of data. Compare it with a trusted reference to check a file. A digital signature binds data to a signing key and allows verification with the corresponding public key.",
        question:
          "A download and its digest come from one untrusted mirror. What gives stronger evidence of origin?",
        answer: "A release signature checked against a trusted publisher key",
        alternative: "A second copy of the mirror’s digest",
        feedback:
          "An independent trust anchor connects the release to the publisher. A matching digest alone does not identify an author.",
      },
      {
        title: "Certificates",
        body: "A certificate links an identity such as a domain to a public key. Browsers check the host name, validity and trust chain. Passing these checks supports an authenticated channel, while the content still needs judgment.",
        question:
          "A shop has valid HTTPS. Does this establish that it will ship goods?",
        answer: "No, evaluate the seller separately",
        alternative: "Yes, the certificate guarantees fulfillment",
        feedback:
          "A certificate establishes a technical identity under a trust policy. It makes no promise about business conduct.",
      },
    ],
  },
  {
    id: 10,
    title: "Cyber Threats and Malware",
    summary: "Recognize common harms and choose safe recovery steps.",
    lessons: [
      {
        title: "Malware categories",
        body: "A virus attaches to other files. A worm can spread between systems. A Trojan disguises its purpose, while spyware collects information without consent. These descriptions can overlap. Unusual behavior is a lead to investigate.",
        question:
          "A security report confirms an app secretly collects browsing records. Which label describes that behavior?",
        answer: "Spyware",
        alternative: "Backup utility",
        feedback:
          "The decisive clue is covert collection. The same app could also have been disguised as a useful tool.",
      },
      {
        title: "Botnets and prevention",
        body: "A botnet is a group of compromised devices controlled together. Even ordinary connected cameras need supported firmware, unique credentials and restricted network access. Unexpected traffic deserves review in context.",
        question:
          "Several managed cameras show an unexplained traffic spike. What should the team do first?",
        answer: "Compare with normal recordings and scheduled updates",
        alternative: "Declare every camera compromised from volume alone",
        feedback:
          "Legitimate uploads can create bursts. Correlate timing and destination with approved activity before classifying the event.",
      },
      {
        title: "Ransomware recovery",
        body: "Ransomware may deny access to files and involve data theft. Follow the response plan, isolate affected systems through authorized staff and preserve evidence. Restore from verified clean copies after the cause is addressed.",
        question:
          "A shared folder suddenly contains unreadable files and a ransom note. When should clean backups be reconnected?",
        answer: "After containment and validation of the recovery environment",
        alternative: "Immediately to the affected system",
        feedback:
          "Premature reconnection can endanger recovery copies. Keep protected backups separate during investigation.",
      },
    ],
  },
  {
    id: 11,
    title: "Defensive Security and Threat Detection",
    summary: "Connect unusual signals to evidence and response.",
    lessons: [
      {
        title: "Monitoring coverage",
        body: "A security information and event management system (SIEM) collects records, normalizes fields and applies detection rules. Its coverage depends on healthy sources. Track the last received event and ingestion delay for each important source.",
        question:
          "Login alerts stop immediately after a collector update. What should you verify first?",
        answer: "A known test event reaches the SIEM",
        alternative: "The dashboard has a quieter color scheme",
        feedback:
          "No alerts can mean no visibility. A known event tests the path from source to display.",
      },
      {
        title: "Indicators and context",
        body: "An indicator is an observation associated with possible harm. A new device, unusual time or unexpected file change can be meaningful. A baseline describes normal variation. Compare similar users and time periods to reduce false alarms.",
        question:
          "A night team signs in at midnight every Friday. Which comparison gives the best baseline?",
        answer: "Previous Friday shifts for that team",
        alternative: "Only weekday activity of daytime staff",
        feedback:
          "A baseline should reflect the population and schedule being examined. Document authorized exceptions.",
      },
      {
        title: "Triage and tuning",
        body: "Triage ranks potential impact, evidence strength and urgency. A false positive flags benign activity. A false negative misses a real issue. Review confirmed examples of both when adjusting detection rules.",
        question:
          "A scheduled process triggers repeated alerts. What preserves coverage?",
        answer: "Document a narrow exception with a review date",
        alternative: "Turn off all alerts of that type",
        feedback:
          "Limit the change to verified behavior and check that unexpected cases remain visible.",
      },
    ],
  },
  {
    id: 12,
    title: "Security Log Analysis",
    summary: "Reconstruct a timeline from synthetic records.",
    lessons: [
      {
        title: "Read the fields",
        body: "Logs may use plain text, CSV columns or JSON key-value pairs. Look for event time, source, actor, action and result. Event time describes occurrence. Ingestion time describes receipt and can lag.",
        question:
          "A synthetic record says time=09:02Z actor=LAB-02 action=login result=denied received=09:05Z. When did the attempt occur?",
        answer: "09:02 UTC",
        alternative: "09:05 UTC",
        feedback:
          "Z denotes UTC. Delivery took three minutes, which matters when sorting records from several systems.",
      },
      {
        title: "Classify events",
        body: "An event records an observation. An alert calls for review. An incident requires a judgment that security was compromised or threatened under policy. Severity labels express priority and can change as evidence arrives.",
        question:
          "LAB-01 records a successful backup and an unplanned administrator grant. Which needs earlier review?",
        answer: "The administrator grant",
        alternative: "The routine backup",
        feedback:
          "A privilege increase changes what an account can do. Verify authorization before declaring an incident.",
      },
      {
        title: "Correlate records",
        body: "Build a timeline using consistent time zones and matching identifiers. Document missing fields and alternatives. A shared device label alone does not prove two actions came from the same person.",
        question:
          "09:12 LAB-03 login denied. 09:13 LAB-03 login allowed. No account field is present. What can you conclude?",
        answer: "Two results occurred on the same device label",
        alternative: "One confirmed intruder signed in",
        feedback:
          "There is no actor link or intent evidence. Look for authorized session and account records before attributing activity.",
      },
    ],
  },
  {
    id: 13,
    title: "Incident Response Fundamentals",
    summary: "Coordinate decisions from first report to recovery.",
    lessons: [
      {
        title: "Preparation",
        body: "A response plan names decision makers, escalation routes and evidence procedures. A playbook describes steps for one event type. A tabletop exercise lets participants rehearse decisions with fictional evidence.",
        question:
          "An exercise reveals that nobody can authorize pausing a critical service after hours. What should change?",
        answer: "Assign a decision owner and backup contact",
        alternative: "Add a longer glossary",
        feedback:
          "Authority and availability are operational dependencies. Rehearse the updated escalation path.",
      },
      {
        title: "Detection and containment",
        body: "Validate a report, estimate affected scope and record facts with timestamps. Containment limits harm while preserving evidence. Choose proportionate actions authorized by the incident lead and account for service disruption.",
        question:
          "One managed endpoint shows confirmed harmful activity. Which response is proportionate under an approved isolation plan?",
        answer: "Isolate the affected endpoint and record the action",
        alternative: "Erase all endpoints before review",
        feedback:
          "Targeted containment limits impact and preserves investigative options. Follow the organization’s evidence procedures.",
      },
      {
        title: "Recovery and learning",
        body: "Remove the cause, restore a known-good state and verify critical functions with service owners. Monitor for recurrence. Maintain a decision log that separates observations from assumptions and gives follow-up tasks owners.",
        question:
          "A restored portal opens, but submissions have not been tested. Is recovery verified?",
        answer: "No, test the full submission workflow",
        alternative: "Yes, a home page is enough",
        feedback:
          "Service availability includes the ability to complete essential tasks. Record the validation result and who accepted it.",
      },
    ],
  },
  {
    id: 14,
    title: "Web Security Fundamentals",
    summary: "Understand how a web app protects users and sessions.",
    lessons: [
      {
        title: "Browser and server",
        body: "A browser sends HTTP requests and receives responses. HTTPS uses TLS to protect data in transit. An origin combines scheme, host and port. Browser isolation limits how pages can read content from other origins.",
        question:
          "Two pages use HTTPS on the same host but different ports. Do they share an origin?",
        answer: "No, the port differs",
        alternative: "Yes, the host is enough",
        feedback:
          "All three components need to match. An origin boundary is distinct from a user’s account permissions.",
      },
      {
        title: "Session protection",
        body: "A session links multiple requests to a signed-in user. Cookies can carry a session identifier. Secure limits transmission to HTTPS, HttpOnly restricts script access and SameSite helps limit cross-site sending. Sign-out should invalidate the session server-side.",
        question: "Which cookie attribute limits access by page scripts?",
        answer: "HttpOnly",
        alternative: "Secure alone",
        feedback:
          "Secure controls transport. HttpOnly reduces exposure to scripts. Neither replaces access checks on the server.",
      },
      {
        title: "Trust boundaries",
        body: "The browser can guide valid input, but the server must enforce allowed operations for the current identity and resource. Validate data against expected types and use context-aware output encoding so text remains text.",
        question:
          "A report button is hidden for students. Where should the final access decision happen?",
        answer: "On the server for each report request",
        alternative: "Only in the navigation menu",
        feedback:
          "A menu controls presentation. The service responsible for returning data must check authorization.",
      },
    ],
  },
  {
    id: 15,
    title: "Cloud Security Fundamentals",
    summary: "Separate provider duties from customer decisions.",
    lessons: [
      {
        title: "Shared responsibility",
        body: "Cloud providers and customers share security work. In managed software the provider typically maintains the application infrastructure. The customer still controls many identities, sharing choices and data retention settings. Confirm boundaries in the service agreement.",
        question:
          "A class folder is accidentally shared publicly. Who should first review its audience settings?",
        answer: "The customer’s authorized workspace administrator",
        alternative: "The data center maintenance team",
        feedback:
          "The customer controls sharing in this example. A secure facility cannot correct an overly broad audience.",
      },
      {
        title: "Storage exposure",
        body: "Private-by-default storage limits accidental disclosure. Grant access to named groups, set expiry for temporary access and review inherited links. Encryption at rest protects stored media but still permits reads allowed by policy.",
        question:
          "A report is encrypted at rest but readable through a public link. Which change addresses exposure?",
        answer: "Restrict the link to approved readers",
        alternative: "Increase storage capacity",
        feedback:
          "The service decrypts for allowed requests. Correct the access policy and review who may have accessed the report.",
      },
      {
        title: "Audit and recovery",
        body: "Cloud audit records describe configuration changes and actors. Keep logs separately protected with appropriate retention. Versioning may recover mistakes, while independent backups help when the main account becomes unavailable.",
        question:
          "An administrator needs to learn when sharing became public. Which record is most relevant?",
        answer: "The storage policy change history",
        alternative: "The monthly storage total",
        feedback:
          "A policy event can show the actor, action and time. Preserve the original record for review.",
      },
    ],
  },
  {
    id: 16,
    title: "Identity and Access Management",
    summary: "Design permissions that follow a person’s responsibilities.",
    lessons: [
      {
        title: "Identity lifecycle",
        body: "Joiner, mover and leaver processes create, adjust and remove access. Give each person a distinct identity for accountability. Reconcile records with role changes and revoke active sessions when access ends.",
        question:
          "A volunteer moves from finance to events. Which action prevents permission accumulation?",
        answer: "Remove obsolete finance rights as part of the move",
        alternative: "Add event rights and keep all earlier access",
        feedback:
          "Role changes should replace obsolete access. Document any temporary overlap and set an end date.",
      },
      {
        title: "Roles and attributes",
        body: "Role-based access assigns permissions to job functions. Attribute-based decisions can also consider department, device status or time. Start with a clear policy and deny access when required conditions cannot be confirmed.",
        question:
          "Only tutors on managed devices may read reports. What information does the decision need?",
        answer: "Tutor role and device management status",
        alternative: "Tutor role alone",
        feedback:
          "The policy has two conditions. Ignoring device status would admit sessions outside the approved environment.",
      },
      {
        title: "Privileged access",
        body: "Temporary elevation gives extra rights for an approved task and ends them afterward. Separation of duties keeps a single person from requesting and approving a sensitive change. Periodic reviews catch permissions that no longer fit.",
        question:
          "A one-hour repair requires elevated access. Which arrangement is preferable?",
        answer: "Independent approval with automatic expiry",
        alternative: "A permanent shared administrator identity",
        feedback:
          "Time limits reduce exposure and individual identities preserve accountability. Record the repair and review the outcome.",
      },
    ],
  },
  {
    id: 17,
    title: "Secure Software Development",
    summary: "Build safeguards into design, implementation and release.",
    lessons: [
      {
        title: "Threat modeling",
        body: "Map important data, users, services and trust boundaries. Ask what could go wrong at each transfer, then choose a control and a way to verify it. Review assumptions whenever the design changes.",
        question:
          "A class project adds a third-party transcription service. Which design question matters first?",
        answer: "What audio leaves the app and how long is it retained?",
        alternative: "What color is the upload button?",
        feedback:
          "Sending audio to another organization changes exposure. Document consent, minimization and deletion obligations before release.",
      },
      {
        title: "Safe implementation",
        body: "Prefer maintained libraries and secure defaults. Keep service secrets outside browser bundles and repositories. Use parameterized database interfaces that distinguish values from instructions. Treat error messages as data that may reach unintended audiences.",
        question:
          "A developer needs a private service credential for a web feature. Where should it live?",
        answer: "In a protected server-side secret store",
        alternative: "In a hidden browser field",
        feedback:
          "The browser receives client-side values. A server can use the secret while enforcing access policy.",
      },
      {
        title: "Release assurance",
        body: "Review changes, track dependency versions and run repeatable tests before deployment. Release gates should check important security properties. A rollback plan limits disruption when an update causes unexpected behavior.",
        question:
          "A change affects report access. Which automated check is most useful?",
        answer: "Verify both permitted and denied roles with fictional records",
        alternative: "Check only that the build completes",
        feedback:
          "A successful build establishes that code compiles. Behavior tests verify that the policy still holds.",
      },
    ],
  },
  {
    id: 18,
    title: "Data Protection and Privacy",
    summary: "Follow sensitive data from collection to deletion.",
    lessons: [
      {
        title: "Classification",
        body: "Classify data by sensitivity and impact of disclosure. Public announcements and private support notes need different handling. An inventory should record purpose, owner, storage locations and who needs access.",
        question:
          "A spreadsheet combines public event dates with private support requests. How should the combined file be handled?",
        answer: "Protect it according to the sensitive content",
        alternative: "Treat it as public because dates are public",
        feedback:
          "A single sensitive column can change the handling requirements of the entire export.",
      },
      {
        title: "Minimization",
        body: "Collect only what a purpose requires. Aggregation summarizes groups, while pseudonymization replaces direct identifiers with codes. A code can still be linked to a person through another dataset. Small groups can reveal identities too.",
        question:
          "A newsletter needs total attendance. Which export best fits?",
        answer: "One attendance count",
        alternative: "A coded row for each attendee",
        feedback:
          "A total answers the question without retaining individual histories. Check small-group disclosure risks before publication.",
      },
      {
        title: "Retention and deletion",
        body: "A retention schedule balances purpose, policy and applicable obligations. Include exports and backups. Legal holds can suspend routine deletion. Record disposal actions without keeping unnecessary copies of sensitive content.",
        question:
          "A project ends, but a documented hold covers some records. What is appropriate?",
        answer: "Preserve covered records and follow policy for the rest",
        alternative: "Delete everything on the original schedule",
        feedback:
          "A hold changes the applicable rule for specified material. Confirm its scope with the responsible owner.",
      },
    ],
  },
  {
    id: 19,
    title: "Cybersecurity Risk Management",
    summary: "Prioritize safeguards with limited resources.",
    lessons: [
      {
        title: "Describe risk",
        body: "A useful risk statement links an event to an asset and consequence. Estimate likelihood and impact over a stated period. Distinguish the risk before controls from residual risk after safeguards are applied.",
        question: "Which entry helps a school choose a safeguard?",
        answer: "A portal outage during enrollment could delay registration",
        alternative: "Computers can have problems",
        feedback:
          "The first entry identifies a service, a time window and a consequence. Owners can now evaluate recovery options.",
      },
      {
        title: "Choose a response",
        body: "Avoid risk by discontinuing an activity, reduce it with controls, share financial impact through arrangements such as insurance or accept it through an authorized decision. Residual risk still needs an owner.",
        question:
          "A team introduces tested backups to shorten disruption. Which response is this?",
        answer: "Risk reduction",
        alternative: "Risk avoidance",
        feedback:
          "The activity continues. Backups reduce potential loss and interruption without eliminating every consequence.",
      },
      {
        title: "Measure effectiveness",
        body: "A risk register records owners, current controls, target dates and review triggers. Measure outcomes as well as activity. A count of completed training sessions alone does not demonstrate improved decisions.",
        question:
          "The goal is to restore service within two hours. Which metric directly tests it?",
        answer: "Elapsed time in a realistic recovery exercise",
        alternative: "Number of pages in the recovery plan",
        feedback:
          "Compare measured restoration time with the target, document gaps and assign improvements.",
      },
    ],
  },
  {
    id: 20,
    title: "Capstone: The School Portal Incident",
    summary: "Lead a fictional incident review across three decisions.",
    lessons: [
      {
        title: "Establish the timeline",
        body: "Monday 08:10 UTC, LAB-07 reports two denied sign-ins. At 08:12 an approved maintenance window opens. At 08:14 an administrator grant appears on LAB-07. The change ticket covers storage only. No actor field is available.",
        question: "Which finding belongs in the first incident note?",
        answer:
          "A role grant falls outside the documented scope and needs verification",
        alternative: "The technician definitely took over an account",
        feedback:
          "Timing alone cannot attribute the change. Preserve the original records and ask the change owner to confirm scope.",
      },
      {
        title: "Limit the impact",
        body: "At 08:20 the owner confirms the grant was unauthorized. The incident lead approves suspension of that grant and session review. Students still need the portal for exams. Audit records are available separately.",
        question: "Which action best follows that decision?",
        answer:
          "Preserve the audit trail, suspend the grant and review affected sessions",
        alternative: "Remove the entire portal without assessing dependencies",
        feedback:
          "The approved response addresses the known exposure while maintaining service. Escalate if evidence shows a wider scope.",
      },
      {
        title: "Verify and brief",
        body: "At 09:00 the team confirms the permission error is corrected and affected sessions are revoked. A test student can submit work. Data access history is still under review. The principal requests a status update.",
        question: "Which summary accurately separates facts from uncertainty?",
        answer:
          "Submission works again. The extent of data access is still under review.",
        alternative: "Everything is fixed and no information was viewed.",
        feedback:
          "Service recovery and impact assessment are different findings. Assign an owner and a time for the next update.",
      },
    ],
  },
];
