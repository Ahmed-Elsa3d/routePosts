import { Bookmark } from "lucide-react";
import { Link } from "react-router";

export default function Bookmarks() {
  return (
    <main id="main-content" className="page-wrap narrow-page">
      <h1>Saved posts</h1>
      <section className="panel empty-panel" aria-labelledby="empty-saved">
        <Bookmark size={28} aria-hidden="true" />
        <h2 id="empty-saved">No saved posts yet</h2>
        <p>Posts you save from your feed will appear here.</p>
        <Link className="text-link" to="/posts">Browse the feed</Link>
      </section>
    </main>
  );
}
