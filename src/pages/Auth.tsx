import { Link } from "react-router-dom";
import TopBar, { type NavItem } from "@/components/TopBar";

const links: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/leaderboard", label: "Leaderboard" },
];

const Auth = () => (
  <>
    <TopBar links={links} />
    <main className="auth-layout container">
      <div className="auth-wrap">
        <section className="auth-side fade-in">
          <p className="eyebrow">Community access</p>
          <h1 style={{ fontSize: "clamp(2.4rem, 4vw, 4rem)" }}>
            Enter the support network.
          </h1>
          <p>
            Choose a demo identity, set your role, and jump into a multi-page
            product flow designed for asking, offering, and tracking help with a
            premium interface.
          </p>
          <ul>
            <li>Role-based entry for Need Help, Can Help, or Both</li>
            <li>
              Direct path into dashboard, requests, AI Center, and community feed
            </li>
            <li>Persistent demo session powered by LocalStorage</li>
          </ul>
        </section>
        <section className="auth-card fade-in">
          <p className="section-kicker">Login / Signup</p>
          <h2>Authenticate your community profile</h2>
          <form className="stack" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="auth-user">Select demo user</label>
              <select id="auth-user" defaultValue="user-1">
                <option value="user-1">Ayesha Khan</option>
                <option value="user-2">Hassan Ali</option>
                <option value="user-3">Sara Noor</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="auth-role">Role selection</label>
              <select id="auth-role" defaultValue="Need Help">
                <option>Need Help</option>
                <option>Can Help</option>
                <option>Both</option>
              </select>
            </div>
            <div className="auth-grid">
              <div className="field">
                <label>Email</label>
                <input type="email" defaultValue="community@helphub.ai" />
              </div>
              <div className="field">
                <label>Password</label>
                <input type="password" defaultValue="demo1234" />
              </div>
            </div>
            <Link to="/home" className="btn btn-primary">
              Continue to dashboard
            </Link>
          </form>
        </section>
      </div>
    </main>
  </>
);

export default Auth;
