import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/posts">RoutePosts</Link>
      <span>Community for people learning together.</span>
    </footer>
  );
}
