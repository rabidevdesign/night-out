import TopBar, { type NavItem } from "@/components/TopBar";
import { RequestCard, sampleRequests } from "@/components/RequestCards";

const links: NavItem[] = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/explore", label: "Explore", key: "explore" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/notifications", label: "Notifications" },
];

const Explore = () => (
  <>
    <TopBar links={links} activeKey="explore" />
    <main className="container">
      <section className="page-hero">
        <div className="panel">
          <p className="eyebrow">Explore / Feed</p>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)" }}>
            Browse help requests with filterable community context.
          </h1>
          <p>
            Filter by category, urgency, skills, and location to surface the
            best matches.
          </p>
        </div>
      </section>
      <section className="feed-grid section">
        <form className="panel stack" onSubmit={(e) => e.preventDefault()}>
          <div>
            <p className="section-kicker">Filters</p>
            <h2>Refine the feed</h2>
          </div>
          <div className="field">
            <label>Category</label>
            <select name="category" defaultValue="">
              <option value="">All categories</option>
              <option>Web Development</option>
              <option>Design</option>
              <option>Career</option>
              <option>Academics</option>
              <option>Content</option>
              <option>Community</option>
            </select>
          </div>
          <div className="field">
            <label>Urgency</label>
            <select name="urgency" defaultValue="">
              <option value="">All urgency levels</option>
              <option>Critical</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div className="field">
            <label>Skills</label>
            <input name="skill" type="text" placeholder="React, Figma, Git/GitHub" />
          </div>
          <div className="field">
            <label>Location</label>
            <input name="location" type="text" placeholder="Karachi, Lahore, Remote" />
          </div>
        </form>
        <div className="stack">
          {sampleRequests.map((r) => (
            <RequestCard key={r.id} r={r} />
          ))}
        </div>
      </section>
    </main>
  </>
);

export default Explore;
