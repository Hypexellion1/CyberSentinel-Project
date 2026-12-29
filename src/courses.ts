// Keep lesson order stable. Saved progress and career links use course IDs and lesson positions.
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
        example:
          "A club’s membership list is accidentally published. The records remain accurate and the website still works. Taking the page offline can limit further exposure, but it also interrupts registration. Different security goals can pull in opposite directions.",
        prompt: "How could registration continue during the review?",
        explanation:
          "Offer a separate approved form that accepts new submissions without displaying past entries. Verify that earlier records are no longer accessible and investigate who could have seen them.",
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
        example:
          "A library stores a single copy of its lending register on a shared computer. Consider accidental deletion, a disk failure and curious visitors separately. Each could harm the same asset through a different route.",
        prompt: "Which problem would remain after creating a backup?",
        explanation:
          "A visitor with excessive access could still read the register. Limit access and protect the backup too, because it contains the same sensitive records.",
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
        example:
          "A school discovers that retired accounts still appear in a staff directory. An analyst confirms which accounts remain active, an identity administrator updates access and a manager decides how future departures will be communicated.",
        prompt: "What should the analyst hand over?",
        explanation:
          "List affected account identifiers, the review time, evidence of active access and any unknowns. Avoid copying unrelated staff records into the ticket.",
      },
      {
        example: "",
        title: "Prevent, detect and recover",
        body: "A safeguard can serve more than one purpose. Prevention reduces the chance of harm, detection draws attention to changes and recovery restores a trustworthy service. Test each purpose separately. A notification may help someone respond quickly while doing nothing to undo a disclosure.",
        question:
          "The club receives a notice when someone changes sharing permissions. What does the notice itself provide?",
        answer: "Detection",
        alternative: "Automatic reversal of the change",
        feedback:
          "A person or an automated process must still assess the change and restore the intended setting.",
        prompt:
          "An exam system blocks invalid scores, flags late edits and keeps previous versions. Which control helps undo an accidental change?",
        explanation:
          "Use the earlier verified version to recover the correct value. Preserve subsequent valid edits. A warning can identify the change, but a trustworthy prior value makes correction possible.",
      },
      {
        example: "",
        title: "Residual risk",
        body: "After applying safeguards, ask what can still happen. Record the remaining risk, its owner and when it should be reviewed. A changed environment can make an old decision obsolete. For example, a library that starts a home delivery service may now hold addresses alongside loan records.",
        question: "What should trigger another review of the register?",
        answer: "Adding delivery addresses",
        alternative: "Changing the color of the library logo",
        feedback:
          "New personal information changes the possible consequences of disclosure. Reconsider collection, access and retention.",
        prompt:
          "A backup reduces downtime after file loss. What risk could the backup itself introduce?",
        explanation:
          "An additional copy can expose personal data if its permissions are too broad. Assign an owner, limit access and check both confidentiality and restore readiness during reviews.",
      },
      {
        example: "",
        title: "From observation to action",
        body: "Security teams need precise handoffs. Separate a fact observed in a system from a conclusion about its cause. Assign the next action to someone with authority and agree how completion will be demonstrated. A task marked closed is weak evidence if nobody checked the result.",
        question: "Which note is ready for follow-up?",
        answer:
          "Two departed staff accounts still show active status. Identity team to verify revocation today.",
        alternative: "Someone probably forgot to do their job.",
        feedback:
          "The first note states an observable condition, an owner and a deadline without guessing about blame.",
        prompt:
          "Rewrite “the app is broken” as a useful handoff for a fictional outage.",
        explanation:
          "At 09:15 two test accounts could sign in but received no submission receipt. The application owner will check delivery records by 09:45. Receipt failure alone does not establish lost work.",
      },
    ],
    resources: [
      {
        name: "NIST Cybersecurity Framework 2.0",
        url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
      },
      {
        name: "NIST SP 800-53 Rev. 5 · Security and privacy controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      },
      {
        name: "NIST SP 800-30 Rev. 1 · Risk assessments",
        url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf",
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
        example:
          "A design program opens a saved drawing, loads working data into memory and uses the processor to calculate changes. Saving writes a new version to storage. Some programs also keep temporary recovery copies on disk.",
        prompt: "Could a recovered file be older than the last edit?",
        explanation:
          "Yes. The last successful autosave may precede the final changes. Check its timestamp and contents before replacing an existing file.",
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
        example:
          "A text editor opens two documents. It could manage both in one process, or run separate processes. Inside a process, threads can perform work such as updating the display while a document is being saved.",
        prompt:
          "Does a count of two open windows establish a count of two processes?",
        explanation:
          "No. Window layout describes what the user sees. The application determines how it assigns work to processes and threads.",
      },
      {
        title: "File systems and permissions",
        body: "File systems organize folders, names and metadata. Read allows viewing a file, write allows changes and execute can permit running it. Access may also come through group membership or inherited folder rules.",
        question:
          "An intern can edit a report intended for viewing only through a shared team account. What deserves review?",
        answer: "Effective access across accounts and groups",
        alternative: "The report’s filename extension",
        feedback:
          "An extension describes a format. The identity and its combined permissions determine what actions are allowed.",
        example:
          "A tutor can edit a file through membership in a department group even after a direct grant is removed. Permissions may come from several places. Exact rules for inheritance and restrictions differ across operating systems.",
        prompt: "What evidence would confirm the change worked?",
        explanation:
          "Check effective access for the intended identity and verify expected actions on a disposable sample. Inspect group membership and inherited rules if the result differs.",
      },
      {
        example: "",
        title: "Storage and reuse",
        body: "Moving a file to a recycle bin usually leaves it recoverable through ordinary controls. Emptying that bin can remove its directory entry without ensuring all underlying copies are gone. Device type, encryption and organizational policy affect the right disposal procedure.",
        question: "A school is retiring a laptop. What should staff request?",
        answer: "Approved media sanitization and a record of completion",
        alternative: "A screenshot showing an empty desktop",
        feedback:
          "A tidy desktop says nothing about other profiles, cached files or storage outside that folder.",
        prompt:
          "A working tablet is being reassigned within the same school. Should staff always destroy the storage?",
        explanation:
          "No. The intended reuse, sensitivity, device capabilities and approved policy determine an appropriate method. Inventory the device and verify the chosen process before reassignment.",
      },
      {
        example: "",
        title: "Process identity",
        body: "The operating system evaluates actions using a process’s security context. Two people can start the same application but receive different file access. A background service may also have its own account. Give services only the rights needed for their specific jobs.",
        question:
          "A timetable service reads published schedules. Which permission fits that task?",
        answer: "Read access to the published schedule folder",
        alternative: "Permission to edit all staff records",
        feedback:
          "An application’s function defines its access needs. Broader access could enlarge the consequences of a fault.",
        prompt:
          "A document viewer runs under a teacher’s account. Why might the same file refuse to open under a student account?",
        explanation:
          "The accounts may have different group memberships and access rights. Compare the approved policy with effective access before changing anything. A file can be present without being readable by everyone.",
      },
      {
        example: "",
        title: "Files, paths and ownership",
        body: "A path describes how to locate an item. Ownership and permissions describe control over it. Copying a document can create a distinct object with different access rules at the destination. A folder name such as Private makes no promise about its actual settings.",
        question:
          "After copying a document into a team folder, what deserves a fresh check?",
        answer: "Who can read the destination copy",
        alternative: "Whether the filename stayed identical",
        feedback:
          "The source and destination can have different policies even when the bytes and name match.",
        prompt:
          "A shared folder contains a shortcut to a private report. Does seeing the shortcut establish access to the report?",
        explanation:
          "The shortcut points to a target. Access to the target depends on its own controls. Distinguish discovering a name from being allowed to open the underlying information.",
      },
    ],
    resources: [
      {
        name: "Microsoft · Processes and threads",
        url: "https://learn.microsoft.com/en-us/windows/win32/procthread/processes-and-threads",
      },
      {
        name: "NIST SP 800-53 Rev. 5 · Security and privacy controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      },
      {
        name: "NIST SP 800-88 Rev. 2 · Media sanitization",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf",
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
        body: "A unicast IP address identifies a network interface within its addressing context. DNS maps names to records such as IPv4 and IPv6 addresses. Cached answers can avoid a fresh lookup, and one name can map to many addresses.",
        question:
          "A browser reports a name resolution error before a connection starts. Which stage should support review first?",
        answer: "DNS lookup",
        alternative: "Page rendering",
        feedback:
          "The browser needs a destination before it can request the page. Rendering comes after content arrives.",
        example:
          "A school moves its site to a new server. One device receives the new address while another temporarily uses an earlier answer. A DNS resolver can reuse records until their cache lifetime expires, so the two observations can coexist.",
        prompt: "What detail should a support ticket include?",
        explanation:
          "Record when each lookup occurred, which name was requested and where the answer came from. Different answers alone do not establish malicious interference.",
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
        example:
          "A page loads text and a live audio feature. A service may value exact delivery for a document while prioritizing timely playback for audio. Protocol choice depends on the application and the guarantees layered on top of the transport.",
        prompt: "Can an application provide reliable delivery over UDP?",
        explanation:
          "Yes. An application protocol can supply its own acknowledgments and recovery. QUIC is an example that provides reliable streams over UDP.",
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
        example:
          "A library connects several computers to one switch. Their router links the local network to another site. If the external link fails, local services can still work when their supporting dependencies are available locally.",
        prompt: "What would make a local printer depend on an outside service?",
        explanation:
          "A cloud print queue or remote sign-in requirement could interrupt printing even while the printer is physically nearby.",
      },
      {
        example: "",
        title: "Time to live",
        body: "A DNS record’s time to live tells a cache how long the record may normally be reused. A resolver can discard it sooner. Updating the authoritative record does not instantly replace every stored answer. Planning a change requires allowing for the previous lifetime.",
        question:
          "A resolver cached a record for 300 seconds at 10:00. At 10:02, how much of that original lifetime remains?",
        answer: "180 seconds",
        alternative: "300 seconds",
        feedback:
          "Two minutes consume 120 seconds. A change elsewhere does not restart the lifetime of this cached copy.",
        prompt:
          "A resolver caches an address at 11:00 for ten minutes. The owner changes the address at 11:06. When is normal cache expiry?",
        explanation:
          "At 11:10, four minutes after the change. This assumes the record stayed in that cache and its original lifetime applied. Other resolvers may have cached it at different times.",
      },
      {
        example: "",
        title: "Layers of a connection",
        body: "TCP provides an ordered byte stream between endpoints. An application still defines the meaning of those bytes. TLS can protect application data in transit. A successful connection establishes only part of the story because the application can still deny a request.",
        question:
          "A server returns an HTTP permission error over HTTPS. Which stage clearly took place?",
        answer: "An application response arrived",
        alternative: "The user received the protected document",
        feedback:
          "A response can arrive successfully even when the request for access is denied.",
        prompt:
          "A browser establishes a protected connection but displays “temporarily unavailable.” What still might be wrong?",
        explanation:
          "A front-end service may be reachable while its database is unavailable. Transport success does not prove that all supporting services can complete the requested task.",
      },
      {
        example: "",
        title: "Map dependencies",
        body: "Draw devices as points and their required connections as lines. Add supporting services such as naming, identity and power. Two pathways that use the same power supply can fail together. Redundancy is strongest when alternative paths avoid important shared dependencies.",
        question:
          "Two switches share one power supply. What remains a common failure point?",
        answer: "The power supply",
        alternative: "The number of network cables",
        feedback:
          "Duplicating one component cannot protect against a failure that disables both copies.",
        prompt:
          "A backup internet circuit shares the same building entry as the first. Which failure might affect both?",
        explanation:
          "A damaged shared conduit could interrupt both links. Ask which physical routes, providers, power supplies and equipment are actually independent before counting the paths as redundant.",
      },
    ],
    resources: [
      {
        name: "IETF RFC 1034 · Domain names",
        url: "https://www.rfc-editor.org/rfc/rfc1034.txt",
      },
      {
        name: "IETF RFC 9293 · TCP",
        url: "https://www.rfc-editor.org/rfc/rfc9293.txt",
      },
      {
        name: "IETF RFC 9000 · QUIC",
        url: "https://www.rfc-editor.org/rfc/rfc9000.txt",
      },
      {
        name: "IETF RFC 8446 · TLS 1.3",
        url: "https://www.rfc-editor.org/rfc/rfc8446.txt",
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
        example:
          "A running app publishes a route without showing a home address. Several routes still start at the same building and end at a regular meeting spot. Repeated observations can reveal a pattern that one post would not.",
        prompt: "How could someone celebrate a milestone more privately?",
        explanation:
          "Share the distance or a personal best without the map, precise time or identifying landmarks. Review who can see earlier activities as well.",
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
        example:
          "An app needs microphone access during calls and photo access for a profile image. Some devices offer temporary permission or a selected-photo picker. These options can reduce access while keeping the feature useful.",
        prompt: "Would revoking a permission delete an image already uploaded?",
        explanation:
          "Usually no. A local permission controls future device access. Review the service’s deletion tools and retention policy for existing copies.",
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
        example:
          "A shared computer remembers a site preference and an active session. Both might use cookies, but losing the preference is merely inconvenient while exposing the session could let another user act under the wrong account.",
        prompt: "What should you do before leaving a shared device?",
        explanation:
          "Sign out through the service, close the browser and avoid saving credentials. Follow the device owner’s instructions for clearing local information.",
      },
      {
        example: "",
        title: "Linking clues",
        body: "Indirect identifiers are details that may identify someone when combined. A rare club role, event date and small town can narrow a group to one person. Check the whole release alongside information already available to the audience.",
        question:
          "A club publishes anonymous awards for its only graduating member. What is the privacy concern?",
        answer: "Readers may infer who received the award",
        alternative: "Removing the name always prevents identification",
        feedback:
          "Context can make a record recognizable. Broaden categories or obtain appropriate permission before publication.",
        prompt:
          "A photo has no location metadata, but a scoreboard shows a club name and event date. Which clues remain?",
        explanation:
          "Viewers could combine the club and date with a public fixture list. Review visible backgrounds and captions, alongside metadata, before posting.",
      },
      {
        example: "",
        title: "Permission review",
        body: "Separate permissions granted to installed apps from permissions granted to connected online services. Removing an app may leave a linked account authorization active. Review connections from the account’s official settings and consider which functions will stop if you revoke access.",
        question:
          "A calendar integration is no longer used. What should you review?",
        answer: "The account’s connected apps and granted scopes",
        alternative: "Only the phone’s home screen",
        feedback:
          "A removed shortcut does not show whether an online service still holds authorization.",
        prompt:
          "An app needs your calendar only during a two-week project. What should happen on the final day?",
        explanation:
          "Review the connected service, revoke unnecessary permissions and check what information it retained. The end of a project does not automatically end access unless expiry was configured.",
      },
      {
        example: "",
        title: "Browser storage boundaries",
        body: "Sites can store information in cookies, local storage and server records. Clearing browser data can remove local preferences and sign-in state while leaving server records intact. A shared browser profile also exposes information such as downloaded documents outside a private window.",
        question:
          "A private window closes after a PDF download. What still needs attention?",
        answer: "The file saved to the shared device",
        alternative: "Only the private tab history",
        feedback:
          "Downloaded files can remain after the browser session ends. Use approved storage and handle local copies appropriately.",
        prompt:
          "A private browser window is closed, but a document remains in Downloads. Why?",
        explanation:
          "Browser session cleanup and operating system file storage are different mechanisms. Follow approved handling rules for the downloaded copy and remember that the service may retain access logs.",
      },
    ],
    resources: [
      {
        name: "NIST Privacy Framework 1.0",
        url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.01162020.pdf",
      },
      {
        name: "MDN · Using HTTP cookies",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies",
      },
      {
        name: "NIST SP 800-63B-4 · Authentication",
        url: "https://pages.nist.gov/800-63-4/sp800-63b.html",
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
        example:
          "A student changes a reused password on a gaming service after a disclosure. Their email still uses the original password. Because email often receives recovery messages, protecting it deserves immediate attention too.",
        prompt: "What sequence would reduce further risk?",
        explanation:
          "Use trusted sign-in routes to secure email and other affected accounts promptly. Replace each reused password with a different one and review recovery details and active sessions.",
      },
      {
        title: "Authentication factors",
        body: "Authentication verifies identity. Authorization determines allowed actions. Factors include something you know, possess or are. Two knowledge checks do not provide the same independence as combining different categories.",
        question: "Which pairing uses distinct factor categories?",
        answer: "A password and a physical security key",
        alternative:
          "A password and a second memorized code entered directly on the same website",
        feedback:
          "Both memorized answers are knowledge factors. A physical key adds possession.",
        example:
          "A school uses a fingerprint to unlock a device that holds a sign-in credential. The device can verify the person locally and use its credential to authenticate to a service. The service need not receive a fingerprint image.",
        prompt: "Why does the implementation matter when counting factors?",
        explanation:
          "A biometric can activate a credential on a device. The actual sign-in design determines what the service verifies and whether an independent possession factor is involved.",
      },
      {
        title: "Passkeys and recovery",
        body: "A passkey uses a public key registered with the service and a private key managed by your device or provider. Your device verifies you locally. The credential is scoped to the relying party, which helps resist lookalike sites.",
        question: "Before replacing your only phone, what should you check?",
        answer: "Whether a second sign-in or recovery method works",
        alternative: "Whether the old phone’s wallpaper is synced",
        feedback:
          "Some passkeys sync and others are device-bound. Verify recovery while you still have access.",
        example:
          "A student uses a device-bound key for school and a synced passkey for another account. Replacing a device may affect these arrangements differently. Some organizations limit which recovery options students can register.",
        prompt: "How could you check readiness without locking yourself out?",
        explanation:
          "Keep the current device available and verify an approved second method through account settings. Ask the school for its recovery process before replacing equipment.",
      },
      {
        example: "",
        title: "Choosing a passphrase",
        body: "For a password that must be remembered, favor length and unpredictability. Several independently chosen unrelated words can be easier to recall than arbitrary characters. Avoid personal facts, familiar quotations and predictable substitutions. Follow the service’s requirements and change a secret when compromise is suspected.",
        question:
          "Which approach gives a better starting point for a vault passphrase?",
        answer: "Independently selected unrelated words",
        alternative: "A favorite quotation with a year attached",
        feedback:
          "A familiar phrase and personal date can be predictable even when the result looks long.",
        prompt:
          "A passphrase contains a school name, birthday and predictable punctuation. What weakness remains despite its length?",
        explanation:
          "The components follow a personal pattern. Prefer independently chosen words or a generated credential. Avoid sharing real secrets in classroom examples or strength-checking exercises.",
      },
      {
        example: "",
        title: "Recognizing unexpected approvals",
        body: "A push notification asks you to approve a login. Check whether you initiated the action and whether the service matches your request. Repeated notifications can pressure people into accepting one. Decline unexpected prompts and report them through a trusted channel.",
        question:
          "Three prompts arrive while you are reading a book. Which response fits?",
        answer: "Decline and contact account support independently",
        alternative: "Approve the last one to stop the notifications",
        feedback:
          "An approval can authorize someone else’s sign-in. Repetition does not establish legitimacy.",
        prompt:
          "A friend receives an approval request moments after a caller claims to be support. What should they check?",
        explanation:
          "Whether they initiated the sign-in themselves. Decline unfamiliar prompts, end the call and use a trusted route to contact support. Knowing that a prompt arrived does not authenticate a caller.",
      },
      {
        example: "",
        title: "Recovery codes",
        body: "Some services issue single-use backup codes. Treat them as confidential credentials. Store them somewhere protected that remains available if the primary device is lost. Providers differ in how new sets replace previous codes. Follow their instructions and confirm old copies are retired.",
        question: "Which storage plan handles the loss of a phone better?",
        answer:
          "A protected recovery copy accessible independently of the phone",
        alternative: "The only copy saved as a screenshot on that phone",
        feedback:
          "A recovery method should survive the event it is meant to address. Anyone with access to a valid code may be able to use it.",
        prompt: "Where might a recovery plan have a circular dependency?",
        explanation:
          "A backup code stored only in the very account it unlocks cannot help when access is lost. Choose an approved recovery option that remains accessible during that specific failure.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-63B-4 · Authentication",
        url: "https://pages.nist.gov/800-63-4/sp800-63b.html",
      },
      {
        name: "NIST SP 800-57 Part 1 Rev. 5 · Key management",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf",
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
        example:
          "A message appears in a familiar conversation and asks for a last-minute payment change. A familiar thread can lend credibility even when the account behind it is no longer trustworthy. Focus on the requested action and the usual approval process.",
        prompt: "Which detail should trigger a separate check?",
        explanation:
          "The change to payment instructions affects where money goes. Use the organization’s established verification procedure even when names and formatting look right.",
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
        example:
          "A text claims that a family member has lost a phone and needs urgent assistance. The emotional pressure makes it easy to skip normal checks. The sender’s knowledge of public details is weak proof of identity.",
        prompt: "How can you check while still taking the request seriously?",
        explanation:
          "Call the person using a previously saved number or contact a trusted family member. If there is a credible emergency, seek appropriate help directly.",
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
        example:
          "Someone reports a suspicious message after clicking a link. Opening a page, entering a password, sharing a verification code and downloading a file are different events. A clear account of what happened helps support choose an appropriate response.",
        prompt: "What should go in the first report?",
        explanation:
          "State the channel, approximate time, actions taken and categories of information shared. Leave out the actual passwords, codes and sensitive document contents.",
      },
      {
        example: "",
        title: "Independent verification",
        body: "Choose a contact route that existed before the message arrived. A phone number printed inside the disputed attachment can lead back to its sender. Use a saved directory or the organization’s official service and ask whether it made the request.",
        question:
          "A message includes a hotline and a link to confirm an account change. Which source is independent?",
        answer: "The support number in your existing official app",
        alternative: "The hotline included in the message",
        feedback:
          "The app provides a contact source separate from the disputed message. Stop if the contact asks for a password or sign-in code.",
        prompt:
          "A message asks you to verify its authenticity by replying with a code. What should you do instead?",
        explanation:
          "Keep the code private. Open the service independently and check account notices through its official support route. A reply goes back to the disputed channel.",
      },
      {
        example: "",
        title: "Impersonation across channels",
        body: "A message may be followed by a call that repeats the same story. Two channels can still have a single source. A voice, photograph or caller ID can mislead. End the contact and initiate a separate conversation through a route you already trust.",
        question:
          "A caller quotes the text you just received. What has that established?",
        answer: "The caller knows the message contents",
        alternative: "The caller works for the named organization",
        feedback:
          "Shared details connect the communications but do not independently establish the sender’s identity.",
        prompt:
          "A supposed coach requests a roster from an unfamiliar number. What would count as separate confirmation?",
        explanation:
          "Use the school directory to contact the coach and confirm both the request and their authorization. Even a genuine coach may need an approved way to receive sensitive information.",
      },
      {
        example: "",
        title: "Reporting without spreading harm",
        body: "Use an approved reporting feature or contact support independently. Preserve relevant details according to their instructions. Avoid sending an active suspicious link to a group chat. A short factual report makes it easier for others to respond without increasing exposure.",
        question: "Which message is more useful to a school support team?",
        answer:
          "I entered my school password at 14:10 after a delivery text. I have secured my account.",
        alternative: "Here is my password so you can check it.",
        feedback:
          "The first report identifies the exposure and actions already taken. Support staff should not need the password.",
        prompt:
          "Write a useful report for a suspicious attachment you did not open.",
        explanation:
          "At 12:20 I received an unexpected attachment claiming to be an invoice. I left it unopened and used the official report feature. This describes observed facts without circulating the file.",
      },
    ],
    resources: [
      {
        name: "FTC · Recognizing phishing",
        url: "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams",
      },
      {
        name: "NIST SP 800-63B-4 · Authentication",
        url: "https://pages.nist.gov/800-63-4/sp800-63b.html",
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
        example:
          "A student installs an update between classes, but the device still shows a restart reminder. Some fixes take effect only after restarting. An update plan needs a way to verify completion, especially on devices used continuously.",
        prompt: "What would count as evidence of completion?",
        explanation:
          "Use the official update screen to check the installed version and any outstanding actions after restarting. Record failures for follow-up rather than assuming the download finished the job.",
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
        example:
          "A café offers free access. A modern HTTPS connection typically protects page contents in transit even on public Wi-Fi. The network can still observe some connection information, and a fraudulent site can also use HTTPS.",
        prompt: "What does checking the site address add?",
        explanation:
          "It helps verify that the browser is communicating with the service you intended. A secure connection to the wrong domain can still deliver a misleading page.",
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
        example:
          "A photo collection has an original, an external copy and an off-site copy. A recovery test opens files from several dates and checks whether albums, names and important metadata survived. A count of files alone cannot answer those questions.",
        prompt: "Why use a separate restore location?",
        explanation:
          "It protects the current collection during the test and lets you compare restored material against known originals without overwriting them.",
      },
      {
        example: "",
        title: "Lost devices",
        body: "Screen locks slow unauthorized use while encryption protects stored information under specified conditions. Neither guarantees protection for an unlocked device. Before a loss, learn your device’s official recovery options and your organization’s reporting process. After a loss, notify the appropriate owner promptly.",
        question:
          "A managed tablet goes missing. What information helps the school act?",
        answer: "Device identifier, last known location and approximate time",
        alternative: "The student’s unlock code in a group message",
        feedback:
          "The identifier helps authorized staff locate the correct inventory entry. Sharing credentials would expose another sensitive detail.",
        prompt: "Why could a device inventory help even before a loss?",
        explanation:
          "It links an asset identifier to an owner, support contact and expected safeguards. Record only necessary details in an approved location. An inventory should never contain a list of unlock codes.",
      },
      {
        example: "",
        title: "Sharing in public places",
        body: "Public spaces add physical risks to network risks. Screens may be visible to bystanders, unattended devices can be taken and shared printers may retain documents. Choose a private place for sensitive work, keep devices in sight and lock the screen when stepping away.",
        question:
          "A student needs to read a private assessment on a crowded train. Which action addresses nearby viewers?",
        answer: "Wait for privacy or shield the display",
        alternative: "Switch to a different wireless network",
        feedback:
          "Changing network connections cannot prevent someone nearby from reading the screen.",
        prompt:
          "A student uses a trusted hotspot but leaves a laptop unlocked in a café. What protection is missing?",
        explanation:
          "Locking and physical supervision. Someone nearby could use the signed-in session directly. A trusted network does not change what an unattended screen reveals.",
      },
      {
        example: "",
        title: "How much work could disappear?",
        body: "A recovery point objective describes the maximum amount of recent work a service aims to lose, expressed in time. Actual recovery depends on the last usable copy and any replayable changes. Measure what can be restored rather than relying on the backup schedule alone.",
        question:
          "A failure occurs at 16:00. The latest usable snapshot is from 13:00 with no later records. How much time is at risk?",
        answer: "Three hours",
        alternative: "One hour because backups were scheduled hourly",
        feedback:
          "The schedule does not establish that later copies succeeded. Changes after 13:00 may need to be recreated.",
        prompt:
          "A club can tolerate losing at most two hours of changes. Its only usable copy is five hours old. How far outside the target is it?",
        explanation:
          "Three hours beyond the objective. Review successful restore points and any approved transaction recovery options. More frequent scheduling alone does not prove a copy can be restored.",
      },
    ],
    resources: [
      {
        name: "FTC · Public Wi-Fi",
        url: "https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know",
      },
      {
        name: "NIST SP 800-34 Rev. 1 · Contingency planning",
        url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf",
      },
      {
        name: "NIST SP 800-53 Rev. 5 · Security and privacy controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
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
        example:
          "A printing exception for an exhibition is still active months later. Its original owner has moved teams. A rule can outlive its purpose when nobody records why it exists or when it should be reconsidered.",
        prompt: "What belongs in a useful exception record?",
        explanation:
          "Document the permitted business activity, responsible owner, approval, scope, review date and a way to reverse the change safely.",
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
        example:
          "A school has separate classroom, administration and guest zones. Classroom devices need a print service shared with staff. An exception for that service should preserve the boundary protecting unrelated records.",
        prompt: "How could a diagram make that requirement clear?",
        explanation:
          "Draw the authorized print flow with its source, destination and purpose. Keep the student records service outside that flow and document who approves changes.",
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
        example:
          "A remote worker connects to an approved gateway. Depending on configuration, some traffic may pass through the tunnel while other requests travel directly. Ask which destinations the policy covers before assuming all traffic follows one path.",
        prompt: "Where does the VPN’s protection end?",
        explanation:
          "At the tunnel endpoints. Beyond the gateway, protection depends on other controls such as end-to-end TLS between the application and its service.",
      },
      {
        example: "",
        title: "Rule lifecycle",
        body: "Before changing a boundary rule, list legitimate users, dependencies and expected service behavior. Arrange an approved change window and define what evidence would trigger rollback. Afterward, compare expected outcomes with service reports and document any unexpected effects.",
        question: "A rule owner leaves before review. What should the team do?",
        answer: "Assign a new accountable reviewer and reassess the need",
        alternative: "Assume the exception must be permanent",
        feedback:
          "Ownership is needed for a defensible decision. Check dependencies before changing a rule that may still support a service.",
        prompt:
          "What would count as a good rollback trigger for a boundary change?",
        explanation:
          "For a fictional library, failure of the approved checkout test after the change could trigger the agreed rollback. Define the owner and verification steps before the change starts.",
      },
      {
        example: "",
        title: "Trust and identity",
        body: "Network location gives useful context but does not establish a person’s identity. A managed device can be used by people with different jobs. Pair boundary rules with application authorization so reaching a service does not grant access to every record it holds.",
        question:
          "Two staff members share a network. Who should see a confidential report?",
        answer: "Only identities with an approved need for that report",
        alternative: "Every user on the staff network",
        feedback:
          "A network zone can narrow reachability. Resource permissions must still reflect the user’s responsibilities.",
        prompt:
          "A staff laptop is on the school network, but its user has left the payroll team. Should location preserve payroll access?",
        explanation:
          "No. Recheck the current role and resource permissions. An approved device and network can still be used by someone with no current business need for payroll data.",
      },
      {
        example: "",
        title: "Certificate warnings",
        body: "A warning can reflect an expired certificate, an incorrect device clock or an identity mismatch. The error alone does not identify the cause. Pause sensitive activity and give support the exact warning and time through an approved channel. Avoid sharing private page contents.",
        question:
          "Several managed devices report the same expired service certificate. What should the owner review?",
        answer: "The service certificate’s validity and renewal status",
        alternative: "Whether users prefer another browser theme",
        feedback:
          "A shared expiry warning warrants checking certificate management. Users should wait for a verified resolution.",
        prompt:
          "A replacement certificate was issued yesterday but users still see an expiry warning. What might be incomplete?",
        explanation:
          "Issuance and deployment are different steps. The service owner should confirm what certificate each intended service actually presents and check the relevant names and validity dates.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-207 · Zero trust architecture",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf",
      },
      {
        name: "NIST SP 800-53 Rev. 5 · Security and privacy controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      },
      {
        name: "IETF RFC 8446 · TLS 1.3",
        url: "https://www.rfc-editor.org/rfc/rfc8446.txt",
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
        example:
          "A payroll service protects stored records with a managed encryption service. It also signs monthly statements so recipients can check origin. These jobs have different key lifecycles, permissions and recovery needs.",
        prompt:
          "Why keep the signing and encryption responsibilities separate?",
        explanation:
          "Access to recover payroll records should not automatically grant authority to issue official statements. Separate purposes support narrower access and clearer accountability.",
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
        example:
          "Two editions of a newsletter have the same visible wording but different embedded metadata. Their file digests differ. This indicates different input bytes, but it does not explain the difference or establish intent.",
        prompt: "Does a mismatch prove deliberate tampering?",
        explanation:
          "No. Re-exporting, corruption or an unauthorized change could explain it. Pause distribution and confirm the expected edition with the publisher through a trusted channel.",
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
        example:
          "A school renews the certificate for its main website but forgets a separate learning portal. A certificate must cover the actual host being visited. Organizations track services separately even when a single certificate covers several names.",
        prompt: "What should a renewal checklist include?",
        explanation:
          "Record covered names, service owners, renewal dates and an independent check that each intended service presents a valid certificate after deployment.",
      },
      {
        example: "",
        title: "Key management over time",
        body: "Inventory each key’s purpose, owner, authorized users and retirement plan. Rotation introduces new key material for future operations, but historical records may still require access to earlier decryption keys. Use established managed services and test recovery before retiring needed material.",
        question:
          "Before retiring an old storage key, what should the owner confirm?",
        answer:
          "All required records remain recoverable under the approved plan",
        alternative: "Only that a new key exists",
        feedback:
          "A new key does not automatically make older encrypted copies readable. Retention and recovery requirements determine the transition.",
        prompt:
          "An archive must stay readable for years. What question belongs in its retirement review?",
        explanation:
          "Can authorized staff restore the oldest required record using the approved recovery process? Record dependencies and test access before retiring any required key material.",
      },
      {
        example: "",
        title: "What a signature establishes",
        body: "Successful verification provides evidence that the signed bytes correspond to a particular signing key. Trust in the publisher also depends on how the key was associated with that publisher and whether it remains trustworthy. Signed statements can still contain factual errors.",
        question:
          "An authentic signed notice gives an outdated date. What does verification establish?",
        answer: "The signed content verifies under the selected key",
        alternative: "The announced date is necessarily correct",
        feedback:
          "Integrity and origin checks do not fact-check a document. Verify current information with the responsible publisher.",
        prompt:
          "A valid signed calendar is replaced by a newer signed edition. Can both signatures verify?",
        explanation:
          "Yes. Verification alone need not establish which copy is current. Confirm the official version and publication date with the publisher before relying on a time-sensitive document.",
      },
      {
        example: "",
        title: "Trust chains",
        body: "A browser can use intermediate certificates to connect a site certificate to a trusted root. It checks additional conditions such as the requested host name and validity dates. Different devices may have different trust stores. A successful check on one device is useful but limited evidence.",
        question:
          "A site fails validation on a managed tablet. What is the responsible next step?",
        answer:
          "Ask support to review the chain, device trust settings and time",
        alternative:
          "Accept an unknown certificate because another device worked",
        feedback:
          "A difference between devices calls for diagnosis. Keep existing trust protections in place while support investigates.",
        prompt:
          "Why might a certificate valid for one school service fail for another?",
        explanation:
          "Its listed names may cover only the first service. Shared ownership or similar branding does not automatically extend identity coverage to a different host.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-57 Part 1 Rev. 5 · Key management",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf",
      },
      {
        name: "IETF RFC 8446 · TLS 1.3",
        url: "https://www.rfc-editor.org/rfc/rfc8446.txt",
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
        body: "A virus replicates by attaching to a host such as a program or document. A worm can spread between systems. A Trojan disguises its purpose, while spyware collects information without consent. These descriptions can overlap. Unusual behavior is a lead to investigate.",
        question:
          "A security report confirms an app secretly collects browsing records. Which label describes that behavior?",
        answer: "Spyware",
        alternative: "Backup utility",
        feedback:
          "The decisive clue is covert collection. The same app could also have been disguised as a useful tool.",
        example:
          "An app promises a calculator but also records activity without consent. Its disguise describes how it appeared to users, while its collection behavior describes what it does. Categories can overlap and may not capture the full impact.",
        prompt: "Which facts are more useful than a label alone?",
        explanation:
          "Record the observed behavior, information potentially exposed, affected devices and timing. Avoid guessing about capabilities for which no evidence exists.",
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
        example:
          "A vendor ends support for connected cameras. Changing credentials and limiting network access still help, but neither creates future security updates. The organization needs an owner who tracks support dates and plans replacement.",
        prompt: "What belongs in the device inventory?",
        explanation:
          "Record the model, owner, approved function, update status, support deadline and replacement plan. Keep detailed inventories available only to authorized staff.",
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
        example:
          "A team restores files after a ransomware incident. Students can open their documents again, but the review of possible data theft is unfinished. Restoring availability and evaluating confidentiality require different evidence.",
        prompt: "What should the status report say?",
        explanation:
          "Describe what has been restored, what validation succeeded and what information exposure remains under review. Give a time for the next update without claiming unsupported certainty.",
      },
      {
        example: "",
        title: "Interpreting symptoms",
        body: "A slow computer, unfamiliar pop-up or sudden battery drain can be associated with harmful software, ordinary updates or hardware faults. Record timing and recent changes and use approved support channels. A diagnosis should account for both confirming and conflicting evidence.",
        question:
          "A laptop slows down during a scheduled backup. What conclusion is justified?",
        answer: "The backup is a plausible explanation worth checking",
        alternative: "The slowdown proves a malware infection",
        feedback:
          "A symptom has multiple possible causes. Compare the timing with trusted activity records before classifying it.",
        prompt:
          "A device becomes hot during video editing and cools afterward. What evidence would change your assessment?",
        explanation:
          "Repeated overheating at idle or trusted security alerts could justify a separate review. Compare like workloads and report persistent abnormal behavior to qualified support.",
      },
      {
        example: "",
        title: "Containment and service impact",
        body: "A connected device may support a physical function such as entry assistance. Before interrupting that service, response staff must understand the safety implications and arrange an alternative where necessary. Preapproved plans define who can make urgent decisions and who must be notified.",
        question:
          "An unreliable device supports an accessible entrance. What must the response include?",
        answer: "A safe alternative and coordination with facilities",
        alternative:
          "An assumption that interruption has no physical consequences",
        feedback:
          "Digital decisions can affect physical access. Coordinate containment with people responsible for safety and continuity.",
        prompt:
          "A camera is both a security tool and part of a public safety process. Who should take part in a containment decision?",
        explanation:
          "The authorized response lead and people responsible for physical operations should assess the impact together. Establish a safe alternative and record the decision.",
      },
      {
        example: "",
        title: "Recovery acceptance",
        body: "Define success before returning a service to normal use. Check the restored version, permissions, supporting applications and representative user tasks. Monitor for renewed disruption and record follow-up actions. A successful backup job and a successful business recovery are different milestones.",
        question:
          "A restored folder opens but every user can read private files. Is recovery complete?",
        answer: "No, correct permissions and verify authorized access first",
        alternative: "Yes, because every file is readable",
        feedback:
          "Recovery must preserve required confidentiality and integrity as well as availability.",
        prompt:
          "A class folder has been restored. Propose a small acceptance test before reopening it.",
        explanation:
          "Use fictional student and teacher roles. Confirm allowed work opens, unrelated private work remains inaccessible and a new submission can be saved and retrieved.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-83 Rev. 1 · Malware terminology",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf",
      },
      {
        name: "NIST · Ransomware resources",
        url: "https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/ransomware",
      },
      {
        name: "NIST SP 800-61 Rev. 3 · Incident response",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf",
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
        example:
          "At 10:00 a collector reports receiving 500 events. The dashboard shows only 420 searchable records for the same period. Before calling the difference lost data, consider delays, duplicate removal, filters and whether both counters measure the same thing.",
        prompt: "How could the team narrow the gap?",
        explanation:
          "Pick a known record and trace its identifier from source to storage to display. Compare equivalent time windows and account for filtered or combined entries before estimating loss.",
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
        example:
          "An office temporarily changes hours during exams. Overnight access rises from two sessions to thirty. A baseline built only from holidays makes the rise look more unusual than a comparison with previous exam periods.",
        prompt: "Would matching an exam pattern settle every alert?",
        explanation:
          "No. Check whether the users, resources and approvals also fit the pattern. A plausible schedule explains timing without automatically explaining every action.",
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
        example:
          "An alert rule catches 8 of 10 confirmed incidents and also flags 12 harmless events. Of 20 alerts, only 8 represent incidents. This creates a workload problem even though the rule detects most known incidents.",
        prompt: "What fraction of the alerts were correct?",
        explanation:
          "Eight divided by twenty gives 40% precision. Eight divided by ten gives 80% recall. The two percentages answer different questions about the same rule.",
      },
      {
        example: "",
        title: "Coverage versus volume",
        body: "An event count measures activity. Coverage asks whether the right systems and event types are represented. In a fictional fleet, nine of ten expected servers send logs. Even 90% source coverage might be inadequate if the missing server handles all sign-ins. Track coverage by critical function alongside totals.",
        question:
          "Nine sources send routine events, but the identity service is missing. Which issue deserves prompt review?",
        answer: "The missing identity visibility",
        alternative: "Whether the graph should use a different color",
        feedback:
          "Authentication activity could be invisible despite a busy dashboard. Prioritize the missing critical function.",
        prompt:
          "A dashboard received twice as many events today but half as many sources reported. Is coverage better?",
        explanation:
          "Event volume cannot answer that. Identify the missing sources, their criticality and the types of events still arriving. Repeated records from one active source can mask a major gap elsewhere.",
      },
      {
        example: "",
        title: "Independent evidence",
        body: "Two alerts may repeat the same source observation. Check where each signal came from before calling them independent. A badge record and an application event can offer different perspectives, but shared identifiers and clock accuracy still need verification. Document uncertainty where sources disagree.",
        question:
          "An email and dashboard tile both summarize one log entry. How many underlying observations are confirmed?",
        answer: "One",
        alternative: "Two independent observations",
        feedback:
          "The number of displays does not increase the number of original events. Preserve the source record identifier.",
        prompt:
          "An alert, a ticket and a text notification share one source event ID. How should you count them?",
        explanation:
          "Count one original observation and three ways it was communicated. Look for separate evidence before treating them as corroboration. Record the shared identifier for later reconciliation.",
      },
      {
        example: "",
        title: "Measure a tuning decision",
        body: "Precision measures how many positive predictions were correct. Recall measures how many known positive cases were found. Use the earlier example of 8 correct alerts out of 20 and 10 known incidents as your baseline. A quieter rule can improve precision while reducing recall. Evaluate changes on comparable labeled cases and consider the consequences of missing a serious event before approving the change.",
        question:
          "A new rule catches 6 of 10 incidents and produces 2 false alarms. What happens to recall compared with 8 of 10?",
        answer: "It falls from 80% to 60%",
        alternative: "It rises to 75%",
        feedback:
          "Six of ten known incidents were found. Six of eight alerts were correct, which is 75% precision.",
        prompt:
          "A rule generates 15 alerts. Nine are correct and three additional incidents were missed. Calculate both measures.",
        explanation:
          "Precision is 9 divided by 15, or 60%. Recall is 9 divided by the 12 known incidents, or 75%. These values describe this labeled sample and may shift as activity changes.",
      },
    ],
    resources: [
      {
        name: "NIST Cybersecurity Framework 2.0",
        url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
      },
      {
        name: "OWASP · Logging",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
      },
      {
        name: "Scikit-learn · Precision and recall",
        url: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_fscore_support.html",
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
        example:
          "Source A records 14:05 at UTC+02:00. Source B records 12:07 UTC. Reading the displayed hours without time zones reverses their apparent order. Keep original values alongside any normalized timeline.",
        prompt: "Which record came first if both clocks were accurate?",
        explanation:
          "Subtract two hours from the first timestamp. Source A recorded 12:05 UTC, two minutes before source B. This ordering still does not prove causation.",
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
        example:
          "A help desk receives a failed-login alert during a password reset and a successful administrator change outside a maintenance window. A success label describes the operation’s result. It tells us little about whether the user was entitled to perform it.",
        prompt: "Which questions should guide priority?",
        explanation:
          "Consider potential impact, change approval and the reliability of the evidence. A successful unauthorized change may deserve priority over a failed routine action.",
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
        example:
          "Two fictional records share device LAB-04. One lists actor A and a document view. The other lists actor B and a permission change. A classroom computer can have several users during a day. Similar location and timing alone create a weak link.",
        prompt: "What could strengthen the timeline?",
        explanation:
          "Compare reliable actor references and non-secret interaction identifiers within the same system. Avoid using raw session cookies or access tokens as convenient matching fields.",
      },
      {
        example: "",
        title: "Clock uncertainty",
        body: "Normalization aligns time zones but cannot repair a clock that runs late. If two event times differ by only a few seconds and their possible clock errors overlap, avoid stating a definite order. Session sequence numbers or a trusted transaction history may help resolve it.",
        question:
          "A reads 09:00:01 and B reads 09:00:03 UTC. Both clocks may be off by five seconds. What is defensible?",
        answer: "Their real order is uncertain",
        alternative: "A definitely occurred first",
        feedback:
          "The possible intervals overlap. Use the timestamps as estimates until another reliable record clarifies their order.",
        prompt:
          "Two clocks have an error bound of two seconds each. Their timestamps are twelve seconds apart. Can the order reverse within those bounds?",
        explanation:
          "No. Even the combined four-second uncertainty is smaller than the gap. The earlier event remains earlier under those assumptions, though order still does not prove causation.",
      },
      {
        example: "",
        title: "Severity and confidence",
        body: "Severity describes potential consequences. Confidence expresses how strongly the evidence supports an interpretation. A high-impact report with weak evidence can justify rapid verification without justifying a public claim. Record both dimensions and the specific fact needed to reduce uncertainty.",
        question:
          "A single unverified report suggests private records were visible. What is appropriate?",
        answer: "Promptly verify the report while labeling it unconfirmed",
        alternative: "Classify it as harmless solely because confidence is low",
        feedback:
          "Potential harm and evidence strength are separate. Assign a reviewer and handle the report confidentially.",
        prompt:
          "A confirmed typo affects one public heading. An unconfirmed access report involves medical records. How should you describe the difference?",
        explanation:
          "The typo has strong evidence but limited apparent impact. The second report has uncertain evidence but potentially serious consequences. It deserves prompt, discreet verification.",
      },
      {
        example: "",
        title: "Redacting a case report",
        body: "An analyst may need timestamps, outcomes and a case-specific identifier without exposing names or credentials. Keep original evidence in authorized storage. Prepare a separate minimized copy for teaching or wider review and inspect free-text fields for accidental secrets before sharing.",
        question: "Which teaching record is appropriate to share after review?",
        answer: "A fictional actor label, rounded time and event outcome",
        alternative: "A full session token beside a real student name",
        feedback:
          "The learning task can be completed with synthetic fields. A token can grant access and does not belong in a classroom handout.",
        prompt:
          "A teaching log contains an anonymous actor label but a free-text comment names a pupil. Is the log ready?",
        explanation:
          "No. Review free text and embedded metadata as well as structured fields. Prefer a fully fictional replacement when the lesson does not require personal records.",
      },
    ],
    resources: [
      {
        name: "OWASP · Logging",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
      },
      {
        name: "NIST SP 800-53 Rev. 5 · Security and privacy controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      },
      {
        name: "NIST SP 800-61 Rev. 3 · Incident response",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf",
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
        example:
          "A team stores its emergency instructions only inside the application that might fail. During a tabletop exercise the facilitator declares the sign-in service unavailable. The team loses both the instructions and the approved contact list.",
        prompt: "What should the exercise change?",
        explanation:
          "Maintain an approved alternative way to reach current instructions. Assign someone to update the alternate copy and test that authorized staff can reach it during an outage.",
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
        example:
          "A shared workstation shows suspicious behavior during a timed assessment. Staff must protect student work and limit possible spread. A preapproved plan identifies an alternate workstation and names the person authorized to isolate the affected one.",
        prompt: "What should the incident log capture?",
        explanation:
          "Record the observation, decision owner, time, action, expected impact and result. Include the reason for any deviation from the plan and who needs an update.",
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
        example:
          "A restored portal accepts submissions, but confirmation emails are delayed. The service owner decides whether this is a partial recovery or a blocking fault using agreed criteria. Technical teams report test results and remaining limitations separately.",
        prompt: "What should a student-facing update include?",
        explanation:
          "Say which actions work, whether work is being saved, how students can verify receipt and when the next update will arrive. Avoid speculation about the cause.",
      },
      {
        example: "",
        title: "Response as an ongoing process",
        body: "NIST’s current incident response guidance connects preparation to Govern, Identify and Protect. Detect, Respond and Recover describe active incident work. Improvement feeds back into every area. These functions can overlap. For example, restoring a service may expose a monitoring gap that needs immediate investigation.",
        question:
          "An exercise exposes outdated contact information. When should improvement begin?",
        answer: "Assign a correction and retest it as soon as practical",
        alternative: "Wait for a real incident to repeat the problem",
        feedback:
          "An exercise is already useful evidence. Learning should influence preparation before another disruption.",
        prompt:
          "A recovery drill reveals that nobody owns the contact list. What would close the gap?",
        explanation:
          "Name an owner and alternate, schedule a review and run a follow-up exercise with the primary contact unavailable. Document whether the alternate route worked.",
      },
      {
        example: "",
        title: "Evidence stewardship",
        body: "A chain of custody records who handled evidence, when it changed hands, where it was stored and why it was accessed. Protect original records and use authorized working copies for review. Evidence procedures vary by organization and legal context, so involve qualified staff where required.",
        question:
          "A record moves from support to the response team. Which detail makes the handoff traceable?",
        answer: "Identifier, sender, receiver, time and transfer purpose",
        alternative: "Only the total number of open tickets",
        feedback:
          "A documented transfer connects the item to its handlers. A case count cannot establish custody.",
        prompt:
          "An officer hands a sealed evidence item to another authorized reviewer. What should both be able to reconstruct afterward?",
        explanation:
          "Which item moved, who transferred and received it, the date and time, its condition and the approved purpose. Follow local procedures for signatures and secure storage.",
      },
      {
        example: "",
        title: "Close the improvement loop",
        body: "A review should identify contributing conditions, identify a practical change and name who will check its impact. Avoid vague actions such as be more careful. Choose a test that would have caught the original gap, then schedule a review after implementation.",
        question: "Which action is most verifiable?",
        answer:
          "Service owner will test confirmation delivery during next month’s restore drill",
        alternative: "Everyone should improve reliability",
        feedback:
          "The first action has an owner, a test and a time. Record the measured result and reopen the issue if necessary.",
        prompt:
          "A review recommends testing the backup contact number. What would demonstrate improvement?",
        explanation:
          "In a supervised drill, make the primary route unavailable and verify the alternate reaches the intended responder in the agreed time. Record failures and schedule corrective action.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-61 Rev. 3 · Incident response",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf",
      },
      {
        name: "NIST Cybersecurity Framework 2.0",
        url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
      },
      {
        name: "NIST SP 800-34 Rev. 1 · Contingency planning",
        url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf",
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
        body: "A browser sends HTTP requests and receives responses. HTTPS uses TLS to protect data in transit. For ordinary HTTP and HTTPS pages, an origin combines scheme, host and port. Browser isolation limits how pages can read content from other origins.",
        question:
          "Two pages use HTTPS on the same host but different ports. Do they share an origin?",
        answer: "No, the port differs",
        alternative: "Yes, the host is enough",
        feedback:
          "All three components need to match. An origin boundary is distinct from a user’s account permissions.",
        example:
          "A school site serves /classes and /clubs using the same HTTPS host and port. These paths normally share an origin. A separate grades subdomain has a different host and therefore a different origin even if it shares branding.",
        prompt: "Can different paths alone isolate sensitive records?",
        explanation:
          "No. The application still needs to authorize each operation. Browser origin rules and record-level permissions address different boundaries.",
      },
      {
        title: "Session protection",
        body: "A session links multiple requests to a signed-in user. Cookies can carry a session identifier. For ordinary websites, Secure limits cookie transmission to HTTPS, HttpOnly restricts script access and SameSite helps limit cross-site sending. Sign-out should invalidate the session server-side.",
        question: "Which cookie attribute limits access by page scripts?",
        answer: "HttpOnly",
        alternative: "Secure alone",
        feedback:
          "Secure controls transport. HttpOnly reduces exposure to scripts. Neither replaces access checks on the server.",
        example:
          "An application stores a session reference in an HttpOnly cookie. Page scripts cannot read that cookie through the usual JavaScript cookie API, but the browser can still attach it to eligible requests. The server must evaluate each requested operation.",
        prompt: "Why is a cookie flag insufficient for authorization?",
        explanation:
          "A cookie can identify a session, while permissions depend on the action and resource. The server must decide whether this account can perform this action now.",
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
        example:
          "Two students are both allowed to read assignments. Each should see only their own feedback. A role check confirms that someone is a student but cannot decide which feedback record belongs to them. The policy needs a relationship between the user and the resource.",
        prompt: "How would you express the rule in plain language?",
        explanation:
          "Permit a student to read feedback assigned to that student. Define separate rules for authorized staff and deny access when required ownership information is missing.",
      },
      {
        example: "",
        title: "Reading a response",
        body: "HTTP status codes summarize request outcomes. A 401 generally indicates missing or invalid authentication credentials. A 403 indicates that the server understood the request and refuses it. Services may use a 404 to avoid disclosing a resource’s existence. Codes alone rarely identify the exact policy decision.",
        question:
          "An application returns 403 for a report. What can you infer from that code alone?",
        answer: "The server refused the request",
        alternative: "The report was definitely deleted",
        feedback:
          "A refusal does not establish deletion. Authorized support staff can review application context to explain the decision.",
        prompt:
          "A previously visible resource returns 404. Which explanations should a support note leave open?",
        explanation:
          "It may have moved, become unavailable or been intentionally hidden by access policy. Report the request context and time without asserting deletion from the code alone.",
      },
      {
        example: "",
        title: "Ending a session",
        body: "A browser can remove a local cookie at logout while server-side session state remains active. For centrally managed sessions, invalidate the server record as part of sign-out. Plan for inactivity expiry, explicit sign-out and lost devices. Different applications may maintain independent sessions even with shared sign-in.",
        question:
          "After a shared computer session, which design supports reliable sign-out?",
        answer: "End the server session and clear its local identifier",
        alternative: "Hide the account name on the page",
        feedback:
          "A display change has no effect on authorization state. Verify logout through the application’s approved session tests.",
        prompt:
          "A school uses one sign-in provider and several independent apps. Why might signing out of one app be insufficient?",
        explanation:
          "Each application can manage its own session. Confirm the school’s documented logout behavior and use its official sign-out options for a shared computer.",
      },
      {
        example: "",
        title: "Authorization test matrix",
        body: "Write permitted and denied outcomes before implementing a feature. Use synthetic records with different owners and explicitly cover read, edit and delete actions. Include a missing-owner case. Automated checks should verify both the response and whether protected data changed.",
        question:
          "A test passes when a student reads their own feedback. What important case remains?",
        answer: "A different student must be denied that same record",
        alternative: "The first student can choose a profile color",
        feedback:
          "Testing one permitted case does not show that the boundary between two users is enforced.",
        prompt:
          "For a read-only report, name three different expected outcomes to test with fictional identities.",
        explanation:
          "The assigned reader may view it, another reader may not view it and the assigned reader may not edit it. Check that denied edits leave stored information unchanged.",
      },
    ],
    resources: [
      {
        name: "MDN · Same-origin policy",
        url: "https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy",
      },
      {
        name: "MDN · Using HTTP cookies",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies",
      },
      {
        name: "IETF RFC 9110 · HTTP semantics",
        url: "https://www.rfc-editor.org/rfc/rfc9110.txt",
      },
      {
        name: "OWASP · Authorization",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      },
      {
        name: "OWASP · Session management",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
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
        example:
          "A school moves a timetable from a self-managed server to a hosted application. The provider now maintains more of the underlying system, but school staff still choose who can publish changes and how former users lose access.",
        prompt: "How can the school avoid an ownership gap?",
        explanation:
          "List each task, the party responsible, the evidence available and a contact for unresolved issues. Confirm the agreement covers backups, administration and incident communication.",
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
        example:
          "A team shares a folder with a temporary reviewer. The reviewer also belongs to an older group that has permanent access. Expiring a new direct link may leave the older access path intact.",
        prompt: "How would you verify access really ended?",
        explanation:
          "Review effective permissions through direct grants, inherited settings and group memberships. Confirm the intended result with a controlled access check and record the outcome.",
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
        example:
          "A service account changes a cloud access rule at 11:40. A deployment record lists the same account, but the recorded release window ends at 11:30. The team needs to reconcile those records before naming the responsible person.",
        prompt: "What else should the team check?",
        explanation:
          "Review approved job histories, time zones, release identifiers and documented extensions. An automated account label on its own does not identify the human decision maker.",
      },
      {
        example: "",
        title: "Cloud service models",
        body: "Infrastructure as a service typically leaves the customer managing guest operating systems. Platform as a service shifts much of the runtime management to the provider. Software as a service supplies a finished application. Exact responsibilities still depend on the service and contract, particularly for data, identities and configuration.",
        question:
          "Which model typically leaves customers responsible for patching a virtual machine’s guest operating system?",
        answer: "Infrastructure as a service",
        alternative: "A fully managed software application",
        feedback:
          "The guest operating system is usually customer-managed in an infrastructure service. Verify the terms for managed add-ons.",
        prompt:
          "A provider installs operating system updates. Which decisions might still belong to the customer?",
        explanation:
          "The customer may still choose approved users, sharing rules and what information is uploaded. Confirm each responsibility in the service agreement rather than extrapolating from one managed task.",
      },
      {
        example: "",
        title: "Sharing a copy",
        body: "Cloud access controls govern resources within their scope. A permitted recipient may have downloaded a copy before a grant expired. Limit what is shared initially, set handling expectations and determine whether external copies need follow-up. Avoid promising that revoking one link erases every copy.",
        question:
          "An expired report link stops working. What remains uncertain?",
        answer: "Whether an earlier recipient retained a downloaded copy",
        alternative:
          "Whether the expired link still works in the confirmed test",
        feedback:
          "The test establishes the current link behavior. It cannot account for every copy made before expiry.",
        prompt:
          "What could reduce exposure before a temporary reviewer receives access?",
        explanation:
          "Provide a minimized copy containing only required fields, limit access to a named identity and agree on handling after review. Expiry reduces future access, but cannot retract knowledge already gained.",
      },
      {
        example: "",
        title: "Independent recovery access",
        body: "A backup may exist in a different storage location yet depend on the same sign-in system as production. A single identity outage can therefore block both systems. Document recovery dependencies, authorize restricted emergency procedures and exercise them under supervision.",
        question:
          "Both storage locations use the same unavailable identity provider. Which dependency was missed?",
        answer: "Access to the recovery environment",
        alternative: "The color of the backup dashboard",
        feedback:
          "A separate copy is useful only if authorized responders can reach and restore it under the expected failure conditions.",
        prompt:
          "A recovery plan requires a phone directory available only behind the failed sign-in service. What should change?",
        explanation:
          "Provide a protected alternative contact method that authorized responders can reach during the outage. Include it in a rehearsal and give someone responsibility for maintaining it.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-145 · Cloud computing",
        url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf",
      },
      {
        name: "NIST SP 800-53 Rev. 5 · Security and privacy controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      },
      {
        name: "NIST SP 800-34 Rev. 1 · Contingency planning",
        url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf",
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
        example:
          "A staff member moves to a new department. Their main role changes immediately, but older group memberships, delegated inbox rights and active sessions may follow separate processes. A role change needs to cover every relevant system.",
        prompt: "What would demonstrate that the move is complete?",
        explanation:
          "Compare current effective rights with the approved new role. Document justified exceptions with end dates and verify that obsolete access has ended, including relevant active sessions.",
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
        example:
          "A tutor can access reports only while assigned to a current class. The job role may remain tutor after the term ends. A time-sensitive assignment must therefore be checked as well as the general role.",
        prompt: "What if the assignment directory is unavailable?",
        explanation:
          "For a policy requiring verified assignment, withhold access until the condition can be established. Provide a support route and use only approved emergency procedures where applicable.",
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
        example:
          "An engineer receives one hour of approved maintenance access. A newly issued session might remain valid after the role expires if the service does not recheck access. Temporary privileges require a clear end condition for existing sessions too.",
        prompt: "What should an access review look for after the hour?",
        explanation:
          "Verify the elevated rights are absent from new decisions and that relevant sessions no longer permit elevated actions. Review the audit trail against the original task.",
      },
      {
        example: "",
        title: "Nonhuman identities",
        body: "Scheduled jobs and integrations may have their own identities. They need owners, narrow permissions and a defined retirement process. A person leaving the organization should trigger reassignment of any services they owned. Disabling a service without checking its dependencies can interrupt essential work.",
        question:
          "A reporting job belongs to a departing administrator. What should the team arrange?",
        answer: "Transfer ownership and review the job’s required access",
        alternative: "Leave it unowned because it runs automatically",
        feedback:
          "Automation still needs accountable maintenance. Verify that the job uses an appropriate service identity and continues only for an approved purpose.",
        prompt:
          "A monthly reporting service still has its original project lead as owner. Which items should a replacement owner verify?",
        explanation:
          "Review the business purpose, current permissions, approved schedule, data recipients and retirement criteria. Check that the service continues only for a documented need.",
      },
      {
        example: "",
        title: "Decision tables",
        body: "List each condition in its own column. For a rule requiring both tutor status and active assignment, there are four combinations of true and false. Only one permits access. Add rows for unknown values to prevent missing information from being treated as approval.",
        question:
          "An active assignment is confirmed but tutor status is unknown. What does this rule require?",
        answer: "Withhold access pending verification",
        alternative: "Approve based on the assignment alone",
        feedback:
          "Both conditions must be confirmed. Partial evidence is insufficient for this rule.",
        prompt:
          "A tutor is signed in but no longer assigned to the class. Which condition failed?",
        explanation:
          "Authentication may still be valid. The required relationship with the class is missing, so the authorization decision should deny access to its reports.",
      },
      {
        example: "",
        title: "Emergency access",
        body: "An emergency procedure provides a controlled response when routine access is unavailable. Define qualifying circumstances, who may invoke it, logging, notification and post-use review. Test the process before a crisis. Emergency access should remain limited in duration and scope.",
        question:
          "Which record best supports accountability after emergency access?",
        answer:
          "The responsible person, reason, activation time, actions and closure",
        alternative: "A note that somebody fixed the issue",
        feedback:
          "The review needs to reconstruct authority and activity. Preserve necessary evidence while excluding secrets.",
        prompt: "Why rehearse emergency access if nobody has needed it yet?",
        explanation:
          "A rehearsal can reveal an unreachable approver, outdated contact or missing audit record. Follow approved test procedures and verify that temporary rights end afterward.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-53 Rev. 5 · Security and privacy controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      },
      {
        name: "OWASP · Authorization",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      },
      {
        name: "NIST SP 800-63B-4 · Authentication",
        url: "https://pages.nist.gov/800-63-4/sp800-63b.html",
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
        example:
          "A tutoring app plans to send audio to a transcription provider. A useful diagram shows recording, upload, processing, storage and deletion. Include temporary files and support access. Each transition raises a question about who can use the audio and for what purpose.",
        prompt:
          "Which design change could avoid a sensitive transfer entirely?",
        explanation:
          "Offer a text submission option when audio is unnecessary. Compare accessibility needs and ensure students who need audio still have an appropriate supported path.",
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
        example:
          "A student project places a private credential in a browser build setting. Although it is absent from the page text, any value bundled for the browser reaches a client device. A server can keep private credentials in protected storage and expose only the intended operation.",
        prompt: "What must the server still decide?",
        explanation:
          "Authenticate the requester as appropriate and authorize the requested operation. A server-held credential alone does not decide which users should be allowed to use the service.",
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
        example:
          "A release contains a dependency update and a change to report permissions. Both compile successfully. The team still needs evidence about the origin of the dependency and whether the new authorization rules behave correctly.",
        prompt: "Which evidence belongs in the release record?",
        explanation:
          "Record the reviewed change, component versions, source information, results for allowed and denied actions, approver and a recovery plan. Keep supporting evidence available to authorized reviewers.",
      },
      {
        example: "",
        title: "Security acceptance criteria",
        body: "Translate risks into observable requirements. Specify an actor, a protected resource, an allowed action and what must happen if conditions are missing. A statement such as protect recordings is difficult to test. A precise condition lets engineers and teachers agree on expected behavior.",
        question: "Which requirement can a team test directly?",
        answer:
          "Only assigned tutors may play a recording, and unassigned tutors receive no audio",
        alternative: "Recordings should be very secure",
        feedback:
          "The explicit rule defines both an allowed and a denied outcome. Use fictional accounts and sample audio to verify them.",
        prompt: "Rewrite “protect project drafts” as a testable requirement.",
        explanation:
          "Only the owner and assigned reviewer may read a draft. Only the owner may edit it. When the owner is unknown, withhold access and record the failure for support.",
      },
      {
        example: "",
        title: "Safe error reporting",
        body: "Users need to know what went wrong and how to retry. Support teams may need more context. Separate a short user message from protected diagnostic records and connect them using a non-secret reference. Avoid recording passwords, access tokens or raw private submissions in either location.",
        question: "Which message belongs on a failed submission screen?",
        answer:
          "Submission failed. Keep your draft and contact support with reference A17.",
        alternative:
          "A full internal trace containing the submission and credentials",
        feedback:
          "A reference supports troubleshooting while limiting exposure. Review internal logs separately for sensitive information.",
        prompt:
          "What should happen if the support reference itself grants access to a private case?",
        explanation:
          "Treat it as sensitive and change the design. A shared diagnostic reference should identify an issue without authorizing access. Require separate identity and permission checks for the underlying case.",
      },
      {
        example: "",
        title: "Rollback decisions",
        body: "A safe rollback must consider stored data as well as code. A new application version may write records in a form that older software cannot read. Before release, rehearse recovery with fictional data, agree when to pause rollout and establish how to preserve work created after the change.",
        question:
          "A new version changes the data format. Which test matters before approving rollback?",
        answer:
          "Verify the recovery plan preserves and reads records created after the change",
        alternative: "Confirm only that the old interface opens",
        feedback:
          "Opening a screen cannot establish that recent work survives a rollback. Data compatibility is a separate recovery requirement.",
        prompt:
          "An update adds a required field. What example should a recovery exercise include?",
        explanation:
          "A record created after the update with that field populated. Verify that the recovery procedure preserves its meaning and that older records remain usable too.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-218 · Secure Software Development Framework",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf",
      },
      {
        name: "OWASP · Secrets management",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
      },
      {
        name: "OWASP · Logging",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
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
        example:
          "A public schedule is combined with private accessibility requests to plan room assignments. A wider audience needs room information but has no need to see the reasons for each assignment. The original planning file and public schedule need different handling.",
        prompt: "How would you prepare the public version?",
        explanation:
          "Create a separate export containing only the approved scheduling fields. Review the exported contents, including notes, hidden columns and metadata, before releasing it.",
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
        example:
          "A school publishes a table with total attendees and the number in each large group. Suppressing one small group may still reveal its size if readers subtract the visible counts from the total. Review related releases together.",
        prompt:
          "If the total is 52 and published groups account for 51, what can readers infer?",
        explanation:
          "The remaining group contains one attendee if the groups are exhaustive and disjoint. Consider combining categories or revising the release to avoid that inference.",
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
        example:
          "A project deletes records from its primary database but earlier exports remain in team folders. Backups may also retain copies until scheduled expiry. A disposal plan should address each location and define what happens if older data is restored.",
        prompt: "How could the team check its retention process?",
        explanation:
          "Trace a fictional record through primary storage, exports and recovery procedures. Compare observed behavior with policy, record exceptions and assign a responsible owner.",
      },
      {
        example: "",
        title: "Purpose and audience",
        body: "Ask why each recipient needs each data element. A legitimate purpose for collecting information does not automatically authorize sharing it for another reason. Record the intended purpose, audience and retention period. Consult the relevant privacy lead when a proposed use falls outside that scope.",
        question:
          "A teacher collected contact details for emergency notices. What should happen before unrelated outreach?",
        answer: "Review the new purpose and applicable permissions",
        alternative: "Assume every use is allowed because the data exists",
        feedback:
          "A new purpose can change expectations and obligations. Establish an appropriate basis before reuse.",
        prompt:
          "A team collected accessibility information to allocate rooms. Does the entire event mailing list need that information?",
        explanation:
          "No. Participants usually need room details. Share only the fields required for that purpose and keep accommodation details limited to the people responsible for support.",
      },
      {
        example: "",
        title: "Pseudonyms and linkage",
        body: "Replacing names with codes can limit direct exposure while still allowing records to be connected. Keep any reidentification key separately protected, limit who may use it and consider whether dates or unique attributes could identify someone without the key. Choose aggregate reporting when individual histories are unnecessary.",
        question:
          "The same code appears in every weekly report. What remains possible?",
        answer: "Linking entries about the same coded participant over time",
        alternative: "A guarantee that no histories can be connected",
        feedback:
          "A stable code deliberately preserves linkage. A dataset can remain sensitive after names are removed.",
        prompt:
          "A table replaces names with numbers but contains exact birthdays and small team names. What should a reviewer consider?",
        explanation:
          "Those details could identify individuals through combination. Remove unnecessary attributes, broaden categories and assess what the intended audience already knows.",
      },
      {
        example: "",
        title: "Restoring without reviving expired records",
        body: "Restoring a backup can reintroduce records that were removed after the backup was created. Build an approved reconciliation step into recovery before returning data to routine use. Respect preservation obligations and protect any deletion records that support this step.",
        question:
          "A restored dataset contains an expired record with no applicable hold. What should happen before normal use?",
        answer: "Apply the approved retention process to the restored data",
        alternative:
          "Reset every record’s retention period to the restore date",
        feedback:
          "A restore date does not automatically restart the original purpose or retention rule. Reconcile records according to policy.",
        prompt:
          "A backup contains records covered by a preservation requirement and unrelated expired records. What should the team do?",
        explanation:
          "Confirm the scope with responsible staff, preserve covered material and follow approved handling for other records. Document exceptions and avoid indiscriminate changes.",
      },
    ],
    resources: [
      {
        name: "NIST Privacy Framework 1.0",
        url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.01162020.pdf",
      },
      {
        name: "NIST SP 800-53 Rev. 5 · Security and privacy controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      },
      {
        name: "NIST SP 800-88 Rev. 2 · Media sanitization",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf",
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
        example:
          "An enrollment portal can be unavailable for an hour in summer with limited disruption, while the same outage on deadline day could prevent hundreds of submissions. A useful scenario identifies the time period and the people who rely on the service.",
        prompt: "Which assumption could change the impact estimate?",
        explanation:
          "An approved alternative submission route or a deadline extension could reduce harm. Record whether those options actually exist and who can activate them.",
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
        example:
          "A team buys insurance to reduce some financial consequences of an outage. Students could still miss deadlines, support staff may still need overtime and some costs could be excluded. Risk sharing often covers only part of the impact.",
        prompt: "What responsibility stays with the service owner?",
        explanation:
          "Maintain continuity plans, understand exclusions and decide how remaining consequences will be handled. Verify actual terms with the appropriate experts.",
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
        example:
          "A recovery exercise takes 150 minutes against a two-hour goal. The team spends 40 minutes waiting for approval, 80 minutes restoring and 30 minutes validating. Separating stages reveals possible improvements without skipping necessary checks.",
        prompt: "How far over target was the exercise?",
        explanation:
          "Two hours equals 120 minutes. The exercise exceeded that by 30 minutes. A faster approval route might help, but it must be rehearsed and measured again.",
      },
      {
        example: "",
        title: "Uncertainty in estimates",
        body: "When evidence is sparse, explain the range of plausible outcomes and the assumptions behind each one. A likelihood label such as possible needs an agreed time horizon. Numeric ranking systems can help compare cases, but an arbitrary score does not establish a measured probability.",
        question:
          "Two teams both report medium likelihood. What should you align before comparing them?",
        answer: "Definitions, evidence and assessment period",
        alternative: "The color used for the label",
        feedback:
          "A monthly estimate and a five-year estimate answer different questions even when their labels match.",
        prompt:
          "An impact estimate assumes all 500 students submit during the final hour. How could you communicate uncertainty?",
        explanation:
          "State the assumption and compare plausible lower and higher demand scenarios. Use appropriate aggregate history to refine the estimate and explain how an alternate submission route changes the consequence.",
      },
      {
        example: "",
        title: "Accepting a risk",
        body: "An authorized person may accept a remaining risk after considering alternatives. A useful record gives the reason, expected exposure, safeguards, decision owner and review triggers. Acceptance is a deliberate choice that needs review when assumptions change. Silence on an overdue ticket does not document that choice.",
        question:
          "A temporary exception expires when a replacement arrives. Delivery slips. What is appropriate?",
        answer: "Reassess exposure and seek a documented decision",
        alternative: "Treat the previous approval as permanent",
        feedback:
          "The decision was tied to a particular period. A delay changes the assumptions that justified it.",
        prompt:
          "A team accepts a risk while a temporary manual check operates. What should trigger a review before the planned date?",
        explanation:
          "Loss of the manual check changes the remaining exposure. Notify the risk owner and reassess available safeguards instead of relying on an approval based on outdated conditions.",
      },
      {
        example: "",
        title: "Meaningful metrics",
        body: "A percentage needs a numerator, denominator, period and clear selection rule. If a team tests only its easiest services, a high pass rate can obscure uncertainty about critical services. Report coverage and results together and explain which services remain outside the test.",
        question:
          "Four out of four tested services pass, but six others were never tested. What can the team claim?",
        answer:
          "All tested services passed, with 40% of the ten services tested",
        alternative: "All ten services meet the target",
        feedback:
          "A perfect result in a partial sample cannot establish performance for the remaining six services.",
        prompt:
          "Six tests pass out of eight attempted, but twenty services were in scope. Give both rates.",
        explanation:
          "The test pass rate is 75%. Coverage is 40% if each attempt represents a different service. Twelve services remain untested and their results are unknown.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-30 Rev. 1 · Risk assessments",
        url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf",
      },
      {
        name: "NIST Cybersecurity Framework 2.0",
        url: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
      },
      {
        name: "NIST SP 800-34 Rev. 1 · Contingency planning",
        url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf",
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
        example:
          "The fictional change ticket lists storage maintenance from 08:12 to 08:30 UTC. The administrator grant appears at 08:14. It overlaps the window but falls outside the work described. The two denied sign-ins lack account references.",
        prompt: "Write one sentence that keeps the uncertainty visible.",
        explanation:
          "An administrator grant was recorded during storage maintenance, but the ticket does not authorize it and the available records do not identify the actor. Keep the sign-ins as separate observations.",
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
        example:
          "The incident lead approves removal of the unauthorized privilege. Students still need the portal. Assign the identity team to verify revocation, a service owner to check submissions and a separate recorder to preserve the decision history.",
        prompt: "What would justify reconsidering the containment scope?",
        explanation:
          "A second affected account, persistent elevated access or evidence of additional unauthorized changes would warrant escalation. Preserve the new observations and ask the lead to reassess impact.",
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
        example:
          "The incident update must serve two audiences. Students need reliable submission instructions and support contacts. The response team needs technical evidence, responsible owners and outstanding tasks. Use separate messages so operational details stay with the people who need them.",
        prompt: "Draft a student-facing update without speculation.",
        explanation:
          "Submissions are working in our latest check. Please keep your receipt and contact support if it is missing. We will post another update at 10:00 UTC. Only promise an update the team has agreed to provide.",
      },
      {
        example: "",
        title: "Reconcile new evidence",
        body: "Recall the 08:14 administrator grant outside the approved scope of storage maintenance. At 09:10 a delayed audit record arrives. Its event time is 08:14 UTC and its actor is an automated provisioning service. The service owner confirms that several jobs use that identity. Update the timeline using the event time and retain the receipt time to explain why the first report lacked this detail.",
        question: "What can the updated report now say?",
        answer:
          "The audit record identifies a service account, while the initiating person remains unconfirmed",
        alternative:
          "The last technician on duty must have initiated the change",
        feedback:
          "A shared service identity narrows the investigation. It does not identify a human. Review approved job records with the system owner.",
        prompt:
          "The delayed audit record and an earlier alert both reference the same change ID. Should the timeline show two separate grants?",
        explanation:
          "Treat them as evidence about one change unless independent records establish another. Preserve both receipt times and note why the timeline was revised.",
      },
      {
        example: "",
        title: "Assess the evidence gap",
        body: "At 09:20 investigators learn that report-view events are missing between 08:13 and 08:17. The unauthorized 08:14 grant occurred inside this gap. Other records show normal service availability. Availability monitoring cannot establish which records were viewed. Document the blind interval and ask the relevant owners about alternative authorized evidence.",
        question:
          "How should the principal be briefed about private record access?",
        answer:
          "The available records cannot rule out access during the four-minute gap",
        alternative: "Normal availability proves that no report was viewed",
        feedback:
          "A monitoring gap limits confidence. State the missing interval and the next review action without asserting that a disclosure occurred.",
        prompt:
          "A successful login appears at 08:15 in the gap. Does it establish whether the signed-in person opened a report?",
        explanation:
          "No. Login and report access are different events. The login narrows the timeline, but the missing report-view records still limit the conclusion.",
      },
      {
        example: "",
        title: "Final review and prevention",
        body: "At 10:00 the team confirms that an incorrect role mapping was corrected. The gap in report-view evidence from 08:13 to 08:17 remains unresolved. Prepare a closure recommendation that separates verified repairs, unresolved impact and preventive work. Assign an identity owner to test role mappings and a monitoring owner to check event coverage during the next exercise.",
        question: "Which outcome shows the preventive work actually helped?",
        answer:
          "A rehearsal detects a missing event source and rejects an unapproved role change",
        alternative: "A new policy document was uploaded",
        feedback:
          "The rehearsal demonstrates behavior against both earlier gaps. Keep the unresolved exposure question assigned for appropriate follow-up even after service recovery.",
        prompt:
          "Write a closing sentence that separates service recovery from unresolved exposure.",
        explanation:
          "Portal access and submission tests passed after the role correction. Report access during the evidence gap remains undetermined, and the incident lead has assigned a follow-up review.",
      },
    ],
    resources: [
      {
        name: "NIST SP 800-61 Rev. 3 · Incident response",
        url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf",
      },
      {
        name: "OWASP · Logging",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
      },
      {
        name: "OWASP · Authorization",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      },
    ],
  },
];
