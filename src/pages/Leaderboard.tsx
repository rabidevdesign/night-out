import TopBar, { type NavItem } from "@/components/TopBar";

const links: NavItem[] = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/explore", label: "Explore" },
  { to: "/leaderboard", label: "Leaderboard", key: "leaderboard" },
];

const Leaderboard = () => (
  <>
    <TopBar links={links} activeKey="leaderboard" />
    <main className="container">
      <section className="page-hero">
        <div className="panel">
          <p className="eyebrow">Leaderboard</p>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)" }}>
            Recognize the people who keep the community moving.
          </h1>
          <p>
            Trust score, contribution count, and badges create visible momentum
            for reliable helpers.
          </p>
        </div>
      </section>
      <section className="leader-grid section">
        <div className="panel">
          <p className="section-kicker">Top helpers</p>
          <h2>Rankings</h2>
          <div className="rank-list">
            <div className="rank-item">
              <div className="user-line">
                <div className="avatar teal">AK</div>
                <div>
                  <strong>#1 Ayesha Khan</strong>
                  <p>Figma, UI/UX, HTML/CSS</p>
                </div>
              </div>
              <div className="center">
                <strong>92%</strong>
                <p>31 contributions</p>
              </div>
            </div>
            <div className="rank-item">
              <div className="user-line">
                <div className="avatar dark">HA</div>
                <div>
                  <strong>#2 Hassan Ali</strong>
                  <p>JavaScript, React, Git/GitHub</p>
                </div>
              </div>
              <div className="center">
                <strong>88%</strong>
                <p>24 contributions</p>
              </div>
            </div>
            <div className="rank-item">
              <div className="user-line">
                <div className="avatar">SN</div>
                <div>
                  <strong>#3 Sara Noor</strong>
                  <p>Python, Data Analysis</p>
                </div>
              </div>
              <div className="center">
                <strong>74%</strong>
                <p>11 contributions</p>
              </div>
            </div>
          </div>
        </div>
        <div className="panel">
          <p className="section-kicker">Badge system</p>
          <h2>Trust and achievement</h2>
          <div className="stack">
            <div className="badge-card">
              <h3>Ayesha Khan</h3>
              <p>Design Ally • Fast Responder • Top Mentor</p>
              <div className="progress">
                <span style={{ width: "92%" }} />
              </div>
            </div>
            <div className="badge-card">
              <h3>Hassan Ali</h3>
              <p>Code Rescuer • Bug Hunter</p>
              <div className="progress">
                <span style={{ width: "88%" }} />
              </div>
            </div>
            <div className="badge-card">
              <h3>Sara Noor</h3>
              <p>Community Voice</p>
              <div className="progress">
                <span style={{ width: "74%" }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </>
);

export default Leaderboard;
