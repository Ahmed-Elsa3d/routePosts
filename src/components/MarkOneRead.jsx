import { CheckCheck } from "lucide-react";
import { AuthContext } from "../Context/AuthContext";
import { useContext } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function MarkOneRead({ notificationId }) {
  const { token } = useContext(AuthContext);
  const queryClient = useQueryClient();
  function handleOneRead() {
    return axios.patch(
      `https://route-posts.routemisr.com//notifications/${notificationId}/read`,
      {},
      {
        headers: {
          token: token,
        },
      },
    );
  }
  const { mutate } = useMutation({
    mutationFn: handleOneRead,
    onSuccess: () => {
      toast.success("Readed Successfully");
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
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
      type="button"
      title="Mark as read"
      aria-label="Mark as read"
      className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 active:scale-95"
    >
      <CheckCheck size={16} />
      <span className="hidden sm:inline">Mark as read</span>
    </button>
  );
}
