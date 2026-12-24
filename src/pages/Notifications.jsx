import { Bell, LoaderCircle } from "lucide-react";
import useGetNotifications from "../hooks/useGetNotifications";
import NotificationCard from "../components/NotificationCard";
import MarkAsRead from "../components/MarkAsRead";

export default function Notifications() {
  const { data, isLoading, isError } = useGetNotifications();
  const noti = data?.data.data.notifications;

  return (
    <main id="main-content" className="page-wrap narrow-page">
      <header className="section-heading">
        <h1>Notifications</h1>
        <MarkAsRead />
      </header>
      <section
        className="panel notifications-panel"
        aria-label="Recent activity"
      >
        <h2>
          <Bell size={19} aria-hidden="true" /> Recent activity
        </h2>
        <ul>
          {isLoading ? (
            <p
              role="status"
              className="flex items-center justify-center gap-2 py-5 text-sm text-gray-600"
            >
              <LoaderCircle
                size={17}
                className="text-emerald-700 motion-safe:animate-spin"
                aria-hidden="true"
              />
              Loading the notification
            </p>
          ) : isError ? (
            <p
              role="status"
              className="rounded-xl border border-gray-200 bg-white px-4 py-4 text-sm text-gray-700"
            >
              the post couldn’t be loaded.
            </p>
          ) : (
            noti?.map((e) => {
              return (
                <NotificationCard
                  actorName={e.actor.name}
                  actorPhoto={e.actor.photo}
                  notificationId={e._id}
                  action={e.type}
                  createdAt={e.createdAt}
                  postId={e.entity.id}
                />
              );
            })
          )}
        </ul>
      </section>
    </main>
  );
}
