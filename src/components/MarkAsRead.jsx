import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function MarkAsRead() {
  const { token } = useContext(AuthContext);
  const queryClient = useQueryClient();
  function handleAllRead() {
    return axios.patch(
      "https://route-posts.routemisr.com/notifications/read-all",
      {},
      {
        headers: {
          token: token,
        },
      },
    );
  }
  const { mutate } = useMutation({
    mutationFn: handleAllRead,
    onSuccess: () => {
      toast.success("All Notification Readed");
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
      queryClient.invalidateQueries({
        queryKey: ["notificationCount"],
      });
    },
    onError: (err) => {
      console.log("ERROR", err);
    },
  });
  return (
    <button
      onClick={mutate}
      className="button button-outline cursor-pointer transition-all duration-150 hover:bg-emerald-100! active:scale-95"
      type="button"
    >
      Mark all as read
    </button>
  );
}
