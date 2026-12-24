import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { createContext, useContext } from "react";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const NotificationCountContext = createContext();

export function NotificationCountProvider({ children }) {
  const { token } = useContext(AuthContext);

  function handleNotificationCount() {
    return axios.get(
      "https://route-posts.routemisr.com/notifications/unread-count",
      {
        headers: {
          token: token,
        },
      },
    );
  }

  const { data } = useQuery({
    queryKey: ["notificationCount"],
    queryFn: handleNotificationCount,
  });

  const notificationCount = data?.data.data.unreadCount ?? 0;
  return (
    <NotificationCountContext.Provider value={{ notificationCount }}>
      {children}
    </NotificationCountContext.Provider>
  );
}
