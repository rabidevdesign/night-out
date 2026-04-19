import TopBar, { type NavItem } from "@/components/TopBar";

const links: NavItem[] = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/explore", label: "Explore" },
  { to: "/create-request", label: "Create Request", key: "create" },
];

const CreateRequest = () => (
  <>
    <TopBar links={links} activeKey="create" />
    <main className="container">
      <section className="page-hero">
        <div className="panel">
          <p className="eyebrow">Create request</p>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)" }}>
            Turn a rough problem into a clear help request.
          </h1>
          <p>
            Use built-in AI suggestions for category, urgency, tags, and a
            stronger description rewrite.
          </p>
        </div>
      </section>
      <section className="detail-grid section">
        <form className="form-card stack" onSubmit={(e) => e.preventDefault()}>
          <div className="field">
            <label htmlFor="request-title">Title</label>
            <input
              id="request-title"
              type="text"
              placeholder="Need review on my JavaScript quiz app before submission"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="request-description">Description</label>
            <textarea
              id="request-description"
              placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful."
              required
            />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="request-tags">Tags</label>
              <input
                id="request-tags"
                type="text"
                placeholder="JavaScript, Debugging, Review"
              />
            </div>
            <div className="field">
              <label htmlFor="request-category">Category</label>
              <select id="request-category" defaultValue="Web Development" required>
                <option>Web Development</option>
                <option>Design</option>
                <option>Career</option>
                <option>Academics</option>
                <option>Content</option>
                <option>Community</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="request-urgency">Urgency</label>
              <select id="request-urgency" defaultValue="High" required>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>
          <div className="row">
            <button className="btn btn-secondary" type="button">
              Apply AI suggestions
            </button>
            <button className="btn btn-primary" type="submit">
              Publish request
            </button>
          </div>
        </form>
        <aside className="panel">
          <p className="section-kicker">AI assistant</p>
          <h2>Smart request guidance</h2>
          <div>
            <div className="metric">
              <span>Suggested category</span>
              <strong>Community</strong>
            </div>
            <div className="metric">
              <span>Detected urgency</span>
              <strong>Low</strong>
            </div>
            <div className="metric">
              <span>Suggested tags</span>
              <strong>Add more detail for smarter tags</strong>
            </div>
            <div className="metric">
              <span>Rewrite suggestion</span>
              <strong>
                Start describing the challenge to generate a stronger version.
              </strong>
            </div>
          </div>
        </aside>
      </section>
    </main>
  </>
);

export default CreateRequest;
