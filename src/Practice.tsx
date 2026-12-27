import { useState, useEffect } from "react";
import { Sun, Moon, Activity } from "lucide-react";
import { events } from "./data";

// Save only display preferences and completed scores. Private browsing may block storage.
function useSaved(key: string, initial: number) {
  const [value, set] = useState(() => {
    try {
      return Number(localStorage.getItem(key)) || initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, String(value));
    } catch {
      /* Keep session state */
    }
  }, [key, value]);
  return [value, set] as const;
}
export function Theme() {
  const [light, set] = useSaved("cs.light", 0);
  useEffect(() => {
    document.documentElement.classList.toggle("light", !!light);
  }, [light]);
  const label = light ? "Switch to dark mode" : "Switch to light mode";
  return (
    <button
      className="p-2"
      title={label}
      aria-label={label}
      onClick={() => set(light ? 0 : 1)}
    >
      {light ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
}

export function Replay() {
  const [playing, play] = useState(true);
  const [count, tick] = useState(3);
  // Replay the same synthetic week in time order, keeping only four visible rows.
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => tick((n) => n + 1), 4000);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <section className="panel mb-5">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <h2 className="flex items-center gap-2">
          <Activity className="text-blue-400" />
          Simulated feed
        </h2>
        <button className="btn" onClick={() => play(!playing)}>
          {playing ? "Pause" : "Resume"}
        </button>
      </div>
      <p>
        Looping synthetic week ·{" "}
        {playing ? "One event every 4 seconds" : "Paused"} · {count} played
      </p>
      {Array.from({ length: Math.min(count, 4) }, (_, i) => {
        const e = events[events.length - 1 - ((count - i - 1) % events.length)];
        return (
          <details key={count - i} className="border-b border-slate-700">
            <summary>
              <span className="font-mono text-sm text-slate-400">
                {e.time} · {e.host}
              </span>{" "}
              {e.name}{" "}
              <strong
                className={
                  e.level === "High"
                    ? "text-rose-300"
                    : e.level === "Medium"
                      ? "text-amber-300"
                      : "text-cyan-300"
                }
              >
                {e.level}
              </strong>
            </summary>
            <p>{e.tip}</p>
          </details>
        );
      })}
    </section>
  );
}

const bank = [
  [
    [
      "An unexpected sign-in prompt appears. What should you do?",
      "Deny and report",
      "Approve once",
      0,
      "An unknown prompt may indicate someone else is signing in.",
    ],
    [
      "Which password habit limits the impact of a breach?",
      "Reuse a complex password",
      "Use unique passwords",
      1,
      "Unique passwords keep a leak at one service from exposing other accounts.",
    ],
    [
      "An email demands an urgent password reset. Where should you go?",
      "The official app",
      "The email link",
      0,
      "Open a trusted channel independently.",
    ],
  ],
  [
    [
      "What establishes that a backup is usable?",
      "A success email",
      "A verified restore test",
      1,
      "A restore verifies that data can actually be recovered.",
    ],
    [
      "Several logins failed. What should you check before escalating?",
      "Related account activity",
      "Only the alert color",
      0,
      "Context helps distinguish mistakes from incidents.",
    ],
    [
      "Which field should be excluded from logs?",
      "Event time",
      "Session token",
      1,
      "Session tokens are sensitive credentials.",
    ],
  ],
  [
    [
      "An admin role changed during maintenance. What confirms authorization?",
      "A matching approved request",
      "Timing alone",
      0,
      "Check the account, scope and change window against the approval.",
    ],
    [
      "Two systems disagree on event order. What comes first?",
      "Use arrival order",
      "Check clock offsets and time zones",
      1,
      "Normalize timestamps before correlating events.",
    ],
    [
      "Alerts stop after a collector update. What should you verify first?",
      "Whether test events reach the dashboard",
      "Whether alert totals are zero",
      0,
      "Missing telemetry can resemble a quiet period.",
    ],
  ],
] as const;
const levels = ["Beginner", "Intermediate", "Advanced"];
function Attempt({ level }: { level: number }) {
  const questions = bank[level];
  const [best, save] = useSaved("cs.best." + level, 0);
  const [answers, set] = useState<number[]>([]);
  const [index, next] = useState(0);
  const score = answers.filter((v, i) => v === questions[i][3]).length;
  const done = index === questions.length;
  const q = questions[index];
  const answered = answers.length > index;
  function choose(value: number) {
    if (answered) return;
    set([...answers, value]);
    if (index === questions.length - 1)
      save(Math.max(best, score + Number(value === q[3])));
  }
  return (
    <div className="mt-4">
      <p role="status">
        {done
          ? "Complete"
          : "Question " + (index + 1) + " of " + questions.length}{" "}
        · Score {score}/{questions.length} · Best {best}/{questions.length}
      </p>
      {done ? (
        <button
          className="btn primary"
          onClick={() => {
            next(0);
            set([]);
          }}
        >
          Try again
        </button>
      ) : (
        <>
          <h3>{q[0]}</h3>
          {[0, 1].map((i) => (
            <button
              key={i}
              disabled={answered}
              className={
                "btn w-full text-left " +
                (answers[index] === i ? "primary" : "")
              }
              onClick={() => choose(i)}
            >
              {q[i + 1]}
            </button>
          ))}
          {answered && (
            <div role="status" className="mt-4">
              <p>
                {answers[index] === q[3] ? "Correct." : "Review your answer."}{" "}
                {q[4]}
              </p>
              <button className="btn primary" onClick={() => next(index + 1)}>
                {index === questions.length - 1 ? "Finish" : "Next question"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
export function Challenge() {
  const [level, select] = useState(0);
  return (
    <section className="panel mb-5">
      <h2>Cybersecurity quiz</h2>
      <p>
        Best scores stay in this browser. Changing levels starts a new round.
      </p>
      <div className="flex flex-wrap gap-2 mt-3">
        {levels.map((name, i) => (
          <button
            key={name}
            aria-pressed={level === i}
            className={"btn " + (level === i ? "primary" : "")}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <Attempt key={level} level={level} />
    </section>
  );
}
