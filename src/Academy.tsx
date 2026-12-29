import { PrintButton } from "./Activities";
import { useState, useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ShieldCheck,
  Cpu,
  Network,
  EyeOff,
  KeyRound,
  MailWarning,
  Smartphone,
  BrickWall as Barrier,
  Lock,
  Bug,
  Activity,
  FileSearch,
  Siren,
  Globe,
  Cloud,
  Users,
  Code,
  Database,
  Scale,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Search,
} from "lucide-react";
import { courses } from "./courses";
import "./academy.css";

type Course = (typeof courses)[number];
const icons = [
  ShieldCheck,
  Cpu,
  Network,
  EyeOff,
  KeyRound,
  MailWarning,
  Smartphone,
  Barrier,
  Lock,
  Bug,
  Activity,
  FileSearch,
  Siren,
  Globe,
  Cloud,
  Users,
  Code,
  Database,
  Scale,
  GraduationCap,
];
const levels = ["Beginner", "Intermediate", "Advanced"];
const level = (id: number) => levels[id <= 7 ? 0 : id <= 14 ? 1 : 2];
const path = (id: number, index: number) =>
  "/academy/" + id + "/" + (index + 1);
const storeKey = "cs.academy.v1";
// Stable course and lesson paths double as progress keys. Store no personal data.
function read() {
  try {
    const raw = JSON.parse(localStorage.getItem(storeKey) || "{}");
    return {
      done: new Set<string>(Array.isArray(raw?.done) ? raw.done : []),
      last: Number(raw?.last) || 1,
    };
  } catch {
    return { done: new Set<string>(), last: 1 };
  }
}
const lessonCount = courses.reduce((n, c) => n + c.lessons.length, 0);
function Exercise({ lesson }: { lesson: Course["lessons"][number] }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="exercise">
      <div className="font-semibold text-sm tracking-wide text-blue-400">
        Think it through
      </div>
      <h3>{lesson.prompt}</h3>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="reasoning"
        className="btn"
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide reasoning" : "Reveal reasoning"}
      </button>
      <p id="reasoning" className="reading mt-4" hidden={!open}>
        {lesson.explanation}
      </p>
    </section>
  );
}
function Decision({
  lesson,
  pass,
}: {
  lesson: Course["lessons"][number];
  pass: () => void;
}) {
  const [pick, set] = useState("");
  const [reversed] = useState(() => Math.random() < 0.5);
  const correct = pick === lesson.answer;
  const choices = [lesson.answer, lesson.alternative];
  return (
    <div className="mt-6 border-t border-slate-500/40 pt-2">
      <div className="text-sm font-semibold text-blue-400 mt-4">
        Check your understanding
      </div>
      <h3>{lesson.question}</h3>
      {(reversed ? choices.reverse() : choices).map((option) => (
        <button
          className={
            "btn w-full text-left " + (option === pick ? "primary" : "")
          }
          key={option}
          disabled={correct}
          aria-pressed={option === pick}
          onClick={() => {
            set(option);
            if (option === lesson.answer) pass();
          }}
        >
          {option}
        </button>
      ))}
      <div role="status">
        {pick && (
          <p className="mt-4">
            <strong>{correct ? "Correct. " : "Try again. "}</strong>
            {lesson.feedback}
          </p>
        )}
      </div>
    </div>
  );
}
export default function Academy() {
  const { courseId, step } = useParams();
  const [params, update] = useSearchParams();
  const [state, save] = useState(read);
  const [temporary, warn] = useState(false);
  const { done, last } = state;
  const course = courses.find((c) => String(c.id) === courseId);
  const index = Number(step || 1) - 1;
  const lesson = course?.lessons[index];
  useEffect(() => {
    if (course && lesson) save((old) => ({ ...old, last: course.id }));
  }, [course, lesson]);
  useEffect(() => {
    try {
      localStorage.setItem(storeKey, JSON.stringify({ done: [...done], last }));
    } catch {
      warn(true);
    }
  }, [state]);
  const count = (c: Course) =>
    c.lessons.filter((_, i) => done.has(path(c.id, i))).length;
  const incomplete = (c: Course) => count(c) < c.lessons.length;
  const start = (c: Course) =>
    path(
      c.id,
      Math.max(
        0,
        c.lessons.findIndex((_, i) => !done.has(path(c.id, i))),
      ),
    );
  const remaining = courses.filter(incomplete);
  const current =
    remaining.find((c) => c.id === last) ||
    remaining.find((c) => c.id > last) ||
    remaining[0];
  const total = courses.reduce((n, c) => n + count(c), 0);
  const notice = temporary ? (
    <p role="alert">
      Storage unavailable. Progress lasts only while Academy stays open.
    </p>
  ) : null;
  const filter = params.get("level") || "All";
  const query = params.get("q") || "";
  function change(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    update(next, { replace: true });
  }
  const visible = courses.filter(
    (c) =>
      (filter === "All" ||
        filter === level(c.id) ||
        (filter === "In progress" && count(c) > 0 && incomplete(c)) ||
        (filter === "Completed" && !incomplete(c))) &&
      [
        c.title,
        c.summary,
        ...c.lessons.flatMap((l) => [
          l.title,
          l.body,
          l.example,
          l.prompt,
          l.question,
        ]),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (courseId && (!course || !lesson))
    return <Link to="/academy">Lesson unavailable · Return to Academy</Link>;
  if (course && lesson) {
    const key = path(course.id, index);
    const next = course.lessons[index + 1]
      ? path(course.id, index + 1)
      : incomplete(course)
        ? start(course)
        : current
          ? start(current)
          : "/academy";
    return (
      <div className="academy">
        <Link className="text-blue-400" to="/academy">
          ← CyberSentinel Academy
        </Link>
        {notice}
        <h2 className="my-5">{course.title}</h2>
        <div className="grid xl:grid-cols-[260px_1fr] gap-5 items-start">
          <section className="panel syllabus">
            <p>
              {level(course.id)} · {count(course)} of {course.lessons.length}{" "}
              complete
            </p>
            <progress
              className="mb-4"
              max={course.lessons.length}
              value={count(course)}
              aria-label="Course progress"
            />
            <div className="lesson-menu">
              {course.lessons.map((l, i) => (
                <Link
                  key={i}
                  to={path(course.id, i)}
                  className={"btn " + (i === index ? "primary" : "")}
                  aria-current={i === index ? "step" : undefined}
                >
                  {done.has(path(course.id, i)) ? (
                    <CheckCircle2
                      className="shrink-0"
                      size={16}
                      aria-label="Completed"
                    />
                  ) : (
                    <span className="w-4 shrink-0 text-center tabular-nums">
                      {i + 1}
                    </span>
                  )}
                  <span>{l.title}</span>
                </Link>
              ))}
            </div>
          </section>
          <article key={key} className="panel lesson">
            <p>
              Lesson {index + 1} of {course.lessons.length} · Synthetic scenario
            </p>
            <h2 className="my-3">{lesson.title}</h2>
            <p className="reading">{lesson.body}</p>
            {lesson.example && (
              <>
                <h3>Worked example</h3>
                <p className="reading">{lesson.example}</p>
              </>
            )}
            <Exercise lesson={lesson} />
            <Decision
              key={key}
              lesson={lesson}
              pass={() =>
                save({ last: course.id, done: new Set(done).add(key) })
              }
            />
            {done.has(key) && (
              <div className="mt-5">
                <p role="status">
                  {incomplete(course)
                    ? "Lesson complete"
                    : remaining.length
                      ? "Course complete · " +
                        (20 - remaining.length) +
                        " of 20 courses finished"
                      : "All 20 courses complete!"}
                </p>
                <Link className="btn primary w-fit" to={next}>
                  {next === "/academy"
                    ? "Return to catalog"
                    : next.startsWith("/academy/" + course.id + "/")
                      ? "Next lesson"
                      : "Next course"}{" "}
                  <ArrowRight size={16} />
                </Link>
              </div>
            )}
            {!incomplete(course) && (
              <section className="certificate print-sheet">
                <GraduationCap size={36} aria-hidden="true" />
                <p className="eyebrow">CyberSentinel Academy</p>
                <h2>Certificate of completion</h2>
                <h3>{course.title}</h3>
                <p>
                  All {course.lessons.length} lesson checks completed in this
                  browser.
                </p>
                <p>
                  Personal record of self-study · No identity verification,
                  accreditation or professional qualification.
                </p>
                <p className="only-print">
                  Learner _________________________ &nbsp; Date ______________
                </p>
                <PrintButton label="Print certificate or save PDF" />
              </section>
            )}
            <details className="references mt-6 border-t border-slate-500/40">
              <summary>Course sources and further reading</summary>
              <p>
                These references cover the course concepts. The practice
                scenarios and numbers are fictional.
              </p>
              <ul>
                {course.resources.map((r) => (
                  <li key={r.url} className="my-3">
                    <a href={r.url} className="underline text-blue-400">
                      {r.name}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </article>
        </div>
      </div>
    );
  }
  return (
    <div className="academy">
      <section className="panel academy-banner flex flex-wrap gap-5 items-center justify-between">
        <div>
          <div className="flex gap-2 text-cyan-300 text-sm items-center">
            <GraduationCap />
            20 free courses · {lessonCount} lessons · No sign-up
          </div>
          <h2 className="mt-3">CyberSentinel Academy</h2>
          <p>
            {current
              ? current.title
              : "All courses complete. Revisit any lesson below."}
          </p>
          {current && (
            <Link className="btn primary mt-5 w-fit" to={start(current)}>
              {total ? "Continue learning" : "Start first course"}
              <ArrowRight size={17} />
            </Link>
          )}
        </div>
        <div
          className="ringbox"
          style={{
            background:
              "conic-gradient(#39def9 " +
              (total / lessonCount) * 360 +
              "deg,#264364 0)",
          }}
        >
          <div>
            <b>
              {total}/{lessonCount}
            </b>
            Lessons
          </div>
        </div>
      </section>
      {notice}
      <div className="flex flex-wrap gap-3 items-center justify-between my-5">
        <h2>Course library</h2>
        <div className="relative min-w-0">
          <Search className="absolute left-3 top-4 text-slate-400" size={17} />
          <input
            type="search"
            aria-label="Search courses"
            placeholder="Search topics"
            style={{ paddingLeft: 38 }}
            className="w-full"
            value={query}
            onChange={(e) => change("q", e.target.value)}
          />
        </div>
      </div>
      <div className="flex gap-2 flex-wrap">
        {["All", ...levels, "In progress", "Completed"].map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => change("level", f)}
            className={"btn " + (filter === f ? "primary" : "")}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="my-4" role="status">
        {visible.length} of 20 courses · Complete all checks in a course to
        print a self-study certificate. Progress saved in this browser when
        available
      </p>
      {!visible.length && (
        <button className="btn" onClick={() => update({})}>
          Clear filters
        </button>
      )}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {visible.map((c) => {
          const Icon = icons[c.id - 1];
          return (
            <Link key={c.id} to={start(c)} className="panel card flex flex-col">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <span
                  className="rounded-xl p-2.5 bg-blue-950"
                  style={{
                    color: ["#48e6cb", "#68baff", "#cc9eff"][
                      levels.indexOf(level(c.id))
                    ],
                  }}
                >
                  <Icon />
                </span>
                {String(c.id).padStart(2, "0")} · {level(c.id)}
                <ArrowRight size={17} className="ml-auto" />
              </div>
              <h3>{c.title}</h3>
              <p className="mb-5">{c.summary}</p>
              <div className="mt-auto">
                <p>
                  {count(c)}/{c.lessons.length} lessons ·{" "}
                  {!incomplete(c) ? "Review" : count(c) ? "Resume" : "Start"}
                </p>
                <progress
                  aria-label={c.title}
                  max={c.lessons.length}
                  value={count(c)}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
