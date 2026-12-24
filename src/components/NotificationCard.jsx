import useTimeAgo from "../hooks/useTimeAgo";
import { Link } from "react-router";
import MarkOneRead from "./MarkOneRead";

export default function NotificationCard({
  actorName,
  actorPhoto,
  notificationId,
  action,
  createdAt,
  postId,
}) {
  const ago = useTimeAgo(createdAt);
  return (
    <li className="flex items-center gap-3 rounded-xl px-3 transition hover:bg-emerald-50">
      <Link className="notification flex-1" to={`/posts/${postId}`}>
        <span className="avatar">
          {actorPhoto ? (
            <img className="w-full object-fill" src={actorPhoto} />
          ) : (
            actorName.slice(0, 1)
          )}
        </span>

        <span>
          <strong>{actorName}</strong> {action}
          <small>{ago}</small>
        </span>
      </Link>

      <MarkOneRead notificationId={notificationId} />
    </li>
  );
}
