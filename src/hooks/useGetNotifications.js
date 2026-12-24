import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function useGetNotifications() {
  const { token } = useContext(AuthContext);

  function getNotifications() {
    return axios.get(
      `https://route-posts.routemisr.com//notifications?unread=false&page=1&limit=50`,
      {
        headers: {
          token: token,
        },
      },
    );
  }

  return useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
  });
}
