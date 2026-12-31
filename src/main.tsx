import { useState, useEffect, useRef, useId } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "@fontsource-variable/instrument-sans";
import "./style.css";
import { practices as P, people as L, articles as A } from "./data";
const names = P.map((p) => p.name),
  nav = ["Expertise", "People", "Firm", "Insights", "Contact"];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const practice = (i: number) => "#/expertise/" + slug(names[i]),
  person = (i: number) => "#/people/" + slug(L[i].name),
  article = (i: number) => "#/insights/" + slug(A[i].title);
function Arrow({ angle = 0 }) {
  return (
    <svg
      width="24"
      height="20"
      viewBox="0 0 24 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      style={{ rotate: angle + "deg" }}
      aria-hidden
    >
      <path d="M1 10H22M15 3l7 7-7 7" />
    </svg>
  );
}
function Word() {
  return (
    <svg
      className="word"
      role="img"
      aria-label="Sterling & Cole"
      viewBox="0 0 800 87"
    >
      <text
        x="3"
        y="73"
        textLength="794"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
      >
        STERLING{" "}
        <tspan fontStyle="italic" fontSize="88">
          &amp;
        </tspan>{" "}
        COLE
      </text>
    </svg>
  );
}
function Links() {
  return (
    <>
      {nav.map((n) => (
        <a key={n} href={"#/" + slug(n)}>
          {n}
          {n === "Contact" && <Arrow angle={-45} />}
        </a>
      ))}
    </>
  );
}
function Header() {
  const [open, set] = useState(false),
    btn = useRef<HTMLButtonElement>(null);
  return (
    <header
      className={open ? "open" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          btn.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          set(false);
      }}
    >
      <a className="brand" href="#/" onClick={() => set(false)}>
        <Word />
        <small>Attorneys at Law</small>
      </a>
      <button ref={btn} aria-expanded={open} onClick={() => set(!open)}>
        {open ? "Close ×" : "Menu ☰"}
      </button>
      <nav aria-label="Main" onClick={() => set(false)}>
        <Links />
      </nav>
    </header>
  );
}
function Action({
  href,
  children,
  solid = false,
}: {
  href: string;
  children: string;
  solid?: boolean;
}) {
  return (
    <a href={href} className={solid ? "solid" : "line"}>
      {children}
      <Arrow />
    </a>
  );
}
function Hero() {
  return (
    <section className="hero">
      <img className="scene" src="./board.webp" alt="" fetchPriority="high" />
      <div className="cover">
        <small>
          New York <span /> Est. 1987
        </small>
        <h1>
          Clarity in
          <br />
          <em>complex matters.</em>
        </h1>
        <p>
          Independent counsel for businesses, institutions, and individuals
          navigating consequential decisions.
        </p>
        <div className="actions">
          <Action href="#/expertise" solid>
            Explore our expertise
          </Action>
          <Action href="#/firm">Meet the firm</Action>
        </div>
      </div>
    </section>
  );
}
function Intro({ home = false }) {
  return (
    <section className="split intro pad">
      <div>
        <small>Sterling &amp; Cole</small>
        <h2>
          We bring a considered approach to matters that demand{" "}
          <em>exceptional judgment.</em>
        </h2>
        <p>
          We are an independent New York law firm. Our partners stay close to
          each matter, bringing the right people to the table as a transaction,
          dispute or family decision unfolds.
        </p>
        {home && <Action href="#/firm">Our story</Action>}
      </div>
      <img
        loading="lazy"
        src="./chair.webp"
        alt="A sunlit corner of our walnut-paneled lounge"
      />
    </section>
  );
}
function Directory() {
  const [i, set] = useState(0);
  return (
    <section className="pad dark">
      <small>Expertise</small>
      <h2>Practice areas</h2>
      <div className="directory">
        <div className="index">
          {(
            [
              ["Business", [0, 1]],
              ["Disputes & risk", [2, 6]],
              ["Technology", [3, 5]],
              ["Property & wealth", [4, 7]],
            ] as const
          ).map(([group, ids]) => (
            <section key={group}>
              <h3>{group}</h3>
              <div>
                {ids.map((j) => (
                  <a
                    key={j}
                    className={i === j ? "active" : ""}
                    onFocus={() => set(j)}
                    onMouseEnter={() => set(j)}
                    href={practice(j)}
                  >
                    {P[j].name}
                    <p>{P[j].summary}</p>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside key={i}>
          <img src={"./" + P[i].image + ".webp"} alt="" />
          <p>{P[i].summary}</p>
          <Action href={practice(i)}>Explore practice</Action>
        </aside>
      </div>
    </section>
  );
}
type ChoiceProps = {
  label: string;
  options: string[];
  value: string;
  set: (v: string) => void;
};
function Choice({ label, options, value, set }: ChoiceProps) {
  const [open, toggle] = useState(false),
    [pos, move] = useState(0),
    id = useId(),
    button = useRef<HTMLButtonElement>(null);
  const show = () => {
    move(options.indexOf(value));
    toggle(true);
  };
  useEffect(() => {
    if (open)
      document.getElementById(id + pos)?.scrollIntoView({ block: "nearest" });
  }, [open, pos, id]);
  return (
    <div className="choice" onBlur={() => toggle(false)}>
      <span id={id + "label"}>{label}</span>
      <button
        ref={button}
        type="button"
        role="combobox"
        aria-labelledby={id + "label"}
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? id + pos : undefined}
        onClick={() => {
          button.current?.focus();
          open ? toggle(false) : show();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
          if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            if (!open) return show();
            move(
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? options.length - 1
                  : Math.max(
                      0,
                      Math.min(
                        options.length - 1,
                        pos + (e.key === "ArrowDown" ? 1 : -1),
                      ),
                    ),
            );
          }
          if (open && ["Enter", " "].includes(e.key)) {
            e.preventDefault();
            set(options[pos]);
            toggle(false);
          }
        }}
      >
        {value}
        <span aria-hidden>⌄</span>
      </button>
      <div role="listbox" aria-label={label} hidden={!open} id={id}>
        {options.map((v, j) => (
          <div
            role="option"
            id={id + j}
            key={v}
            aria-selected={v === value}
            className={j === pos ? "focused" : ""}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              set(v);
              toggle(false);
            }}
          >
            {v}
          </div>
        ))}
      </div>
    </div>
  );
}
function People({ home = false }) {
  const [area, set] = useState("All practices"),
    [role, change] = useState("All positions");
  const list = L.map((_, i) => i).filter(
    (i) =>
      (!home || i < 3) &&
      (area === "All practices" || L[i].areas.includes(names.indexOf(area))) &&
      (role === "All positions" || L[i].position === role),
  );
  return (
    <section className="pad">
      <small>People</small>
      <h2>Our attorneys</h2>
      {home ? null : (
        <div className="filters">
          <Choice
            label="Practice area"
            options={["All practices", ...names]}
            value={area}
            set={set}
          />
          <Choice
            label="Position"
            options={["All positions", ...new Set(L.map((l) => l.position))]}
            value={role}
            set={change}
          />
        </div>
      )}
      <div className="grid">
        {list.map((i) => (
          <a className="portrait" key={i} href={person(i)}>
            <div>
              <img loading="lazy" src={"./" + i + ".webp"} alt="" />
            </div>
            <h3>
              {L[i].name}
              <Arrow angle={-45} />
            </h3>
            {L[i].position}
            <p>{L[i].areas.map((n) => names[n]).join(" · ")}</p>
          </a>
        ))}
      </div>
      {!list.length && (
        <p role="status">
          No attorneys match both filters.{" "}
          <button
            className="line"
            onClick={() => {
              set("All practices");
              change("All positions");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
      {home && <Action href="#/people">Meet all attorneys</Action>}
    </section>
  );
}
function Firm() {
  return (
    <section className="pad dark split firm">
      <img
        loading="lazy"
        src="./stone.webp"
        alt="Carved limestone on a Manhattan tower"
      />
      <div>
        <small>The firm</small>
        <h2>
          Rooted in <em>New York.</em>
        </h2>
        <p>
          Helen Sterling and David Cole opened a two-room office in Midtown with
          a shared conviction that clients should know exactly who is looking
          after their work.
        </p>
        {[
          "1987|The founders open their doors to New York’s independent businesses.",
          "1998|A trial practice joins the firm’s corporate team.",
          "2012|A new technology group brings licensing and privacy counsel together.",
          "Today|One Manhattan office serves clients in New York and across borders.",
        ].map((s) => (
          <div className="year" key={s}>
            <em>{s.split("|")[0]}</em>
            {s.split("|")[1]}
          </div>
        ))}
      </div>
    </section>
  );
}
function Story({ i }: { i: number }) {
  return (
    <a className="story" href={article(i)}>
      <small>{A[i].category}</small>
      <h3>{A[i].title}</h3>
      <Arrow angle={-45} />
    </a>
  );
}
function Insights({ home = false }) {
  const [cat, set] = useState("All");
  return (
    <section className="pad">
      <small>Insights</small>
      <h2>Perspectives</h2>
      {!home && (
        <div className="tabs">
          {["All", ...new Set(A.map((a) => a.category))].map((c) => (
            <button aria-pressed={c === cat} key={c} onClick={() => set(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      {A.map(
        (a, i) =>
          (!home || i < 3) &&
          (cat === "All" || a.category === cat) && <Story i={i} key={i} />,
      )}
      {home && <Action href="#/insights">View all insights</Action>}
    </section>
  );
}
function Related({ areas }: { areas: number[] }) {
  return (
    <section className="pad related">
      <h2>Related insights</h2>
      {A.map(
        (a, i) =>
          a.areas.some((n) => areas.includes(n)) && <Story i={i} key={i} />,
      )}
    </section>
  );
}
function Practice({ i }: { i: number }) {
  const p = P[i];
  return (
    <>
      <section className="pad split detail">
        <div>
          <Action href="#/expertise">All practices</Action>
          <h1>{p.name}</h1>
          <h3>Overview</h3>
          <p>
            {p.summary} {p.overview}
          </p>
          <h3>Representative services</h3>
          {p.services.map((s) => (
            <div className="item" key={s}>
              {s}
            </div>
          ))}
        </div>
        <div>
          <img src={"./" + p.image + ".webp"} alt="" />
          <h3>Attorneys</h3>
          {L.map(
            (l, j) =>
              l.areas.includes(i) && (
                <a className="item" key={j} href={person(j)}>
                  {l.name}
                  <Arrow />
                </a>
              ),
          )}
          <Action solid href={"#/contact/" + slug(p.name)}>
            Discuss a matter
          </Action>
        </div>
      </section>
      <Related areas={[i]} />
    </>
  );
}
function Profile({ i }: { i: number }) {
  const l = L[i];
  return (
    <>
      <section className="pad split detail">
        <img className="headshot" src={"./" + i + ".webp"} alt={l.name} />
        <div>
          <small>{l.position}</small>
          <h1>{l.name}</h1>
          <p>{l.bio}</p>
          <p>{l.background}</p>
          <h3>Areas of focus</h3>
          <p>{l.focus}</p>
          {l.areas.map((j) => (
            <a className="item" key={j} href={practice(j)}>
              {names[j]}
              <Arrow />
            </a>
          ))}
          <Action solid href={"#/contact/" + slug(names[l.areas[0]])}>
            Contact the firm
          </Action>
        </div>
      </section>
      <Related areas={l.areas} />
    </>
  );
}
function Read({ i }: { i: number }) {
  const a = A[i];
  return (
    <article className="pad">
      <small>{a.category}</small>
      <h1>{a.title}</h1>
      <a className="line" href={person(a.author)}>
        By {L[a.author].name}
      </a>
      <h3>{a.intro}</h3>
      {a.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <p className="note">
        Illustrative commentary from a fictional firm. For information only.
        This is not legal advice.
      </p>
      <Action href="#/insights">All insights</Action>
    </article>
  );
}
function Contact({ i, home = false }: { i: number; home?: boolean }) {
  const Heading = home ? "h2" : "h1";
  const [area, set] = useState(names[i] || "Unsure"),
    [method, change] = useState("Email"),
    [done, finish] = useState(false);
  return (
    <section className={home ? "pad split related" : "pad split"}>
      <div>
        <small>Contact</small>
        <Heading>
          Start a <em>conversation.</em>
        </Heading>
        <p>
          This is a portfolio demonstration. Use sample details only. Please
          leave out confidential information. Nothing will be sent or saved by
          the firm.
        </p>
        <p>All fields are required unless marked optional.</p>
      </div>
      {done ? (
        <div
          role="status"
          tabIndex={-1}
          ref={(node) => {
            node?.focus();
          }}
        >
          <h3>Demonstration complete</h3>
          <p>
            Your inquiry passed validation. No information was sent and no
            consultation has been scheduled.
          </p>
          <button
            className="line"
            onClick={() => {
              set(names[i] || "Unsure");
              change("Email");
              finish(false);
            }}
          >
            Start again
          </button>
        </div>
      ) : (
        <form
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            finish(true);
          }}
        >
          <label>
            Name
            <input required pattern=".*\S.*" maxLength={100} />
          </label>
          <label>
            Organization (optional)
            <input maxLength={150} />
          </label>
          <label>
            Email
            <input required type="email" maxLength={254} />
          </label>
          <Choice
            label="Practice area"
            options={["Unsure", ...names]}
            value={area}
            set={set}
          />
          <Choice
            label="Preferred contact method"
            options={["Email", "Phone"]}
            value={method}
            set={change}
          />
          {method === "Phone" && (
            <label>
              Phone number
              <input
                type="tel"
                minLength={7}
                maxLength={25}
                required
                onChange={(e) =>
                  e.target.setCustomValidity(
                    !/^[0-9 +().-]+$/.test(e.target.value) ||
                      e.target.value.replace(/\D/g, "").length < 7
                      ? "Include at least seven digits."
                      : "",
                  )
                }
              />
            </label>
          )}
          <label>
            Brief description
            <textarea
              rows={4}
              maxLength={800}
              required
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim() ? "" : "Enter a brief description.",
                )
              }
            />
          </label>
          <button className="solid">
            Simulate submission <Arrow />
          </button>
        </form>
      )}
    </section>
  );
}
function Footer() {
  return (
    <footer className="dark">
      <div>
        <a className="signature" href="#/">
          <img src="./mark.svg" alt="" />
          <Word />
        </a>
        <nav aria-label="Footer">
          <Links />
        </nav>
        <address>
          350 Sterling Plaza, Floor 28
          <br />
          New York, NY 10017
          <br />
          +1 212 555 0147
        </address>
      </div>

      <div>
        <span>
          Portfolio concept · Fictional firm, people and office. No legal
          services.
        </span>
        <a href="#/accessibility">Accessibility</a>
        <a href="#/privacy">Privacy</a>
      </div>
    </footer>
  );
}
function App() {
  const initialLoad = useRef(true);
  const [url, go] = useState(location.hash || "#/");
  useEffect(() => {
    const route = () => {
      go(location.hash || "#/");
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  const [, page, id] = url.split("/"),
    p = names.findIndex((n) => slug(n) === id),
    l = L.findIndex((n) => slug(n.name) === id),
    a = A.findIndex((n) => slug(n.title) === id);
  const pages: Record<string, React.ReactNode> = {
    expertise: p >= 0 ? <Practice i={p} /> : <Directory />,
    people: l >= 0 ? <Profile i={l} /> : <People />,
    firm: (
      <>
        <Intro />
        <Firm />
      </>
    ),
    insights: a >= 0 ? <Read i={a} /> : <Insights />,
    contact: <Contact i={p} />,
    accessibility: (
      <article className="pad">
        <h1>Accessibility</h1>
        <p>
          Use Tab to move through links and controls. Open a selector with
          Enter, use the arrow keys to move and press Enter to choose. Escape
          closes a selector or the mobile menu. The site respects reduced motion
          preferences.
        </p>
      </article>
    ),
    privacy: (
      <article className="pad">
        <h1>Privacy</h1>
        <p>
          This demonstration uses local fonts and images and includes no
          analytics or tracking cookies. The inquiry form validates entries in
          your browser without transmitting them. Your hosting provider may log
          ordinary page requests.
        </p>
      </article>
    ),
  };
  useEffect(() => {
    document.title =
      (document.querySelector("main h1")?.textContent && page
        ? document.querySelector("main h1")!.textContent
        : page
          ? page[0].toUpperCase() + page.slice(1)
          : "Attorneys at Law") + " — Sterling & Cole";
    if (!initialLoad.current)
      document.querySelector("main")?.focus({ preventScroll: true });
    initialLoad.current = false;
  }, [url]);
  return (
    <div
      key={url}
      onClick={(e) => {
        if (
          e.target instanceof Element &&
          e.target.closest("a")?.hash === url &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.shiftKey
        ) {
          window.scrollTo(0, 0);
          document.querySelector("main")?.focus({ preventScroll: true });
        }
      }}
      className={page ? "inside" : "home"}
    >
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Header />
      <main tabIndex={-1} id="main">
        {page &&
          !id &&
          nav.includes(page[0].toUpperCase() + page.slice(1)) &&
          page !== "contact" && (
            <h1 className="sr">{page[0].toUpperCase() + page.slice(1)}</h1>
          )}
        {!page ? (
          <>
            <Hero />
            <Intro home />
            <Directory />
            <People home />
            <Firm />
            <Insights home />
            <Contact i={-1} home />
          </>
        ) : (
          pages[page] || (
            <article className="pad">
              <h1>Page unavailable</h1>
              <Action href="#/">Return home</Action>
            </article>
          )
        )}
        {page && page !== "contact" && (
          <section className="cta">
            <h2>
              Get in <em>touch.</em>
            </h2>
            <Action solid href="#/contact">
              Contact us
            </Action>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
