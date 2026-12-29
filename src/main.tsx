import { Theme } from "./Practice";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  NavLink,
  Link,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import {
  ShieldCheck,
  House,
  LayoutDashboard,
  ShieldAlert,
  BookOpen,
  FileSearch,
  Wrench,
  FlaskConical,
  Info,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Database,
  GraduationCap,
  BriefcaseBusiness,
  Users,
  LifeBuoy,
  ShieldQuestion,
  ListChecks,
  Microscope,
} from "lucide-react";
import { pages } from "./pages";
import "@fontsource-variable/inter";
import "./style.css";
import "./hubs.css";

const Careers = lazy(() => import("./Careers"));
const Academy = lazy(() => import("./Academy"));
// One route catalog keeps sidebar labels and home shortcuts synchronized.
const catalog = [
  ["", "Home", House, "", "#54abff"],
  [
    "dashboard",
    "Security Dashboard",
    LayoutDashboard,
    "Open the Security Dashboard to review simulated events and spot changes over time.",
    "#559eff",
  ],
  [
    "threats",
    "Threat Center",
    ShieldAlert,
    "Investigate sample alerts and learn how to respond.",
    "#ff7186",
  ],
  [
    "learning",
    "Learning Center",
    BookOpen,
    "Build core cybersecurity skills with short lessons and quizzes.",
    "#36dfc1",
  ],
  [
    "logs",
    "Log Analyzer",
    FileSearch,
    "Filter sample logs and examine suspicious activity.",
    "#bb93ff",
  ],
  [
    "toolkit",
    "Security Toolkit",
    Wrench,
    "Practice defensive security with interactive checklists.",
    "#ffbc64",
  ],
  [
    "research",
    "Research Center",
    FlaskConical,
    "Run a detection experiment, evaluate your learning and explore security standards.",
    "#48d5ff",
  ],
  [
    "academy",
    "CyberSentinel Academy",
    GraduationCap,
    "Explore 20 free courses and practice decisions in realistic scenarios.",
    "#46d3ff",
  ],
  [
    "careers",
    "Career Explorer",
    BriefcaseBusiness,
    "Explore 60 cybersecurity careers, project ideas and potential pathways.",
    "#67d5ff",
  ],
  [
    "protect",
    "ScamGuard",
    ShieldQuestion,
    "Review suspicious messages privately with MailGuard and get clear next steps.",
    "#45e5c4",
  ],
  [
    "community",
    "Community",
    Users,
    "Print a 15-minute safety workshop for your family, classroom or organization.",
    "#bf9aff",
  ],
  [
    "security",
    "Investigation Lab",
    Microscope,
    "Investigate a synthetic week of security events and test your judgment.",
    "#48ceff",
  ],
  [
    "help",
    "Emergency Guidance",
    LifeBuoy,
    "Find immediate steps after sharing information, sending money or losing account access.",
    "#ff9e9e",
  ],
  [
    "safety",
    "Digital Safety Check",
    ListChecks,
    "Turn your everyday security habits into a personal action plan.",
    "#ffc580",
  ],
  ["about", "About", Info, "", "#54abff"],
] as const;
const divisions: [string, Array<(typeof catalog)[number][0]>][] = [
  ["", [""]],
  ["Academy", ["academy", "learning", "careers"]],
  ["Security", ["dashboard", "security", "threats", "logs", "toolkit"]],
  ["Protect", ["protect", "help", "safety"]],
  ["Community", ["community"]],
  ["Research", ["research"]],
  ["Project", ["about"]],
];
function Sidebar({ close }: { close: () => void }) {
  return (
    <aside>
      <nav aria-label="Main">
        {divisions.map(([name, urls]) => (
          <div key={name}>
            {name && <small>{name}</small>}
            {urls.map((url) => {
              const [, title, Icon] = catalog.find(
                (entry) => entry[0] === url,
              )!;
              return (
                <NavLink key={url} to={"/" + url} onClick={close}>
                  <Icon size={18} />
                  {url === "community" ? "Workshop Guides" : title}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="mt-auto px-3 py-6 flex gap-3 items-center text-sm text-slate-400">
        <GraduationCap size={21} />
        Student project
      </div>
    </aside>
  );
}
const divisionTitles: Record<string, string> = {
  academy: "CyberSentinel Academy",
  dashboard: "CyberSentinel Security",
  protect: "CyberSentinel Protect",
  community: "CyberSentinel Community",
  research: "CyberSentinel Research",
};
const homeOrder = [
  "academy",
  "dashboard",
  "protect",
  "community",
  "research",
  "help",
  "safety",
  "security",
  "learning",
  "logs",
  "threats",
  "toolkit",
  "careers",
];
function Home() {
  return (
    <>
      <section className="hero panel">
        <div className="relative z-10">
          <div className="flex gap-2 items-center text-cyan-300 text-xs font-semibold tracking-widest uppercase">
            <span className="w-7 h-px bg-cyan-300" />
            Cybersecurity education
          </div>
          <h1>
            Monitor. Detect.
            <br />
            <span>Protect.</span>
          </h1>
          <p className="max-w-[455px]">
            CyberSentinel is a free, student-built platform for learning how to
            spot and respond to online threats. Explore 20 interactive courses,
            test your skills with quizzes, and use simulated alerts and logs to
            investigate suspicious activity.
          </p>
          <div className="flex gap-3 flex-wrap mt-7">
            <Link className="btn primary" to="/dashboard">
              Open Dashboard <ArrowRight size={17} />
            </Link>
            <Link className="btn" to="/learning">
              <BookOpen size={17} />
              Start Learning
            </Link>
          </div>
        </div>
      </section>
      <h2 className="mt-8 mb-5">Explore the platform</h2>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {catalog
          .filter(([url]) => url && url !== "about")
          .sort((a, b) => homeOrder.indexOf(a[0]) - homeOrder.indexOf(b[0]))
          .map(([url, title, Icon, description, color]) => (
            <Link key={url} to={"/" + url} className="panel card group">
              <div className="flex justify-between">
                <span
                  className="rounded-xl p-2.5"
                  style={{ color, background: color + "18" }}
                >
                  <Icon size={23} />
                </span>
                <ArrowUpRight
                  className="text-slate-400 group-hover:text-cyan-300"
                  size={19}
                />
              </div>
              <h3>{divisionTitles[url] || title}</h3>
              <p>{description}</p>
            </Link>
          ))}
      </div>
    </>
  );
}
function App() {
  const [open, set] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const wide = matchMedia("(min-width:1024px)");
    const reset = () => set(false);
    wide.addEventListener("change", reset);
    return () => wide.removeEventListener("change", reset);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    set(false);
    document.getElementById("content")?.focus({ preventScroll: true });
    document.title =
      (catalog.find(
        ([u]) =>
          "/" + u === pathname || (u && pathname.startsWith("/" + u + "/")),
      )?.[1] ?? "Missing page") + " | CyberSentinel";
  }, [pathname]);
  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <a
        className="skip"
        href={"#" + pathname}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("content")?.focus();
        }}
      >
        Skip to content
      </a>
      <header>
        <button
          className="lg:hidden"
          onClick={() => set(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight"
        >
          <ShieldCheck size={34} color="#42bcff" fill="#103574" />
          <span>
            Cyber<span className="text-blue-400">Sentinel</span>
          </span>
        </Link>
        <div className="ml-auto flex gap-2 items-center rounded-full border border-cyan-800 bg-cyan-950/50 text-cyan-300 text-xs px-3 py-2">
          <Database size={14} />
          Synthetic data
        </div>
        <Theme />
      </header>
      {open && (
        <button
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          aria-label="Close navigation"
          onClick={() => set(false)}
        />
      )}
      <div className={open ? "" : "hidden lg:block"}>
        <Sidebar close={() => set(false)} />
      </div>
      <main id="content" tabIndex={-1} inert={open}>
        <Routes>
          <Route path="/" element={<Home />} />
          {catalog.slice(1).map(([url, title]) => {
            if (url === "careers")
              return (
                <Route
                  key={url}
                  path="/careers/:id?"
                  element={
                    <Suspense fallback={<p>Loading careers…</p>}>
                      <Careers />
                    </Suspense>
                  }
                />
              );
            if (url === "academy")
              return (
                <Route
                  key={url}
                  path="/academy/:courseId?/:step?"
                  element={
                    <Suspense fallback={<p>Loading Academy…</p>}>
                      <Academy />
                    </Suspense>
                  }
                />
              );
            if (!url) return null;
            const Page = pages[url];
            return (
              <Route
                key={url}
                path={"/" + url}
                element={
                  <>
                    {![
                      "security",
                      "community",
                      "protect",
                      "help",
                      "safety",
                    ].includes(url) && <h2 className="mb-6">{title}</h2>}
                    <Page />
                  </>
                }
              />
            );
          })}
          <Route
            path="*"
            element={<Link to="/">Page unavailable · Return home</Link>}
          />
        </Routes>
        <footer className="flex justify-between flex-wrap gap-2 mt-10 border-t border-slate-800 py-6 text-xs text-slate-400">
          <span>CyberSentinel · Student project</span>
          <span>Educational simulation only</span>
        </footer>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
