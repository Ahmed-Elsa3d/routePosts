import { Bell, Bookmark, Layers3, LayoutGrid, UserRound } from "lucide-react";
import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { IoLogOut } from "react-icons/io5";
import { NotificationCountContext } from "../../Context/NotificationCountContext";

const navigation = [
  { to: "/posts", label: "Feed", Icon: LayoutGrid },
  { to: "/bookmarks", label: "Saved", Icon: Bookmark },
  { to: "/notifications", label: "Notifications", Icon: Bell },
  { to: "/", label: "Profile", Icon: UserRound },
];

export default function Navbar() {
  const { token, removeToken } = useContext(AuthContext);
  const { notificationCount } = useContext(NotificationCountContext);
  const nav = useNavigate();

  function logout() {
    removeToken();
    nav("/login");
  }
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" to="/posts">
          <Layers3 aria-hidden="true" /> RoutePosts
        </Link>
        {token && (
          <nav className="site-nav" aria-label="Main navigation">
            {navigation.map(({ to, label, Icon }) => (
              <NavLink key={to} end to={to}>
                <span className="relative inline-flex">
                  <Icon aria-hidden="true" />

                  {to === "/notifications" && notificationCount != 0 && (
                    <span className="absolute -top-2 -right-2.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                      {notificationCount}
                    </span>
                  )}
                </span>
                {label}
              </NavLink>
            ))}
            <span onClick={logout} className="logout-btn">
              Logout <IoLogOut />
            </span>
          </nav>
        )}
      </div>
    </header>
  );
}
