import { Layers3 } from "lucide-react";
import { Link, NavLink } from "react-router";

export default function AuthLayout({ title, description, children }) {
  return (
    <main className="auth-layout">
      <aside className="auth-brand-panel">
        <Link className="brand" to="/posts"><Layers3 aria-hidden="true" /> RoutePosts</Link>
        <div className="auth-brand-copy">
          <p>Good ideas<br /> <em>grow together.</em></p>
          <span>Share what you’re building, learn from others, and keep the conversation going.</span>
        </div>
      </aside>
      <section className="auth-content" aria-labelledby="auth-title">
        <div className="auth-inner">
          <nav className="auth-tabs" aria-label="Account">
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/signup">Sign up</NavLink>
          </nav>
          <h1 id="auth-title">{title}</h1>
          {description && <p className="page-intro">{description}</p>}
          {children}
        </div>
      </section>
    </main>
  );
}
