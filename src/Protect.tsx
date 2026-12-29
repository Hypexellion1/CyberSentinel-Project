import { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Mail, LifeBuoy } from "lucide-react";
import { Cases, Links } from "./Activities";

// Ask about observable cues only. No raw communications, identifiers or URLs.
const signals = [
  [
    "A password, recovery code or sign-in approval is requested",
    "Never share a password or verification code. Decline unexpected prompts. Secure the account immediately if you already approved one.",
  ],
  [
    "The sender wants money, gift cards or a change to payment details",
    "Pause the payment. Check with the person or supplier using a contact saved before this request. For work payments, use the normal approval process.",
  ],
  [
    "Someone wants remote control of a device or an app installed",
    "End the conversation. Get help from a trusted technician or your organization’s support team through its usual channel.",
  ],
  [
    "A link, QR code or attachment arrived unexpectedly",
    "Leave it unopened. Check the request by opening the official app yourself. QR codes can lead to unverified sites too.",
  ],
  [
    "The sender or reply address looks unfamiliar or inconsistent",
    "A familiar display name is weak evidence. Contact the supposed sender through a known directory or existing number.",
  ],
  [
    "There is a deadline, threat or demand for secrecy",
    "Pause and involve someone you trust. Urgency can discourage independent checks, even when the message looks professional.",
  ],
  [
    "A prize, refund or job offer seems unexpected",
    "Verify the offer through the organization’s official contact. Do not pay to receive a supposed prize or share identity documents with an unverified sender.",
  ],
  [
    "The message asks for private records or personal information",
    "Verify the recipient, purpose and approved sharing method before disclosing any information.",
  ],
];
const channels = ["Email", "Text message", "Phone call", "Social media"];
function Guard({ channel }: { channel: string }) {
  const [picked, set] = useState<number[]>([]);
  const [review, show] = useState(false);
  return (
    <section className="panel">
      <div className="flex gap-3 items-center">
        <Mail className="text-blue-400" />
        <h2>{channel === "Email" ? "MailGuard" : channel + " review"}</h2>
      </div>
      <p>
        {channel === "Email"
          ? "Check the full sender and reply address without opening links or files. "
          : channel === "Phone call"
            ? "Hang up before verifying. Caller ID can be misleading. "
            : channel === "Text message"
              ? "An existing message thread does not prove who sent the latest text. "
              : "A friend’s real profile can be compromised. "}
        Keep the message private. This guide only uses the boxes you select and
        clears them when you leave.
      </p>
      <fieldset className="my-4">
        <legend className="font-semibold">
          What did you notice? Select all that apply.
        </legend>
        {signals.map(([s], i) => (
          <label
            className="flex gap-3 items-start border-b border-slate-500/30"
            key={s}
          >
            <input
              type="checkbox"
              checked={picked.includes(i)}
              onChange={(e) => {
                show(false);
                set(
                  e.target.checked
                    ? [...picked, i]
                    : picked.filter((n) => n !== i),
                );
              }}
            />
            {s}
          </label>
        ))}
      </fieldset>
      <div className="flex gap-3 flex-wrap">
        <button className="btn primary" onClick={() => show(true)}>
          Show guidance
        </button>
        <button
          className="btn"
          onClick={() => {
            set([]);
            show(false);
          }}
        >
          Clear answers
        </button>
      </div>
      <div role="status">
        {review && (
          <div className="callout mt-4">
            <h3 className="mt-0">
              {picked.length
                ? "Pause and verify independently"
                : "No warning signs selected"}
            </h3>
            <p>
              This checklist cannot confirm authenticity or inspect senders,
              links or files. Even a message with no obvious warning signs can
              be fraudulent.
            </p>
            <ul>
              {signals.map(
                ([, tip], i) => picked.includes(i) && <li key={i}>{tip}</li>,
              )}
            </ul>
            <p>
              Use a known contact or the official app. Report suspicious
              messages through the service’s reporting feature or your school or
              workplace support team.
            </p>
            <Link className="btn w-fit" to="/help">
              Already responded? Get help
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
export function Protect() {
  const [channel, set] = useState("Email");
  return (
    <div className="hub">
      <p className="eyebrow">CyberSentinel Protect</p>
      <h2>ScamGuard</h2>
      <p>
        Check a suspicious request without sending us the message. No account or
        inbox access needed.
      </p>
      <Links
        items={[
          ["/help", "I already responded"],
          ["/safety", "Digital safety check"],
          ["/academy/6/1", "Learn about fraud"],
        ]}
      />
      <div
        className="flex gap-2 flex-wrap mb-4"
        role="group"
        aria-label="Message type"
      >
        {channels.map((c) => (
          <button
            className={"btn " + (channel === c ? "primary" : "")}
            key={c}
            aria-pressed={channel === c}
            onClick={() => set(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <Guard key={channel} channel={channel} />
      <h2 className="mt-8 mb-4">Practice spotting scams</h2>
      <Cases
        items={[
          {
            scene:
              "A familiar supplier emails new payment instructions just before closing time. What would you do?",
            choices: [
              "Reply to the thread to confirm",
              "Call the number in the existing supplier record",
            ],
            correct: 1,
            reason:
              "An email account can be compromised. An independent call avoids relying on the same channel.",
          },
          {
            scene:
              "A text says your parcel needs a small delivery fee. You are expecting a package.",
            choices: [
              "Check the order in the retailer’s app",
              "Follow the text’s payment link",
            ],
            correct: 0,
            reason:
              "Expecting a parcel makes a request plausible. Only the actual order record can help confirm its status independently.",
          },
          {
            scene:
              "A caller claiming to be support asks you to read a login code.",
            choices: [
              "Read it if the caller knows your name",
              "Hang up and use the official support channel",
            ],
            correct: 1,
            reason:
              "A name is not proof of identity. Keep sign-in codes private even when the caller sounds helpful.",
          },
          {
            scene:
              "A friend’s social account asks for urgent help and insists on secrecy.",
            choices: [
              "Call your friend on their usual number",
              "Trust the profile photo",
            ],
            correct: 0,
            reason:
              "An independent conversation can confirm whether your friend sent the message. Involve a trusted adult if someone pressures or threatens you.",
          },
        ]}
      />
      <a
        className="source"
        href="https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"
      >
        FTC guidance on phishing ↗
      </a>
    </div>
  );
}

const emergencies = [
  [
    "I sent money or shared card details",
    "Contact your bank, payment service or gift card issuer immediately through its official app or the number on your card. Report fraud and ask about freezing the card, reversing the payment or stopping a transfer. Recovery is not guaranteed.",
    "Keep transaction references and receipts. Avoid anyone asking for an upfront fee to recover money.",
  ],
  [
    "I shared a password, code or approval",
    "Use a trusted device to open the official service. Change the affected password and any reused copies, starting with affected email accounts. If locked out, use official account recovery.",
    "Sign out other sessions, check recovery contacts and forwarding rules, remove unfamiliar login methods and enable multifactor authentication. Notify support and affected contacts.",
  ],
  [
    "I opened a link or attachment",
    "Close the page. Opening a link alone does not prove infection. If you entered details, also follow the account or payment steps. Do not open a downloaded file.",
    "If you ran a file, installed software or see unusual behavior, follow the device steps below. Tell school or work support promptly about managed devices.",
  ],
  [
    "I installed software or allowed remote access",
    "End the remote session. For a personal device with suspected ongoing access, disconnect it from the network. On managed equipment, contact authorized support immediately and follow their response plan.",
    "Use another trusted device for urgent financial and account actions. Ask trusted support to check the affected device, remove unauthorized access and verify it before reuse. Preserve evidence before deleting anything.",
  ],
  [
    "I shared identity documents",
    "Contact the issuing authority using a verified channel. Ask about protective steps and monitor relevant accounts for unexpected activity.",
    "Use your country’s official identity theft reporting service. In the US, IdentityTheft.gov provides a recovery plan.",
  ],
  [
    "Someone is threatening or blackmailing me",
    "If you are in immediate danger, get to safety and contact local emergency services. Tell a trusted adult or support person. You are not to blame. Do not send money or more material.",
    "Report the account through the platform. Record usernames and times if safe. Do not save or forward intimate images. Seek help from local authorities or a safeguarding professional.",
  ],
];
export function Help() {
  return (
    <div className="hub">
      <p className="eyebrow">CyberSentinel Protect</p>
      <h2>What to do now</h2>
      <div className="panel my-4">
        <LifeBuoy className="text-blue-400" />
        <h3>Stop contact and use a trusted channel</h3>
        <p>
          If anyone is in immediate danger, contact local emergency services. If
          money is involved, call your payment provider now. Students can ask a
          trusted adult to help. This page cannot file reports or contact
          providers for you.
        </p>
      </div>
      <p>
        Open every situation that applies. Do not use numbers supplied by the
        suspicious sender.
      </p>
      {emergencies.map(([title, a, b]) => (
        <details className="panel mt-3" key={title}>
          <summary>{title}</summary>
          <p>{a}</p>
          <p className="mt-3">{b}</p>
        </details>
      ))}
      <a
        className="source"
        href="https://consumer.ftc.gov/articles/what-do-if-you-were-scammed"
      >
        US FTC recovery guidance ↗
      </a>{" "}
      <a className="source" href="https://www.identitytheft.gov/">
        US identity theft recovery ↗
      </a>
      <Links items={[["/protect", "Back to ScamGuard"]]} />
    </div>
  );
}

const habits = [
  [
    "My main email uses a unique password or passkey",
    "Secure your email first because other accounts often depend on it for recovery.",
    5,
  ],
  [
    "I have enabled multifactor authentication where available",
    "Add a strong second factor and store recovery options separately.",
    5,
  ],
  [
    "My devices receive security updates",
    "Check support status and install approved updates, including required restarts.",
    7,
  ],
  [
    "I have tested a backup of important work",
    "Restore a sample to a separate folder and confirm it opens.",
    7,
  ],
  [
    "I know how to verify unexpected requests",
    "Choose a trusted directory or saved contact before responding to urgent messages.",
    6,
  ],
  [
    "I have reviewed app permissions and sharing settings",
    "Remove access that is no longer needed and review shared links.",
    4,
  ],
] as const;
export function Safety() {
  const [checked, set] = useState<number[]>([]);
  return (
    <div className="hub">
      <p className="eyebrow">CyberSentinel Protect</p>
      <h2>Digital safety check</h2>
      <section className="panel mt-5">
        <ShieldCheck className="text-blue-400" />
        <h3>Build a personal action plan</h3>
        <p>
          Check statements you can confirm. Unchecked items become your review
          list. This self-assessment cannot inspect your devices. Answers reset
          on leaving.
        </p>
        {habits.map(([text], i) => (
          <label key={i} className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={checked.includes(i)}
              onChange={(e) =>
                set(
                  e.target.checked
                    ? [...checked, i]
                    : checked.filter((n) => n !== i),
                )
              }
            />
            {text}
          </label>
        ))}
        <button className="btn" onClick={() => set([])}>
          Reset assessment
        </button>
      </section>
      <h3 role="status">{habits.length - checked.length} items to review</h3>
      {checked.length === habits.length && (
        <p>
          You confirmed every habit. Review these again when changing devices or
          accounts.
        </p>
      )}
      {habits.map(
        ([, advice, id], i) =>
          !checked.includes(i) && (
            <Link
              key={i}
              className="panel block mt-3"
              to={"/academy/" + id + "/1"}
            >
              {advice} <span className="text-blue-400">Open lesson →</span>
            </Link>
          ),
      )}
    </div>
  );
}
