import { Layers3 } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="error-view">
      <Link className="brand" to="/posts">
        <Layers3 aria-hidden="true" /> RoutePosts
      </Link>
      <div>
        <p className="eyebrow">404</p>
        <h1>This page is missing.</h1>
        <p>The link may be out of date.</p>
        <Link className="button button-primary" to="login">
          Back to feed
        </Link>
      </div>
    </main>
  );
}
