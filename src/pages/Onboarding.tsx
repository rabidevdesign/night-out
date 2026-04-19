import TopBar, { type NavItem } from "@/components/TopBar";

const links: NavItem[] = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/explore", label: "Explore" },
  { to: "/profile", label: "Profile" },
];

const Onboarding = () => (
  <>
    <TopBar links={links} />
    <main className="container">
      <section className="page-hero">
        <div className="panel">
          <p className="eyebrow">Onboarding</p>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)" }}>
            Shape your support identity with AI suggestions.
          </h1>
          <p>
            Name your strengths, interests, and location so the system can
            recommend where you can help and where you may need backup.
          </p>
        </div>
      </section>
      <section className="two-col section">
        <form className="form-card stack" onSubmit={(e) => e.preventDefault()}>
          <div className="field">
            <label>Switch demo user</label>
            <select defaultValue="user-1">
              <option value="user-1">Ayesha Khan</option>
              <option value="user-2">Hassan Ali</option>
              <option value="user-3">Sara Noor</option>
            </select>
          </div>
          <div className="form-grid">
            <div className="field">
              <label>Name</label>
              <input name="name" type="text" />
            </div>
            <div className="field">
              <label>Location</label>
              <input name="location" type="text" />
            </div>
            <div className="field-full">
              <label>Skills</label>
              <input
                name="skills"
                type="text"
                placeholder="JavaScript, UI/UX, Public Speaking"
              />
            </div>
            <div className="field-full">
              <label>Interests</label>
              <input
                name="interests"
                type="text"
                placeholder="Hackathons, mentoring, startups"
              />
            </div>
          </div>
          <button className="btn btn-primary" type="submit">
            Save onboarding
          </button>
        </form>
        <aside className="panel stack">
          <div>
            <p className="section-kicker">AI suggestions</p>
            <h2>Your likely contribution map</h2>
          </div>
          <div>
            <div className="metric">
              <span>You can likely help with</span>
              <strong>HTML/CSS, UI/UX, Career Guidance, Figma</strong>
            </div>
            <div className="metric">
              <span>You may want support in</span>
              <strong>JavaScript, React, Node.js, Python</strong>
            </div>
            <div className="metric">
              <span>Suggested role fit</span>
              <strong>Both</strong>
            </div>
          </div>
        </aside>
      </section>
    </main>
  </>
);

export default Onboarding;
