import { Link, useSearchParams } from "react-router-dom";
import { PrintButton, Links } from "./Activities";
import { Users } from "lucide-react";

const guides = [
  [
    "Individuals",
    "A safer week online",
    "Choose one account that would be difficult to lose. Keep its name and credentials private.",
    "Check that a trusted recovery method still works.",
    "Enable a passkey or multifactor authentication when supported.",
    "Review active sessions and sign out old devices you recognize but no longer use. Follow official recovery guidance for unknown sessions.",
    "A message says your account is locked. Where will you check?",
    "Use the official app or a saved address. Do not use the alert’s link.",
    "Review the next account on your list next week.",
    5,
  ],
  [
    "Students",
    "Protect your schoolwork",
    "Use a fictional class project. Never bring real grades, passwords or private chats to this exercise.",
    "Decide who needs to edit and who only needs to read.",
    "List an approved backup location and how to check a saved file opens.",
    "Sign out of shared computers. Report unusual sign-ins privately to school support.",
    "A classmate asks for your login to upload their work. What else could you offer?",
    "Help them find the official submission or recovery page. Never share your login.",
    "Show a trusted adult where to report a suspicious school message.",
    7,
  ],
  [
    "Families",
    "A family verification plan",
    "Agree on two trusted people to call when someone asks for urgent help. Keep contact details off shared worksheets.",
    "Pause before responding to requests for money, codes or secrecy.",
    "Call the person on a previously saved number. If unavailable, ask another trusted contact.",
    "Agree that anyone can report a mistake without punishment. Handle urgent danger through local emergency services.",
    "A relative sends a message from a new number asking for money. How do you check?",
    "Call their previously known number. Do not rely on a voice, profile photograph or family detail alone.",
    "Rehearse the plan with a different family member next month.",
    6,
  ],
  [
    "Older adults",
    "Take your time with unexpected calls",
    "Practice with a trusted person. Keep this guide near the phone. Nobody needs to see your banking or account information.",
    "Say “I will contact the organization myself.” End the call.",
    "Find the number on a statement or card you already have. Use another trusted phone if necessary.",
    "Do not share a login code or install a remote access app for an unexpected caller. Ask someone you trust to sit with you.",
    "A caller knows your address and says your bank needs you to move money. What do you do?",
    "Stop. Call your bank directly using the number on your card. If you moved money, contact the bank immediately.",
    "Keep verified support contacts in a place you can easily reach.",
    6,
  ],
  [
    "Schools",
    "Run a classroom decision lab",
    "Use a fictional school portal. Give students the roles of reporter, reviewer and note-taker. No student should disclose a personal incident.",
    "Read the case and list only what can be observed.",
    "Separate confirmed facts from guesses. Decide who may verify an account change.",
    "Write a private report with a time, action and missing evidence. Follow safeguarding procedures for real disclosures.",
    "A portal records an administrator change during a storage repair. Does the timing prove approval?",
    "No. Ask the designated school administrator to verify the scope of the change request.",
    "Repeat with another scenario and ask students to explain what evidence changed their answer.",
    20,
  ],
  [
    "Small businesses",
    "Verify a payment change",
    "Use a fictional supplier. Assign one person to receive requests and another to review changes where possible.",
    "Pause invoices with changed destination details.",
    "Confirm using the supplier number already in your records. Log the verification outcome without account numbers.",
    "Require an independent approval for sensitive changes. A sole trader can arrange a second check with the provider before paying.",
    "The request is in an old email thread. Can you skip the call?",
    "No. An existing mailbox can be compromised. Verify independently even if a deadline is near.",
    "Review supplier contacts and rehearse a fraud report with staff.",
    19,
  ],
  [
    "Community organizations",
    "Keep volunteer data private",
    "Invent a community event. Assign a coordinator, a temporary volunteer and a data owner.",
    "Collect only details needed to run the event. Separate sensitive requests from general schedules.",
    "Share limited views with named volunteers and set a review date.",
    "After the event, check access has ended and apply the organization’s retention policy.",
    "A volunteer wants to reuse the attendance list for a new group. What needs checking?",
    "Confirm the new purpose, permissions and applicable privacy requirements with the responsible owner first.",
    "Check whether any exported copies are still needed and who controls them.",
    18,
  ],
] as const;

export function Community() {
  const [params, set] = useSearchParams();
  const selected =
    guides.find((g) => g[0] === params.get("group")) || guides[0];
  const [group, title, intro, a, b, c, caseText, response, follow, course] =
    selected;
  return (
    <div className="hub">
      <p className="eyebrow">CyberSentinel Community</p>
      <h2>Digital safety workshops</h2>
      <p>
        Choose a free 15-minute activity. Work alone or use the printable guide
        with a group. You can use these materials without collecting names or
        personal stories.
      </p>
      <div
        className="flex flex-wrap gap-2 my-5"
        role="group"
        aria-label="Choose an audience"
      >
        {guides.map(([name]) => (
          <button
            key={name}
            aria-pressed={group === name}
            className={"btn " + (group === name ? "primary" : "")}
            onClick={() => set({ group: name }, { replace: true })}
          >
            {name}
          </button>
        ))}
      </div>
      <article key={group} className="panel print-sheet">
        <div className="flex gap-2 justify-between flex-wrap items-center">
          <p className="eyebrow flex items-center gap-2">
            <Users size={19} />
            CyberSentinel · {group}
          </p>
          <PrintButton label="Print guide or save PDF" />
        </div>
        <h2 className="my-3">{title}</h2>
        <h3>1. Get ready · 2 minutes</h3>
        <p>{intro}</p>
        <h3>2. Practice · 6 minutes</h3>
        <ol>
          {[a, b, c].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="callout">
          <h3>3. Discuss · 5 minutes</h3>
          <p>{caseText}</p>
          <details className="no-print">
            <summary>Show discussion guide</summary>
            <p>{response}</p>
          </details>
          <p className="only-print">Suggested response — {response}</p>
        </div>
        <h3>4. Choose a follow-up · 2 minutes</h3>
        <p>{follow}</p>
        <p className="only-print">
          Free resources at
          https://hypexellion1.github.io/CyberSentinel-Project/#/community
        </p>
        <Link to={"/academy/" + course + "/1"} className="source no-print">
          Open the related Academy lesson →
        </Link>
      </article>
      <Links
        items={[
          ["/protect", "Practice with ScamGuard"],
          ["/help", "Recovery guidance"],
          ["/research", "Evaluate learning"],
        ]}
      />
    </div>
  );
}
