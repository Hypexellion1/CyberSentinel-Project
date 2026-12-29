import { useState } from "react";
import { Link } from "react-router-dom";
import { Printer, ArrowRight } from "lucide-react";

export function Links({ items }: { items: [string, string][] }) {
  return (
    <div className="flex gap-2 flex-wrap my-4">
      {items.map(([path, title]) => (
        <Link className="btn" key={path} to={path}>
          {title}
          <ArrowRight size={16} />
        </Link>
      ))}
    </div>
  );
}

export function PrintButton({ label }: { label: string }) {
  return (
    <button className="btn primary no-print" onClick={() => window.print()}>
      <Printer size={18} />
      {label}
    </button>
  );
}

type Case = {
  scene: string;
  choices: string[];
  correct: number;
  reason: string;
};
export function Cases({ items }: { items: Case[] }) {
  const [at, move] = useState(0);
  const [answer, set] = useState<number>();
  const item = items[at];
  return (
    <section className="panel">
      <p>
        Fictional case {at + 1} of {items.length}
      </p>
      <h3>{item.scene}</h3>
      {item.choices.map((option, i) => (
        <button
          className={"btn w-full text-left " + (answer === i ? "primary" : "")}
          aria-pressed={answer === i}
          key={option}
          onClick={() => set(i)}
        >
          {option}
        </button>
      ))}
      <div role="status">
        {answer !== undefined && (
          <p className="my-4">
            <strong>
              {answer === item.correct
                ? "Good choice. "
                : "Take another look. "}
            </strong>
            {item.reason}
          </p>
        )}
      </div>
      <button
        className="btn mt-4"
        onClick={() => {
          move((at + 1) % items.length);
          set(undefined);
        }}
      >
        {at + 1 === items.length ? "Return to first case" : "Next case"}{" "}
        <ArrowRight size={16} />
      </button>
    </section>
  );
}

export function Lab() {
  return (
    <div className="hub">
      <p className="eyebrow">CyberSentinel Security</p>
      <h2>Investigation lab</h2>
      <p>
        Use the synthetic monitoring week to separate observations from
        assumptions. You can revisit each case and try a different decision.
      </p>
      <Links
        items={[
          ["/dashboard", "Security Dashboard"],
          ["/logs", "Log Analyzer"],
          ["/threats", "Threat Center"],
        ]}
      />
      <Cases
        items={[
          {
            scene:
              "Friday has seven events. Four triggered alerts. What does that tell you?",
            choices: [
              "Four compromises occurred",
              "Four events met a review rule",
            ],
            correct: 1,
            reason:
              "Two repeated login failures, one email report and one role change need review. A rule match alone cannot confirm harm.",
          },
          {
            scene:
              "LAB-01 shows a login failure at 10:15 Friday, then an administrator change at 13:15. Do these records identify one person?",
            choices: [
              "No, the device label is the only shared identifier shown",
              "Yes, the same device proves it",
            ],
            correct: 0,
            reason:
              "Compare approved change records and authorized account evidence before attributing actions. Several people may use one device.",
          },
          {
            scene:
              "On Wednesday, a backup succeeded at 12:15. A role change followed at 13:15. Which question addresses the role change?",
            choices: [
              "How many files were backed up?",
              "Was the privilege change approved for that account and time?",
            ],
            correct: 1,
            reason:
              "A successful backup says nothing about authorization. Verify the change with its owner and document the result.",
          },
        ]}
      />
      <Links
        items={[
          ["/academy/12/1", "Study log analysis"],
          ["/academy/20/1", "Try the portal incident"],
        ]}
      />
    </div>
  );
}
