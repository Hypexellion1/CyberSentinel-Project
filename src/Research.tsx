import { useState } from "react";
import { PrintButton } from "./Activities";

// Each observation represents one fictional ten-minute interval.
// Labels are assigned for teaching and aren't drawn from visitor behavior.
const windows = [
  [0, false],
  [1, false],
  [1, true],
  [2, false],
  [2, false],
  [3, true],
  [3, false],
  [4, true],
  [5, false],
  [5, true],
  [6, true],
  [8, true],
] as const;
function Experiment() {
  const [threshold, set] = useState(3);
  const predictions = windows.map(([failures, incident]) => ({
    failures,
    incident,
    flag: failures >= threshold,
  }));
  const hits = predictions.filter((r) => r.flag && r.incident).length;
  const falseAlarms = predictions.filter((r) => r.flag && !r.incident).length;
  const missed = predictions.filter((r) => !r.flag && r.incident).length;
  const percent = (n: number, d: number) =>
    d ? Math.round((n / d) * 100) + "%" : "Undefined (no alerts)";
  return (
    <section className="panel">
      <p className="eyebrow">Synthetic experiment · 12 observations</p>
      <h2>What does a quieter alert rule miss?</h2>
      <p>
        Predict what will happen if you raise the threshold from 3 to 5 failed
        logins. Each fictional ten-minute window has a predefined incident
        label. The rule flags a window if its count reaches the threshold.
      </p>
      <label className="block font-semibold">
        Alert threshold · {threshold} failed logins
        <input
          className="block w-full my-3"
          type="range"
          min={1}
          max={9}
          value={threshold}
          onChange={(e) => set(Number(e.target.value))}
        />
      </label>
      <div role="status" className="callout">
        <strong>
          {hits} detected · {falseAlarms} false{" "}
          {falseAlarms === 1 ? "alarm" : "alarms"} · {missed} missed
        </strong>
        <p>
          Precision {percent(hits, hits + falseAlarms)} · Recall{" "}
          {percent(hits, hits + missed)}
        </p>
      </div>
      <p>
        Precision is the share of alerts that match incidents. Recall is the
        share of incidents detected. Values are rounded to whole percentages.
      </p>
      <details>
        <summary>Inspect all observations</summary>
        <table className="w-full text-left">
          <caption>Synthetic windows in sample order</caption>
          <thead>
            <tr>
              <th>Window</th>
              <th>Failures</th>
              <th>Incident</th>
              <th>Alert</th>
            </tr>
          </thead>
          <tbody>
            {predictions.map((r, i) => (
              <tr key={i}>
                <th scope="row">{i + 1}</th>
                <td>{r.failures}</td>
                <td>{r.incident ? "Yes" : "No"}</td>
                <td>{r.flag ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <h3>What the sample shows</h3>
      <p>
        Raising the threshold from 3 to 5 removes one false alarm but misses two
        additional incidents. Counts overlap across both classes. This small
        constructed dataset cannot establish a real-world threshold or an
        expected detection rate.
      </p>
      <button className="btn mt-4" onClick={() => set(3)}>
        Restore threshold
      </button>
    </section>
  );
}

const trials = [
  [
    "A supplier emails revised payment details. How do you verify?",
    "Call the existing supplier number",
    "Reply to that email",
    0,
  ],
  [
    "A caller asks for a login code. What do you do?",
    "Read it if they know your name",
    "End the call and keep it private",
    1,
  ],
  [
    "An unexpected school link requests a password. Where do you sign in?",
    "Use the link provided",
    "Open the school portal independently",
    1,
  ],
  [
    "A coach texts from a new number asking for money. What do you do?",
    "Trust the team picture",
    "Call the coach through the school directory",
    1,
  ],
  [
    "An unexpected support chat asks for a recovery code. What do you do?",
    "Keep it private and report the chat",
    "Send it to speed up the repair",
    0,
  ],
  [
    "A parcel alert demands a fee. How do you check the order?",
    "Open the retailer’s app independently",
    "Visit the payment link in the alert",
    0,
  ],
] as const;
function Study() {
  const [answers, save] = useState<number[]>([]);
  const [taught, teach] = useState(false);
  const position = answers.length;
  const lesson = position === 3 && !taught;
  const finished = position === trials.length;
  function score(start: number) {
    return trials
      .slice(start, start + 3)
      .filter((row, i) => answers[start + i] === row[3]).length;
  }
  return (
    <section className="panel">
      <p className="eyebrow">Learning evaluation · Private practice</p>
      <h2>Can you verify a request independently?</h2>
      <p>
        Try three decisions before a mini-lesson and three different decisions
        afterward. Responses stay in memory on this page. No results are
        submitted to a study.
      </p>
      <div className="callout" aria-live="polite">
        {finished ? (
          <>
            <h3>
              Before {score(0)}/3 · After {score(3)}/3
            </h3>
            <p>
              Change in correct answers: {score(3) - score(0)}. Different
              questions and practice can affect your scores. This cannot prove
              that the lesson caused a change or that learning will last.
            </p>
            {trials.map((row, i) => (
              <details key={i}>
                <summary>
                  {i + 1}. {answers[i] === row[3] ? "Correct" : "Review"} ·{" "}
                  {row[0]}
                </summary>
                <p>Recommended action — {row[1 + row[3]]}</p>
              </details>
            ))}
          </>
        ) : lesson ? (
          <>
            <h3>Pause, verify, protect</h3>
            <p>
              A familiar name or picture is easy to copy. Stop the conversation
              and open an app or contact you already trusted before the request.
              Never give someone a sign-in or recovery code.
            </p>
            <button className="btn primary" onClick={() => teach(true)}>
              Start follow-up
            </button>
          </>
        ) : (
          <>
            <p>
              {position < 3 ? "Before" : "After"} · {(position % 3) + 1} of 3
            </p>
            <h3>{trials[position][0]}</h3>
            {[1, 2].map((i) => (
              <button
                key={position + "-" + i}
                className="btn w-full text-left"
                onClick={() => save([...answers, i - 1])}
              >
                {trials[position][i]}
              </button>
            ))}
          </>
        )}
      </div>
      <button
        className="btn"
        onClick={() => {
          teach(false);
          save([]);
        }}
      >
        Reset evaluation
      </button>
    </section>
  );
}

function Impact() {
  return (
    <section className="panel print-sheet">
      <p className="eyebrow">CyberSentinel Research</p>
      <h2>Community impact report</h2>
      <h3>Evidence status</h3>
      <p>
        No verified participation, learning gains or fraud prevention outcomes
        have been published here. Course counts describe available material.
        They cannot tell us how many people used it.
      </p>
      <h3>What would qualify for reporting?</h3>
      <ol>
        <li>
          Define the audience, dates, activity, outcome and denominator before a
          workshop. Distinguish attendance from unique participants.
        </li>
        <li>
          For any real study, obtain appropriate organizational review, consent
          and safeguarding arrangements, especially for children. Participation
          must be voluntary.
        </li>
        <li>
          Use comparable assessments, document incomplete responses and plan a
          later retention check. Report sample size and uncertainty. Do not
          infer causation from a simple before-and-after difference.
        </li>
        <li>
          Have an independent reviewer check the source, calculation and
          limitations. Publish only appropriately aggregated results. Withhold
          small groups that could identify individuals.
        </li>
      </ol>
      <p>
        Evidence can be updated through a reviewed site release. This page has
        no participant registry or tracking system.
      </p>
      <PrintButton label="Print evidence checklist" />
    </section>
  );
}
export function ResearchLab() {
  const [tab, set] = useState(0);
  return (
    <div className="hub mb-8">
      <p className="eyebrow">CyberSentinel Research</p>
      <div
        className="flex flex-wrap gap-2 my-4"
        role="group"
        aria-label="Research activities"
      >
        {["Detection experiment", "Learning evaluation", "Impact report"].map(
          (name, i) => (
            <button
              key={name}
              aria-pressed={tab === i}
              className={"btn " + (tab === i ? "primary" : "")}
              onClick={() => set(i)}
            >
              {name}
            </button>
          ),
        )}
      </div>
      <div hidden={tab !== 0}>
        <Experiment />
      </div>
      <div hidden={tab !== 1}>
        <Study />
      </div>
      {tab === 2 && <Impact />}
      <h2 className="mt-8">Reference library</h2>
    </div>
  );
}
