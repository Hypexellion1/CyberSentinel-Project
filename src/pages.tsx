import { Lab } from "./Activities";
import { Protect, Help, Safety } from "./Protect";
import { Community } from "./Community";
import { ResearchLab } from "./Research";
import { Challenge, Replay } from "./Practice";
import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { events } from "./data";
const Chart = lazy(() => import("./Chart"));
const alerts = events.filter((e) => e.level !== "Routine");
function Dashboard() {
  return (
    <>
      <Replay />
      <section className="panel">
        <h2>
          {events.length} events · {alerts.length} alerts
        </h2>
        <p>
          Daily event counts for one synthetic week, including routine activity.
        </p>
        <div className="my-6">
          <Suspense fallback="Loading chart…">
            <Chart />
          </Suspense>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/threats" className="btn primary">
            Review alerts
          </Link>
          <Link className="btn" to="/logs">
            Inspect logs
          </Link>
        </div>
      </section>
    </>
  );
}
function Records({ threats = false }: { threats?: boolean }) {
  const [query, set] = useState("");
  const results = (threats ? alerts : events).filter((e) =>
    [e.time, e.host, e.level, e.name]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section className="panel">
      <p>
        Search the synthetic week by day, device, priority or event. Expand a
        row for a suggested review step.
      </p>
      <input
        className="w-full my-4"
        type="search"
        aria-label="Search events"
        placeholder="Try High or LAB-02"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <p role="status">{results.length} matches</p>
      {results.map((e) => (
        <details className="border-b border-slate-700 py-2" key={e.time}>
          <summary>
            <span className="font-mono text-sm text-slate-400 mr-4">
              {e.time} · {e.host}
            </span>
            {e.name}{" "}
            <span
              className={
                e.level === "High"
                  ? "text-rose-300"
                  : e.level === "Medium"
                    ? "text-amber-300"
                    : "text-cyan-300"
              }
            >
              {" "}
              · {e.level}
            </span>
          </summary>
          <p>{e.tip}</p>
        </details>
      ))}
    </section>
  );
}
function Quiz({
  title,
  lesson,
  question,
  correct,
}: {
  title: string;
  lesson: string;
  question: string;
  correct: boolean;
}) {
  const [answer, set] = useState<boolean>();
  return (
    <section className="panel mb-4">
      <h2>{title}</h2>
      <p>{lesson}</p>
      <h3>{question}</h3>
      <div className="flex gap-3">
        {[true, false].map((v) => (
          <button
            key={String(v)}
            aria-pressed={answer === v}
            className={"btn " + (answer === v ? "primary" : "")}
            onClick={() => set(v)}
          >
            {v ? "Yes" : "No"}
          </button>
        ))}
      </div>
      <p role="status">
        {answer !== undefined &&
          (answer === correct ? "Correct. " + lesson : "Try again. " + lesson)}
      </p>
    </section>
  );
}
function Learning() {
  return (
    <>
      <Link className="panel card block mb-5" to="/academy">
        <h2>CyberSentinel Academy →</h2>
        <p>20 free courses · 120 interactive lessons</p>
      </Link>
      <Challenge />
      <h2 className="mb-4">Practice modules</h2>
      <Quiz
        title="Interpreting alerts"
        lesson="A failed sign-in can result from a typing error. Check surrounding events before drawing conclusions."
        question="Does one failed login prove an account was compromised?"
        correct={false}
      />
      <Quiz
        title="Unexpected sign-in prompts"
        lesson="Deny unexpected approval prompts and report them through a trusted channel."
        question="Should you report a prompt you never requested?"
        correct
      />
      <Quiz
        title="Backup recovery"
        lesson="A successful copy can still contain unreadable files. Restore a sample in an isolated test environment and verify its contents."
        question="Is a backup success message enough to prove recovery will work?"
        correct={false}
      />
      <Quiz
        title="Protecting log data"
        lesson="Keep timestamps and event types, but exclude passwords and session tokens. Sensitive logs can expose user accounts."
        question="Should a session token be removed before sharing a log?"
        correct
      />
    </>
  );
}
function Toolkit() {
  const tasks = [
    "Enable multifactor authentication",
    "Use unique passwords stored in a password manager",
    "Turn on automatic updates",
    "Verify that a backup can be restored",
  ];
  const [done, set] = useState<string[]>([]);
  return (
    <section className="panel">
      <h2>Personal security checklist</h2>
      <p>Self-assessment only. Selections reset when you leave this page.</p>
      <h3 aria-live="polite">
        {done.length} of {tasks.length} checked
      </h3>
      {tasks.map((t) => (
        <label key={t} className="flex gap-3">
          <input
            type="checkbox"
            checked={done.includes(t)}
            onChange={(e) =>
              set(e.target.checked ? [...done, t] : done.filter((x) => x !== t))
            }
          />
          {t}
        </label>
      ))}
      <button className="btn" onClick={() => set([])}>
        Reset checklist
      </button>
    </section>
  );
}
function Research() {
  return (
    <div className="grid gap-4">
      <ResearchLab />
      {[
        [
          "NIST Cybersecurity Framework",
          "https://www.nist.gov/cyberframework",
          "Compare Detect and Respond. Which activities would follow an unexpected role change?",
        ],
        [
          "CISA Secure Our World",
          "https://www.cisa.gov/secure-our-world",
          "Identify two everyday habits that reduce the risk of account compromise.",
        ],
        [
          "OWASP Logging Cheat Sheet",
          "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
          "Which fields help explain an event? Which sensitive values should logs exclude?",
        ],
      ].map(([name, url, prompt]) => (
        <section className="panel" key={url}>
          <a className="text-blue-300 underline" href={url}>
            {name} ↗
          </a>
          <p className="mt-3">{prompt}</p>
        </section>
      ))}
    </div>
  );
}
function About() {
  return (
    <section className="panel">
      <h2>CyberSentinel</h2>
      <p className="mt-3">
        A student-developed project for practicing defensive cybersecurity. All
        events, device labels and alerts are fictional. The platform runs in
        your browser and has no connection to your devices or security systems.
      </p>
      <h3>Five free divisions</h3>
      <p>
        Learn in Academy, investigate synthetic events in Security, review
        suspicious requests in Protect, teach a workshop in Community or test an
        idea in Research. No account is required.
      </p>
      <h3>Privacy</h3>
      <p>
        ScamGuard, assessments and research exercises use temporary choices.
        Course progress, best quiz scores, saved careers and theme preferences
        use this browser’s local storage when available. Clearing site data
        removes these records. People sharing the browser profile may see them.
        GitHub Pages hosts the site and external resources have their own
        privacy practices.
      </p>
      <h3>Try an investigation</h3>
      <p>
        Find the busiest day on the dashboard. Search for that day in the Log
        Analyzer and compare routine records with high-priority alerts. What
        evidence would you need before escalating?
      </p>
      <Link className="btn primary w-fit mt-5" to="/dashboard">
        Open Dashboard
      </Link>
    </section>
  );
}
export const pages = {
  protect: Protect,
  help: Help,
  safety: Safety,
  community: Community,
  security: Lab,
  dashboard: Dashboard,
  threats: () => <Records threats />,
  learning: Learning,
  logs: Records,
  toolkit: Toolkit,
  research: Research,
  about: About,
};
