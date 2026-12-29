import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  Compass,
  Activity,
  FileSearch,
  Network,
  Cloud,
  Code,
  KeyRound,
  Scale,
  ShieldCheck,
  Cpu,
  Users,
} from "lucide-react";
import { careers } from "./careerData";
import { courses } from "./courses";
import "./careers.css";

const fields = [...new Set(careers.map((c) => c.field))];
const icons = [
  Activity,
  FileSearch,
  Network,
  Cloud,
  Code,
  KeyRound,
  Scale,
  ShieldCheck,
  Cpu,
  Users,
];
const storage = "cs.careers.v1";
type Career = (typeof careers)[number];
function loadSaved(): number[] {
  try {
    const ids = JSON.parse(localStorage.getItem(storage) || "[]");
    return careers
      .filter((c) => Array.isArray(ids) && ids.includes(c.id))
      .map((c) => c.id);
  } catch {
    return [];
  }
}
function Pathway({ role }: { role: Career }) {
  const course = courses.find((c) => c.id === role.course)!;
  const next = careers.find((c) => c.id === role.next)!;
  return (
    <div className="pathway">
      <h3>One possible route</h3>
      <p>
        {role.route} → {role.title}
      </p>
      <h3>Try a portfolio project</h3>
      <p>{role.project}</p>
      <h3>Build a foundation</h3>
      <Link
        className="text-blue-400 underline underline-offset-4"
        to={"/academy/" + course.id + "/1"}
      >
        {course.title}
      </Link>
      <h3>Where it could lead</h3>
      <Link
        className="text-blue-400 underline underline-offset-4"
        to={"/careers/" + next.id}
      >
        {next.title} →
      </Link>
    </div>
  );
}
export default function Careers() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const [saved, setSaved] = useState(loadSaved);
  const [temporary, warn] = useState(false);
  const q = params.get("q") || "",
    field = params.get("field") || "",
    stage = params.get("stage") || "",
    shortlist = params.has("saved");
  function update(key: string, value: string) {
    const copy = new URLSearchParams(params);
    if (value) copy.set(key, value);
    else copy.delete(key);
    setParams(copy, { replace: true });
  }
  function bookmark(c: Career) {
    const active = saved.includes(c.id);
    const label =
      (active ? "Remove from shortlist: " : "Save to shortlist: ") + c.title;
    return (
      <button
        title={label}
        aria-label={label}
        aria-pressed={active}
        className="p-3 text-blue-400 rounded-lg hover:bg-blue-500/15"
        onClick={() => {
          const ids = active
            ? saved.filter((n) => n !== c.id)
            : [...saved, c.id];
          setSaved(ids);
          try {
            localStorage.setItem(storage, JSON.stringify(ids));
          } catch {
            warn(true);
          }
        }}
      >
        <Bookmark size={20} fill={active ? "currentColor" : "none"} />
      </button>
    );
  }
  const notice = temporary ? (
    <p role="alert">Storage unavailable. Your shortlist is temporary.</p>
  ) : null;
  const role = careers.find((c) => String(c.id) === id);
  const back = (
    <Link className="text-blue-400" to={"/careers?" + params}>
      ← Career Explorer
    </Link>
  );
  if (id && !role)
    return (
      <>
        {back}
        <p>Role unavailable.</p>
      </>
    );
  if (role)
    return (
      <div className="careers max-w-4xl">
        {back}
        {notice}
        <article className="panel mt-5">
          <div className="flex justify-between items-center">
            <p>
              {role.field} · {role.stage}
            </p>
            {bookmark(role)}
          </div>
          <h2 className="mb-3">{role.title}</h2>
          <p>{role.summary}</p>
          <Pathway role={role} />
        </article>
        <p className="mt-4">
          This is one example pathway. Employers vary in how they define roles
          and experience requirements.
        </p>
      </div>
    );
  const shown = careers.filter(
    (c) =>
      (!shortlist || saved.includes(c.id)) &&
      (!field || field === c.field) &&
      (!stage || stage === c.stage) &&
      q
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((word) =>
          [c.title, c.summary, c.field, c.route, c.project]
            .join(" ")
            .toLowerCase()
            .includes(word),
        ),
  );
  return (
    <div className="careers">
      <section className="panel career-intro">
        <div className="flex items-center gap-2 text-sm font-semibold tracking-wide">
          <Compass />
          60 roles · 10 fields
        </div>
        <h2>Career Explorer</h2>
        <p>
          Find a cybersecurity role that fits your interests. Save roles to
          compare their projects and pathways side by side.
        </p>
        <div className="flex flex-wrap gap-3 mt-4">
          <button
            className="btn primary"
            onClick={() => setParams({ stage: "Starting point" })}
          >
            Explore starting points <ArrowRight size={16} />
          </button>
          <button
            className="btn"
            aria-pressed={shortlist}
            onClick={() => setParams(shortlist ? {} : { saved: "1" })}
          >
            <Bookmark size={16} />
            {shortlist ? "All careers" : "Shortlist (" + saved.length + ")"}
          </button>
        </div>
      </section>
      {notice}
      <div className="career-filters grid md:grid-cols-3 gap-3 my-5">
        <input
          type="search"
          aria-label="Search careers"
          placeholder="Search roles or skills"
          value={q}
          onChange={(e) => update("q", e.target.value)}
        />
        <select
          aria-label="Career field"
          value={field}
          onChange={(e) => update("field", e.target.value)}
        >
          <option value="">All fields</option>
          {fields.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        <select
          aria-label="Career stage"
          value={stage}
          onChange={(e) => update("stage", e.target.value)}
        >
          <option value="">All stages</option>
          {["Starting point", "Specialist", "Leadership & design"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
        <h2 aria-live="polite">
          {shortlist ? "Shortlist" : "Career library"} ({shown.length})
        </h2>
        {(q || field || stage) && (
          <button
            className="text-blue-400 underline"
            onClick={() => setParams(shortlist ? { saved: "1" } : {})}
          >
            Clear filters
          </button>
        )}
      </div>
      {!shown.length && (
        <p>
          {shortlist && !saved.length
            ? "Use the bookmark on a role to save it here."
            : "No matches. Try a broader search or clear your filters."}
        </p>
      )}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {shown.map((c) => {
          const Icon = icons[fields.indexOf(c.field)];
          return (
            <article className="panel card flex flex-col" key={c.id}>
              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center text-sm text-blue-400">
                  <Icon className="shrink-0" size={20} />
                  {c.field}
                </div>
                {bookmark(c)}
              </div>
              <h3>
                <Link to={"/careers/" + c.id + "?" + params}>{c.title}</Link>
              </h3>
              <p className="mb-4">{c.summary}</p>
              {shortlist ? (
                <Pathway role={c} />
              ) : (
                <div className="mt-auto flex flex-wrap gap-2 items-center justify-between">
                  <p>{c.stage}</p>
                  <Link
                    className="flex gap-1 items-center text-blue-400 text-sm font-medium py-2"
                    aria-label={"View pathway for " + c.title}
                    to={"/careers/" + c.id + "?" + params}
                  >
                    View pathway <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <p className="mt-6">
        Career stages are approximate. Requirements vary by employer. Shortlists
        stay in this browser when storage is available.
      </p>
    </div>
  );
}
