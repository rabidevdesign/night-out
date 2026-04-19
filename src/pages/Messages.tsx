import TopBar, { type NavItem } from "@/components/TopBar";

const links: NavItem[] = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/explore", label: "Explore" },
  { to: "/messages", label: "Messages", key: "messages" },
];

const Messages = () => (
  <>
    <TopBar links={links} activeKey="messages" />
    <main className="container">
      <section className="page-hero">
        <div className="panel">
          <p className="eyebrow">Interaction / Messaging</p>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)" }}>
            Keep support moving through direct communication.
          </h1>
          <p>
            Basic messaging gives helpers and requesters a clear follow-up path
            once a match happens.
          </p>
        </div>
      </section>
      <section className="detail-grid section">
        <div className="panel">
          <p className="section-kicker">Conversation stream</p>
          <h2>Recent messages</h2>
          <div className="message-list">
            <div className="message-item">
              <div>
                <strong>Ayesha Khan → Sara Noor</strong>
                <p>
                  I checked your portfolio request. Share the breakpoint
                  screenshots and I can suggest fixes.
                </p>
              </div>
              <span className="tag">09:45 AM</span>
            </div>
            <div className="message-item">
              <div>
                <strong>Hassan Ali → Ayesha Khan</strong>
                <p>
                  Your event poster concept is solid. I would tighten the CTA
                  and reduce the background texture.
                </p>
              </div>
              <span className="tag">11:10 AM</span>
            </div>
          </div>
        </div>
        <form className="form-card stack" onSubmit={(e) => e.preventDefault()}>
          <p className="section-kicker">Send message</p>
          <h2>Start a conversation</h2>
          <div className="field">
            <label>To</label>
            <select name="to" defaultValue="Ayesha Khan">
              <option>Ayesha Khan</option>
              <option>Hassan Ali</option>
              <option>Sara Noor</option>
            </select>
          </div>
          <div className="field">
            <label>Message</label>
            <textarea
              name="text"
              placeholder="Share support details, ask for files, or suggest next steps."
            />
          </div>
          <button className="btn btn-primary" type="submit">
            Send
          </button>
        </form>
      </section>
    </main>
  </>
);

export default Messages;
